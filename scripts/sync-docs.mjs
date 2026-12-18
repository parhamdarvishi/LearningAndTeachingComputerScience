#!/usr/bin/env node
/**
 * sync-docs.mjs — generate the bilingual VitePress documentation site from
 * this Obsidian vault.
 *
 *   node scripts/sync-docs.mjs            generate docs/
 *   node scripts/sync-docs.mjs --watch    rebuild when a note changes
 *   node scripts/sync-docs.mjs --strict   exit 1 when translations are outdated
 *
 * The vault at the repository root is the single source of truth; the
 * original .md files are never modified. For every topic folder the script
 * generates one page per note in BOTH language trees:
 *
 *   docs/en/<topic>/<note>.md     English (native or AI-translated)
 *   docs/fa/<topic>/<note>.md     Persian (native or AI-translated, RTL)
 *
 * Content selection per language is driven by `translationKey`
 * (topic/sub/page): a note is native in the language it is written in; the
 * other language uses translations/content/<lang>/<translationKey>.md when it
 * exists, otherwise the original note as a fallback (the page then carries
 * `translationStatus: fallback` and the language switcher sends readers to
 * the language home).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stringifyFrontmatter } from './lib/frontmatter.mjs';
import { transformObsidian } from './lib/obsidian-to-vitepress.mjs';
import { slugifyPath, mdText } from './lib/slugs.mjs';
import {
  DOCS, GENERATED, LANG_CODES, LEGACY_TOPIC_REDIRECTS, BASE_PATH,
} from './lib/i18n-config.mjs';
import {
  collectNotes, resolveContent, readManifest, translationState, listVaultAssets,
  collectAllNoteFiles, splitSiblingName,
} from './lib/content.mjs';
import { buildReport } from './lib/review.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STRICT = process.argv.includes('--strict');

// ---------------------------------------------------------------------------
// 1. Collect notes (shared with the translation CLI)
// ---------------------------------------------------------------------------

const notes = collectNotes();
const manifest = readManifest();

// A `<name>-<lang>.md` file with no matching source note is a typo (or the
// source was renamed) and would not appear on the site — say so loudly.
{
  const linked = new Set();
  for (const n of notes) for (const t of Object.values(n.translations || {})) linked.add(t.rel);
  const orphans = collectAllNoteFiles().filter((f) => splitSiblingName(f.fileBase).lang && !linked.has(f.rel));
  for (const f of orphans) console.warn(`  ! translation file without a source note: ${f.rel}`);
}

/**
 * Every note that actually exists in a language, with its effective content.
 *
 * A note is included only when it has content in that language: the note is
 * written in it, or a `<name>-<lang>.md` sibling translation exists. There is
 * no fallback page — a missing translation simply has no page in that language.
 */
function notesFor(lang) {
  const out = [];
  for (const note of notes) {
    const content = resolveContent(note, lang);
    if (!content) continue;
    // The page URL comes from the file that carries the content: the note
    // itself for its own language, or the sibling translation file (`…-fa.md`)
    // for the translated page.
    const source = content.source || note;
    out.push({ note, content, page: source });
  }
  return out;
}

/** translationKey → { lang → { url, title, fallback } } for the language switcher */
function buildTranslationMap(byLang) {
  const map = {};
  for (const lang of LANG_CODES) {
    for (const { note, content, page } of byLang[lang]) {
      if (!map[note.translationKey]) map[note.translationKey] = {};
      map[note.translationKey][lang] = {
        url: `/${lang}/${page.urlFile}.html`,
        title: content.title,
        fallback: !!content.fallback,
      };
    }
  }
  return map;
}

// ---------------------------------------------------------------------------
// 2. Link resolution: Obsidian wikilinks → VitePress URLs inside one language
// ---------------------------------------------------------------------------

function buildResolver(lang, list) {
  // `list` entries are { note, content, page }: the note carries the wikilink
  // identity (canonical file base), the page carries the URL in this language.
  const byTranslationKey = new Map();
  const byBase = new Map();
  const byBaseLower = new Map();
  for (const item of list) {
    const { note } = item;
    byTranslationKey.set(note.translationKey, item);
    if (!byBase.has(note.fileBase)) byBase.set(note.fileBase, []);
    byBase.get(note.fileBase).push(item);
    const lower = note.fileBase.toLowerCase();
    if (!byBaseLower.has(lower)) byBaseLower.set(lower, []);
    byBaseLower.get(lower).push(item);
  }

  /** Find a note entry by an Obsidian wikilink target. */
  function find(target, sourceNote) {
    const t = target.trim();
    if (!t) return null;
    const noExt = t.replace(/\.md$/i, '');
    // 1. page key like "linux/file-system"
    if (byTranslationKey.has(noExt.toLowerCase())) return byTranslationKey.get(noExt.toLowerCase());
    // 2. folder or folder-slug path ("csharp/36 - Entities")
    const parts = noExt.split('/');
    if (parts.length > 1) {
      const base = parts[parts.length - 1].toLowerCase();
      const folderCmp = slugifyPath(parts.slice(0, -1).join('/'));
      for (const item of list) {
        if (item.note.fileBase.toLowerCase() !== base) continue;
        if (item.note.topicSlug === folderCmp || item.note.subFolder.toLowerCase() === parts.slice(0, -1).join('/').toLowerCase()) return item;
        if (item.note.urlDir === folderCmp) return item;
      }
    }
    // 3. plain basename — Obsidian's shortest-path form
    let candidates = byBase.get(noExt) || byBaseLower.get(noExt.toLowerCase()) || [];
    if (candidates.length === 0) {
      const norm = slugifyPath(noExt);
      candidates = list.filter((x) => slugifyPath(x.note.fileBase) === norm);
    }
    if (candidates.length === 0) return null;
    if (candidates.length === 1) return candidates[0];
    return (
      candidates.find((d) => d.note.subFolder === sourceNote.subFolder) ||
      candidates.find((d) => d.note.topicSlug === sourceNote.topicSlug) ||
      candidates[0]
    );
  }

  /** Relative URL from one local page to another (both live under docs/<lang>/). */
  function relativeUrl(fromItem, toItem) {
    const fromDir = path.posix.dirname(fromItem.page.urlFile);
    let rel = path.posix.relative(fromDir, toItem.page.urlFile);
    if (!rel.startsWith('.')) rel = './' + rel;
    return rel + '.html';
  }

  return { find, relativeUrl };
}

// ---------------------------------------------------------------------------
// 3. Topic metadata per language (title, summary, sections, notes)
// ---------------------------------------------------------------------------

/** Parse the `## …` heading sections with their `| 01 | [[…]] |` rows of an index. */
function parseIndexSections(body) {
  const lines = body.split(/\r?\n/);
  const sections = [];
  let cur = null;
  for (const line of lines) {
    const h = line.match(/^##\s+(.*)$/);
    if (h) {
      const title = h[1].replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').trim();
      cur = { title, notes: [] };
      sections.push(cur);
      continue;
    }
    if (cur) {
      for (const m of line.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]+)?\]\]/g)) {
        cur.notes.push(m[1].trim());
      }
    }
  }
  return sections.filter((s) => s.notes.length > 0);
}

function indexSummary(indexBody) {
  const abstract = indexBody.match(/^>\s*\[!abstract\][^\n]*\n((?:>[^\n]*\n)+)/m);
  let summary = '';
  if (abstract) {
    summary = abstract[1]
      .split('\n')
      .map((l) => l.replace(/^>\s?/, ''))
      .join(' ')
      .replace(/\*\*|\*|`/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    summary = summary.split('·')[0].trim();
  }
  if (summary.length > 260) summary = summary.slice(0, 257).trimEnd() + '…';
  return summary;
}

const LANG_TEXT = {
  en: { notesUnit: 'notes', sectionsUnit: 'sections' },
  fa: { notesUnit: 'یادداشت', sectionsUnit: 'بخش' },
};

/** Build the topic list (home page data) for one language. */
function buildTopics(lang, list) {
  const topics = [];
  const folders = [...new Set(notes.map((n) => n.folder))].sort((a, b) => a.localeCompare(b));
  for (const folder of folders) {
    const topicSlug = slugifyPath(folder);
    const items = list.filter((x) => x.note.folder === folder);
    if (!items.length) continue;
    const indexItem = items.find((x) => x.note.isIndex);
    const indexBody = indexItem ? indexItem.content.body : '';
    const rawTitle = indexItem ? indexItem.content.title : folder;
    // "C4 Model — Index" (en) and "C4 Model — فهرست" (fa) both become "C4 Model".
    const title = String(rawTitle).replace(/\s*[—–-]\s*(Index|فهرست)\s*$/u, '').trim() || folder;
    const sections = parseIndexSections(indexBody);
    const indexOrder = new Map();
    let pos = 0;
    for (const s of sections) for (const n of s.notes) indexOrder.set(n.toLowerCase(), pos++);

    const topicNotes = items
      .filter((x) => !x.note.isIndex)
      .sort((a, b) => {
        const ia = indexOrder.has(a.note.fileBase.toLowerCase()) ? indexOrder.get(a.note.fileBase.toLowerCase()) : 10000 + (Number.isFinite(a.note.chapter) ? a.note.chapter : 50000);
        const ib = indexOrder.has(b.note.fileBase.toLowerCase()) ? indexOrder.get(b.note.fileBase.toLowerCase()) : 10000 + (Number.isFinite(b.note.chapter) ? b.note.chapter : 50000);
        if (ia !== ib) return ia - ib;
        return a.note.chapter - b.note.chapter || a.note.fileBase.localeCompare(b.note.fileBase);
      })
      .map(({ note, content, page }) => ({
        title: content.title,
        url: `/${lang}/${page.urlFile}.html`,
        chapter: Number.isFinite(note.chapter) ? note.chapter : null,
        section: content.data.section || note.data.section || null,
        style: note.isStyle,
        fileBase: note.fileBase,
        translationKey: note.translationKey,
        fallback: !!content.fallback,
      }));

    topics.push({
      folder,
      slug: topicSlug,
      lang,
      title,
      summary: indexSummary(indexBody),
      url: `/${lang}/${topicSlug}/`,
      noteCount: topicNotes.filter((n) => n.chapter !== null).length || topicNotes.filter((n) => !n.style).length,
      sections: sections.map((s) => ({ title: s.title, notes: s.notes })),
      notes: topicNotes,
      indexFile: indexItem ? `/${lang}/${indexItem.page.urlFile}.html` : `/${lang}/${topicSlug}/`,
    });
  }
  return topics;
}

// ---------------------------------------------------------------------------
// 4. Generate one language tree: docs/<lang>/…
// ---------------------------------------------------------------------------

function cleanGeneratedTree(lang) {
  const dir = path.join(DOCS, lang);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function generateLanguage(lang, list, topics, translationMap) {
  const resolver = buildResolver(lang, list);
  const stats = { links: 0, assets: 0, unresolved: [] };
  const isRtl = lang === 'fa';

  // Vault-relative paths of the assets that get copied into docs/<lang>/.
  const vaultAssets = listVaultAssets();
  const assetSet = new Set(
    vaultAssets.map((abs) => path.relative(ROOT_SRC(), abs).split(path.sep).join('/'))
  );

  for (const item of list) {
    const { note, content, page } = item;
    const outFile = path.join(DOCS, lang, ...page.urlFile.split('/')) + '.md';
    fs.mkdirSync(path.dirname(outFile), { recursive: true });

    const resolveLink = (target) => {
      const hit = resolver.find(target, note);
      if (!hit) {
        stats.unresolved.push(`${page.rel} → ${target}`);
        return null;
      }
      stats.links++;
      return resolver.relativeUrl(item, hit);
    };

    // Embedded media (`![[../Attachments/x.png]]`): assets are copied to
    // docs/<lang>/<vault-relative path>, so the page links to them relative
    // to its own folder.
    const resolveAsset = (target) => {
      const clean = target.replace(/^\/+/, '');
      const assetRel = clean.includes('/')
        ? clean.replace(/^(\.\.\/)+/, '') // ../Attachments/x.png → Attachments/x.png
        : null;
      if (!assetRel || !assetSet.has(assetRel)) return null;
      const fromDir = path.posix.dirname(page.urlFile);
      const rel = path.posix.relative(fromDir, assetRel);
      stats.assets++;
      return rel.startsWith('.') ? rel : './' + rel;
    };

    const body = transformObsidian(content.body, resolveLink, resolveAsset);

    // Frontmatter: translated values (title etc.) + generated i18n markers.
    const data = content.data || page.data;
    const fm = {
      title: content.title,
      outline: [2, 3],
      lang,
      translationKey: note.translationKey,
      translationStatus: content.fallback ? 'fallback' : 'ok',
    };
    const tags = content.data?.tags || note.data.tags;
    if (Array.isArray(tags) && tags.length) fm.tags = tags;
    if (data.section) fm.section = data.section;
    // If a translation exists but is stale, flag it on the page for reviewers.
    const other = LANG_CODES.filter((c) => c !== lang);
    for (const target of other) {
      const st = translationState(note, target, manifest);
      if (st.state === 'outdated') fm.translationOutdated = true;
    }

    fs.writeFileSync(outFile, stringifyFrontmatter(fm) + '\n' + body, 'utf8');
  }

  // Copy topic assets (images/video) next to the generated pages.
  for (const abs of vaultAssets) {
    const rel = path.relative(ROOT_SRC(), abs).split(path.sep).join('/');
    const seg = rel.split('/');
    const dest = path.join(DOCS, lang, ...seg);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(abs, dest);
  }

  // Topic landing pages (`/<lang>/<topic>/`):
  //  - a topic without a `00 - Index.md` note gets a generated table of notes
  //  - a topic whose index note lives at a different URL (a `-fa` sibling, so
  //    the Persian index is `00-index-fa.html` rather than `index.html`) also
  //    gets a landing page that points at it, so `/<lang>/<topic>/` never 404s.
  for (const topic of topics) {
    const file = path.join(DOCS, lang, topic.slug, 'index.md');
    if (fs.existsSync(file)) continue;
    const topicItems = list.filter((x) => x.note.folder === topic.folder);
    const indexItem = topicItems.find((x) => x.note.isIndex);
    const head = isRtl ? 'یادداشت' : 'Note';
    const num = '#';

    if (indexItem && indexItem.page.urlFile !== `${topic.slug}/index`) {
      const rel = path.posix.relative(topic.slug, indexItem.page.urlFile) + '.html';
      fs.writeFileSync(
        file,
        `---\ntitle: ${topic.title}\noutline: [2, 3]\nlang: ${lang}\n---\n\n# ${topic.title}\n\n[${mdText(indexItem.content.title)}](./${rel})\n`,
        'utf8'
      );
      continue;
    }
    if (indexItem) continue;

    const items = topicItems
      .filter((x) => !x.note.isStyle)
      .sort((a, b) => a.note.chapter - b.note.chapter || a.note.fileBase.localeCompare(b.note.fileBase));
    const rows = items
      .map(({ note, content, page }) => {
        // link from docs/<lang>/<topic>/index.md to docs/<lang>/<topic>/<sub>/…html
        const rel = path.posix.relative(topic.slug, page.urlFile) + '.html';
        return `| ${Number.isFinite(note.chapter) ? note.chapter : '—'} | [${mdText(content.title)}](./${rel}) |`;
      })
      .join('\n');
    fs.writeFileSync(
      file,
      `---\ntitle: ${topic.title}\noutline: [2, 3]\nlang: ${lang}\n---\n\n# ${topic.title}\n\n| ${num} | ${head} |\n| :-: | ---- |\n${rows}\n`,
      'utf8'
    );
  }

  return stats;
}

/** Vault root (all topic folders live at the top level of the repo). */
function ROOT_SRC() {
  return path.resolve(__dirname, '..');
}

// ---------------------------------------------------------------------------
// 5. Home page + /topics + legacy aliases
// ---------------------------------------------------------------------------

const HOME_TEXT = {
  en: {
    name: 'Learning & Teaching',
    text: 'Computer Science Notes',
    tagline: (n, t) => `${n} notes across ${t} topics — .NET, architecture, distributed systems, Linux and more.`,
    browse: 'Browse topics',
    toc: 'Table of contents',
    topicsTitle: 'All topics',
    topicsIntro: (t, n) => `${t} topics · ${n} notes. Every topic is ordered exactly like its source material.`,
    tableHead: ['Topic', 'Notes', 'Sections'],
    allNotes: 'Every note, by topic',
  },
  fa: {
    name: 'آموزش و یادگیری',
    text: 'یادداشت‌های علوم رایانه',
    tagline: (n, t) => `${n} یادداشت در ${t} موضوع — .NET، معماری، سیستم‌های توزیع‌شده، لینوکس و بیشتر.`,
    browse: 'مرور موضوع‌ها',
    toc: 'فهرست مطالب',
    topicsTitle: 'همه‌ی موضوع‌ها',
    topicsIntro: (t, n) => `${t} موضوع · ${n} یادداشت. هر موضوع دقیقاً به ترتیب مطالب اصلی مرتب شده است.`,
    tableHead: ['موضوع', 'یادداشت', 'بخش‌ها'],
    allNotes: 'همه‌ی یادداشت‌ها، به تفکیک موضوع',
  },
};

const yaml = (s) => JSON.stringify(String(s).replace(/\s+/g, ' ').trim());

function buildHomePage(lang, topics) {
  const T = HOME_TEXT[lang];
  const totalNotes = topics.reduce((n, t) => n + t.notes.length, 0);
  const features = topics
    .slice(0, 6)
    .map((t) => `  - title: ${yaml(t.title)}\n    details: ${yaml(t.summary.replace(/\n/g, ' ') || `${t.noteCount} notes`)}`)
    .join('\n');
  return `---
layout: home
title: ${yaml(T.name)}
titleTemplate: ${yaml(T.text)}
lang: ${lang}

hero:
  name: ${yaml(T.name)}
  text: ${yaml(T.text)}
  tagline: ${yaml(T.tagline(totalNotes, topics.length))}
  actions:
    - theme: brand
      text: ${yaml(T.browse)}
      link: /${lang}/topics
    - theme: alt
      text: ${yaml(T.toc)}
      link: /${lang}/topics#table-of-contents

features:
${features}
---

<TopicTabs lang="${lang}">
</TopicTabs>
`;
}

function buildTopicsPage(lang, topics) {
  const T = HOME_TEXT[lang];
  const total = topics.reduce((n, t) => n + t.notes.length, 0);
  const rows = topics
    .map((t) => `| [${mdText(t.title)}](${t.url}) | ${t.noteCount} | ${t.sections.map((s) => mdText(s.title)).join(' · ') || '—'} |`)
    .join('\n');
  return `---
title: ${yaml(T.topicsTitle)}
outline: [2, 3]
lang: ${lang}
---

# ${T.topicsTitle}

${T.topicsIntro(topics.length, total)}

## ${T.toc}

| ${T.tableHead.join(' | ')} |
| ----- | ----- | -------- |
${rows}

---

<TopicTabs lang="${lang}" show-all />

---

## ${T.allNotes}

${topics
  .map(
    (t) => `### [${mdText(t.title)}](${t.url})

${t.notes
  .filter((n) => !n.style)
  .map((n) => `- [${n.chapter !== null ? `${String(n.chapter).padStart(2, '0')} · ` : ''}${mdText(n.title)}](${n.url})`)
  .join('\n')}
`
  )
  .join('\n')}
`;
}

/**
 * Legacy English URLs (pre-i18n): /<topic>/… is emitted as redirect pages
 * that point at the new /en/<topic>/… routes.
 * Only topic index pages and note pages that exist in English are emitted.
 */
function generateLegacyRedirects(enTopics) {
  const legacySlugs = new Set(LEGACY_TOPIC_REDIRECTS);
  // The JS redirect needs the public base path manually (VitePress only
  // rewrites markdown links, not string literals inside <script setup>).
  const redirectPage = (newUrl, label) => `---
title: Redirect
sidebar: false
outline: false
---

<!-- legacy URL redirect (pre-i18n) -->
<script setup>
import { onMounted } from 'vue'
onMounted(() => { window.location.replace(${JSON.stringify(BASE_PATH + newUrl.slice(1))}) })
</script>

This page moved to [${mdText(label)}](${newUrl}).
`;
  for (const topic of enTopics) {
    if (!legacySlugs.has(topic.slug)) continue;
    // topic index
    const oldIndex = path.join(DOCS, topic.slug, 'index.md');
    fs.mkdirSync(path.dirname(oldIndex), { recursive: true });
    fs.writeFileSync(oldIndex, redirectPage(topic.url, topic.title), 'utf8');
    // notes (nested paths preserved)
    for (const note of topic.notes) {
      const relPath = note.url.replace(/^\/en\//, ''); // <topic>/<file>.html
      const oldFile = path.join(DOCS, relPath.replace(/\.html$/, '.md'));
      fs.mkdirSync(path.dirname(oldFile), { recursive: true });
      fs.writeFileSync(oldFile, redirectPage(note.url, note.title), 'utf8');
    }
  }
}

// ---------------------------------------------------------------------------
// 6. Main generator
// ---------------------------------------------------------------------------

function generate() {
  const t0 = Date.now();
  fs.mkdirSync(DOCS, { recursive: true });
  fs.mkdirSync(GENERATED, { recursive: true });

  // Remove generated language trees + legacy folders (never .vitepress or public).
  for (const e of fs.readdirSync(DOCS, { withFileTypes: true })) {
    if (e.name === '.vitepress' || e.name === 'public' || e.name === 'index.md') continue;
    const p = path.join(DOCS, e.name);
    if (e.isDirectory() || e.name.endsWith('.md')) fs.rmSync(p, { recursive: true, force: true });
  }
  for (const lang of LANG_CODES) cleanGeneratedTree(lang);

  const byLang = {};
  for (const lang of LANG_CODES) byLang[lang] = notesFor(lang);
  const translationMap = buildTranslationMap(byLang);

  const topicsByLang = {};
  const data = { languages: {}, translations: translationMap, topics: {} };

  for (const lang of LANG_CODES) {
    const topics = buildTopics(lang, byLang[lang]);
    topicsByLang[lang] = topics;
    const stats = generateLanguage(lang, byLang[lang], topics, translationMap);

    // home, topics page
    fs.writeFileSync(path.join(DOCS, lang, 'index.md'), buildHomePage(lang, topics), 'utf8');
    fs.writeFileSync(path.join(DOCS, lang, 'topics.md'), buildTopicsPage(lang, topics), 'utf8');

    data.languages[lang] = {
      lang,
      topics: topics.length,
      notes: byLang[lang].length,
      links: stats.links,
      assets: stats.assets,
      unresolved: stats.unresolved,
    };
    data.topics[lang] = topics;
    if (stats.unresolved.length) {
      log_unresolved(lang, stats.unresolved);
    }
  }

  // Root-level index: redirect to the default language (client-side).
  fs.writeFileSync(path.join(DOCS, 'index.md'), buildRootRedirect(), 'utf8');

  // Legacy English topic URLs → /en/…
  generateLegacyRedirects(topicsByLang.en);

  // Data files consumed by config.mts and the theme components.
  const { translations: _t, ...publicData } = data;
  fs.writeFileSync(path.join(GENERATED, 'site-data.json'), JSON.stringify(publicData, null, 2), 'utf8');
  fs.writeFileSync(path.join(GENERATED, 'translations.json'), JSON.stringify(data.translations, null, 2), 'utf8');
  fs.writeFileSync(path.join(GENERATED, 'topics.json'), JSON.stringify(data.topics, null, 2), 'utf8');

  // Build statistics + translation report.
  const report = buildReport(notes, manifest);
  const stats = {
    generatedAt: new Date().toISOString(),
    languages: LANG_CODES,
    notes: notes.length,
    topics: topicsByLang.en.length,
    translations: report.counts,
    unresolved: Object.fromEntries(LANG_CODES.map((l) => [l, data.languages[l].unresolved])),
  };
  fs.writeFileSync(path.join(GENERATED, 'build-stats.json'), JSON.stringify(stats, null, 2), 'utf8');

  console.log(
    `✓ bilingual docs generated: ${notes.length} notes × ${LANG_CODES.length} languages in ${topicsByLang.en.length} topics (${Date.now() - t0} ms)`
  );
  console.log(
    `  translations: ${Object.entries(report.counts).map(([k, v]) => `${k}=${v}`).join('  ')}`
  );
  if (report.counts.outdated) {
    console.warn(`  ! ${report.counts.outdated} outdated translation(s) — run \`npm run translate:status\` for details`);
    if (STRICT) process.exitCode = 1;
  }
  return stats;
}

function log_unresolved(lang, list) {
  console.log(`  [${lang}] ${list.length} unresolved wikilink(s):`);
  for (const u of list.slice(0, 10)) console.log(`   - ${u}`);
}

function buildRootRedirect() {
  return `---
layout: home
sidebar: false
outline: false
title: Learning & Teaching
---

<script setup>
import { onMounted } from 'vue'
onMounted(() => {
  const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('vp-lang') : null
  window.location.replace(saved === 'fa' ? '${BASE_PATH}fa/' : '${BASE_PATH}en/')
})
</script>

# Learning & Teaching

Choose your language: [English](/en/) · [فارسی](/fa/)
`;
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------
const watch = process.argv.includes('--watch');
generate();
if (watch) {
  console.log('watching vault for changes… (Ctrl+C to stop)');
  let timer = null;
  const trigger = (dir) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      console.log(`\n↻ change in ${dir} — regenerating…`);
      generate();
    }, 400);
  };
  const folders = [...new Set(notes.map((n) => n.folder))];
  for (const folder of folders) {
    try {
      fs.watch(path.join(ROOT_SRC(), folder), { recursive: true }, () => trigger(folder));
    } catch {
      /* folder watching is best-effort */
    }
  }
}






