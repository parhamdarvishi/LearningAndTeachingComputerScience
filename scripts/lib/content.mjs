/**
 * content.mjs — collect the Obsidian vault into "source notes" with a stable
 * translationKey, and read/write the AI-translation manifest.
 *
 * A source note is a Markdown file under a top-level topic folder of the vault
 * (e.g. "CSharp/01 - Windows Applications.md"). Nothing here modifies the
 * original files.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { parseFrontmatter } from './frontmatter.mjs';
import {
  ROOT, TRANSLATIONS, TRANSLATIONS_DIR, MANIFEST_FILE,
  IGNORED_DIRS, PERSIAN_SOURCE_THRESHOLD, TRANSLATION_STATUS, DEFAULT_LANG, LANGS,
} from './i18n-config.mjs';
import { slugifyPath, slugifyFile, titleFromFileName, chapterNumber } from './slugs.mjs';

// ---------------------------------------------------------------------------
// Vault walking
// ---------------------------------------------------------------------------

export function walkMarkdown(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkMarkdown(p, out);
    else if (e.name.toLowerCase().endsWith('.md')) out.push(p);
  }
  return out;
}

const ASSET_RE = /^\.(png|jpe?g|gif|webp|svg|ico|avif|mp4|webm|ogg|mp3|wav|pdf|zip)$/;

/**
 * List asset files under the topic folders only (the vault root also contains
 * docs/, node_modules/ … which must never be copied into the generated site).
 */
export function walkAssets(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (path.resolve(p) === path.resolve(dir) && IGNORED_DIRS.has(e.name)) continue;
      walkAssets(p, out);
    } else if (ASSET_RE.test(path.extname(e.name).toLowerCase())) {
      out.push(p);
    }
  }
  return out;
}

/**
 * Assets of the vault, limited to the top-level vault folders (skipping
 * ignored dirs like docs/, node_modules/ …).
 *
 * Unlike notes, an asset folder does not need any Markdown inside it: the
 * vault keeps images in a shared `Attachments/` folder (no notes there), and
 * those images are embedded from notes in other topics with `![[../Attachments/x.png]]`.
 */
export function listVaultAssets() {
  const out = [];
  for (const folder of listTopicFolders({ assets: true })) {
    walkAssets(path.join(ROOT, folder), out);
  }
  return out;
}

/**
 * Top-level vault folders that contain at least one note.
 * With `assets: true` also include folders that hold assets only
 * (e.g. the shared `Attachments/` image folder).
 */
export function listTopicFolders({ assets = false } = {}) {
  return fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('.') && !IGNORED_DIRS.has(e.name))
    .map((e) => e.name)
    .filter((name) => {
      const dir = path.join(ROOT, name);
      return walkMarkdown(dir).length > 0 || (assets && walkAssets(dir).length > 0);
    })
    .sort((a, b) => a.localeCompare(b));
}

export const relToRoot = (p) => path.relative(ROOT, p).split(path.sep).join('/');

export function firstHeading(body) {
  const m = body.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : null;
}

/** Split raw Markdown into a frontmatter string and a body. */
export function splitFrontmatter(raw) {
  // Normalise BOM + line endings, then drop the blank line(s) between the
  // frontmatter and the body. The body is hashed (sha256(note.body)) to detect
  // stale translations, so it must be identical on CRLF (Windows) and LF
  // (Linux) checkouts — otherwise every translation flips to "outdated" on CI.
  const text = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { frontmatter: '', body: text, hasFrontmatter: false };
  const body = text.slice(m[0].length).replace(/^\s*/, '');
  return { frontmatter: m[1], body, hasFrontmatter: true };
}

/** Parse a translation file (frontmatter + body). */
export function parseTranslation(raw) {
  const { body } = splitFrontmatter(raw);
  const { data } = parseFrontmatter(raw);
  return { data, body };
}

/** Fraction of letters in a text that are Persian (code spans ignored). */
export function persianRatio(text) {
  const withoutCode = text.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`\n]*`/g, ' ');
  const letters = withoutCode.match(/\p{L}/gu);
  if (!letters) return 0;
  const persian = letters.filter((c) => /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(c));
  return persian.length / letters.length;
}

export const sha256 = (s) => crypto.createHash('sha256').update(s, 'utf8').digest('hex');


// ---------------------------------------------------------------------------
// Collect notes
// ---------------------------------------------------------------------------

/**
 * A sibling translation file is the conventional `<name>-<lang>.md` suffix:
 *   "01 - What is the C4 Model-fa.md" → base "01 - What is the C4 Model", lang "fa"
 * The suffix must be a known language code, so a note that merely ends in
 * something like "-api" is never mistaken for a translation.
 */
const SIBLING_LANG_RE = new RegExp(`^(.*)-(${LANGS.map((l) => l.code).join('|')})$`, 'i');

/** Split a file base into { base, lang }. `lang` is null when there is no suffix. */
export function splitSiblingName(fileBase) {
  const m = String(fileBase).match(SIBLING_LANG_RE);
  if (!m) return { base: fileBase, lang: null };
  return { base: m[1].replace(/[-\s]+$/, ''), lang: m[2].toLowerCase() };
}

/**
 * Build the description of one Markdown note.
 * @param {string} abs   absolute path of the .md file
 * @param {string} folder  top-level topic folder
 * @param {string} fileBase  file name without .md (may carry a "-fa" suffix)
 */
function describeNote(abs, folder, fileBase) {
  const rel = relToRoot(abs);
  const topicSlug = slugifyPath(folder);
  const subFolder = path.dirname(path.relative(ROOT, abs)).split(path.sep).join('/');
  const raw = fs.readFileSync(abs, 'utf8');
  const { data, body } = parseFrontmatter(raw);
  const isIndex = /^00\s*-\s*Index$/i.test(fileBase);
  const isStyle = /style.?snippet/i.test(fileBase);
  const pageFile = isIndex ? 'index' : slugifyFile(fileBase) || 'note';
  const subRel = subFolder === folder ? '' : slugifyPath(subFolder.slice(folder.length + 1).replace(/\//g, ' '));
  const urlDir = subRel ? `${topicSlug}/${subRel}` : topicSlug;
  const fa = persianRatio(body);
  const isPersianSource = fa >= PERSIAN_SOURCE_THRESHOLD;
  return {
    abs,
    rel,
    folder,
    topicSlug,
    subFolder,
    subRel,
    fileBase,
    pageFile,
    urlDir,
    urlFile: `${urlDir}/${pageFile}`,
    translationKey: `${urlDir}/${pageFile}`,
    data,
    body,
    raw,
    isIndex,
    isStyle,
    chapter: chapterNumber(fileBase),
    title: data.title || firstHeading(body) || titleFromFileName(fileBase),
    persianRatio: fa,
    isPersianSource,
    sourceLang: isPersianSource ? 'fa' : 'en',
  };
}

/**
 * Collect every source note of the vault with its stable translationKey
 * (topic folder + sub folder + page slug, e.g. "csharp/01-windows-applications").
 *
 * A `<name>-<lang>.md` sibling file is NOT a note of its own: it is attached to
 * the `<name>.md` note as the translation into `<lang>`. Both files live in the
 * vault, side by side, and the pipeline derives the translated page URL from
 * the sibling's own file name (so `01 - What is the C4 Model-fa.md` becomes
 * `/fa/c4-model/01-what-is-the-c4-model-fa.html`).
 *
 * @returns {Array<object>} notes — each with `translations: { [lang]: sibling }`
 */
export function collectNotes() {
  const folders = listTopicFolders();
  const keySeen = new Map(); // translationKey → occurrence count
  const byPath = new Map(); // vault-relative path → note
  const notes = [];

  for (const folder of folders) {
    for (const abs of walkMarkdown(path.join(ROOT, folder))) {
      const fileBase = path.basename(abs).replace(/\.md$/i, '');
      const { lang } = splitSiblingName(fileBase);
      const note = describeNote(abs, folder, fileBase);
      note.siblingLang = lang;
      byPath.set(note.rel, note);
      notes.push(note);
    }
  }

  // Attach every `<name>-<lang>.md` file to its `<name>.md` sibling.
  for (const note of notes) {
    if (!note.siblingLang) continue;
    const dir = path.posix.dirname(note.rel);
    const { base } = splitSiblingName(note.fileBase);
    const sourceRel = (dir === '.' ? '' : dir + '/') + base + '.md';
    const source = byPath.get(sourceRel);
    if (!source || source === note) {
      note.orphanTranslation = true;
      continue;
    }
    source.translations = source.translations || {};
    source.translations[note.siblingLang] = note;
    note.translationOf = source.rel;
  }

  // The note list itself only contains canonical notes (no `-fa` siblings).
  const canonical = notes.filter((n) => !n.siblingLang);
  for (const note of canonical) {
    let translationKey = note.translationKey;
    const seen = keySeen.get(translationKey) || 0;
    keySeen.set(translationKey, seen + 1);
    if (seen > 0) translationKey += `-${seen + 1}`;
    note.translationKey = translationKey;
    note.translations = note.translations || {};
  }
  return canonical;
}

/** All note files including `-fa` siblings (needed to list translation files). */
export function collectAllNoteFiles() {
  const out = [];
  for (const folder of listTopicFolders()) {
    for (const abs of walkMarkdown(path.join(ROOT, folder))) {
      out.push(describeNote(abs, folder, path.basename(abs).replace(/\.md$/i, '')));
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Manifest (translations/manifest.json)
// ---------------------------------------------------------------------------

export function emptyManifest() {
  return { version: 1, entries: {} };
}

export function readManifest() {
  try {
    const m = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
    if (!m.entries || typeof m.entries !== 'object') m.entries = {};
    return m;
  } catch {
    return emptyManifest();
  }
}

export function writeManifest(manifest) {
  fs.mkdirSync(TRANSLATIONS, { recursive: true });
  fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
}

/** Path of an override file: translations/content/<lang>/<urlFile>.md */
export function translationPath(lang, note) {
  return path.join(TRANSLATIONS_DIR, lang, ...note.urlFile.split('/')) + '.md';
}

/**
 * Where a translation for `lang` lives in the vault: the sibling file next to
 * the source note, `<name>-<lang>.md` (e.g. "01 - Container-fa.md"). This is
 * the canonical location of a translation in the current model.
 */
export function translationSiblingPath(lang, note) {
  const dir = path.dirname(note.abs);
  const base = note.fileBase.replace(new RegExp(`-${lang}$`, 'i'), '');
  return path.join(dir, `${base}-${lang}.md`);
}

export const entryId = (lang, translationKey) => `${lang}:${translationKey}`;

export function getEntry(manifest, lang, note) {
  return manifest.entries[entryId(lang, note.translationKey)] || null;
}

/**
 * The vault sibling file that is the translation of `note` into `lang`:
 *   "01 - What is the C4 Model-fa.md" for lang "fa".
 * Returns the note-shaped object from collectNotes() or null.
 */
export function siblingTranslation(note, lang) {
  return (note.translations && note.translations[lang]) || null;
}

/** Legacy file-based overlay: translations/content/<lang>/<urlFile>.md */
export function loadOverlay(lang, note) {
  const file = translationPath(lang, note);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, 'utf8');
  const { data, body } = parseTranslation(raw);
  return { file, raw, data, body };
}

/**
 * Effective content of a note in a language.
 *
 * Order of preference:
 *   1. the note is written in `lang`                              → the note itself
 *   2. a vault sibling `<name>-<lang>.md` exists                   → that file
 *   3. a legacy overlay translations/content/<lang>/… exists       → that file
 *   4. otherwise                                                  → the note itself
 *      as a FALLBACK (the page is shown in the source language, flagged
 *      `translationStatus: fallback`, so no link on the site breaks)
 *
 * `source` is the file that carries the content: the note itself, or its
 * sibling translation file. The generated page URL is derived from it, so a
 * Persian translation lives at `…-fa.html` (the sibling's own slug) while the
 * English source stays at its own URL.
 *
 * @returns {{ body: string, data: object, title: string, fallback: boolean, overlay: object|null, source: object|null }}
 */
export function resolveContent(note, lang) {
  if (note.sourceLang === lang) {
    return { body: note.body, data: note.data, title: note.title, fallback: false, overlay: null, source: note };
  }
  const sibling = siblingTranslation(note, lang);
  if (sibling) {
    return {
      body: sibling.body,
      data: sibling.data,
      title: sibling.title,
      fallback: false,
      overlay: null,
      source: sibling,
    };
  }
  const overlay = loadOverlay(lang, note);
  if (overlay) {
    return { body: overlay.body, data: overlay.data, title: overlay.data.title || note.title, fallback: false, overlay, source: null };
  }
  return { body: note.body, data: note.data, title: note.title, fallback: true, overlay: null, source: note };
}

/** true when the note has real content in `lang` (native or a real translation). */
export function hasLanguage(note, lang) {
  return note.sourceLang === lang || !!siblingTranslation(note, lang) || !!loadOverlay(lang, note);
}

// ---------------------------------------------------------------------------
// Translation state (hash-based synchronisation)
// ---------------------------------------------------------------------------

/** Hash of the source body a translation was made from. */
export function sourceHashOf(note) {
  return sha256(note.body);
}

/**
 * State of the translation of a note into `lang`.
 *
 * The translation file lives next to its source in the vault
 * (`<name>-<lang>.md`), so its *existence* is the ground truth:
 *   no file            → missing
 *   file, no manifest  → needs-review  (a hand-written translation)
 *   file + manifest    → manifest status; changed source → outdated
 *
 * A legacy overlay under translations/content/<lang>/ is treated the same way.
 */
export function translationState(note, lang, manifest) {
  const entry = getEntry(manifest, lang, note);
  const sibling = siblingTranslation(note, lang) || loadOverlay(lang, note);
  if (!sibling) return { state: 'missing', entry: entry || null, sourceChanged: false };
  const hashNow = sourceHashOf(note);
  const hashStored = entry ? entry.sourceHash || null : null;
  const sourceChanged = !!hashStored && hashStored !== hashNow;
  let state = entry ? entry.status || TRANSLATION_STATUS.NEEDS_REVIEW : TRANSLATION_STATUS.NEEDS_REVIEW;
  if (sourceChanged && (state === TRANSLATION_STATUS.APPROVED || state === TRANSLATION_STATUS.NEEDS_REVIEW)) {
    state = TRANSLATION_STATUS.OUTDATED;
  }
  return { state, entry: entry || null, sourceChanged, hashNow, hashStored };
}
