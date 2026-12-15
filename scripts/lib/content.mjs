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
  IGNORED_DIRS, PERSIAN_SOURCE_THRESHOLD, TRANSLATION_STATUS, DEFAULT_LANG,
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
  const text = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { frontmatter: '', body: text, hasFrontmatter: false };
  return { frontmatter: m[1], body: text.slice(m[0].length), hasFrontmatter: true };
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
 * Collect every source note of the vault with its stable translationKey
 * (topic folder + sub folder + page slug, e.g. "csharp/01-windows-applications").
 * @returns {Array<object>} notes
 */
export function collectNotes() {
  const folders = listTopicFolders();
  const keySeen = new Map(); // translationKey → occurrence count
  const notes = [];
  for (const folder of folders) {
    const topicSlug = slugifyPath(folder);
    for (const abs of walkMarkdown(path.join(ROOT, folder))) {
      const rel = relToRoot(abs);
      const subFolder = path.dirname(path.relative(ROOT, abs)).split(path.sep).join('/');
      const fileBase = path.basename(abs).replace(/\.md$/i, '');
      const raw = fs.readFileSync(abs, 'utf8');
      const { data, body } = parseFrontmatter(raw);
      const isIndex = /^00\s*-\s*Index$/i.test(fileBase);
      const isStyle = /style.?snippet/i.test(fileBase);
      const pageFile = isIndex ? 'index' : slugifyFile(fileBase) || 'note';
      const subRel = subFolder === folder ? '' : slugifyPath(subFolder.slice(folder.length + 1).replace(/\//g, ' '));
      const urlDir = subRel ? `${topicSlug}/${subRel}` : topicSlug;
      const fa = persianRatio(body);
      const isPersianSource = fa >= PERSIAN_SOURCE_THRESHOLD;
      let translationKey = `${urlDir}/${pageFile}`;
      const seen = keySeen.get(translationKey) || 0;
      keySeen.set(translationKey, seen + 1);
      if (seen > 0) translationKey += `-${seen + 1}`;
      notes.push({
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
        translationKey,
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
      });
    }
  }
  return notes;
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

export const entryId = (lang, translationKey) => `${lang}:${translationKey}`;

export function getEntry(manifest, lang, note) {
  return manifest.entries[entryId(lang, note.translationKey)] || null;
}

/** Read an override file, or null when it does not exist. */
export function loadOverlay(lang, note) {
  const file = translationPath(lang, note);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, 'utf8');
  const { data, body } = parseTranslation(raw);
  return { file, raw, data, body };
}

/**
 * Effective content of a note in a language.
 *   sourceLang === lang → the note itself
 *   otherwise           → the overlay if it exists, else the note as a FALLBACK
 * @returns {{ body: string, data: object, title: string, fallback: boolean, overlay: object|null }}
 */
export function resolveContent(note, lang) {
  if (note.sourceLang === lang) {
    return { body: note.body, data: note.data, title: note.title, fallback: false, overlay: null };
  }
  const overlay = loadOverlay(lang, note);
  if (overlay) {
    return { body: overlay.body, data: overlay.data, title: overlay.data.title || note.title, fallback: false, overlay };
  }
  return { body: note.body, data: note.data, title: note.title, fallback: true, overlay: null };
}

// ---------------------------------------------------------------------------
// Translation state (hash-based synchronisation)
// ---------------------------------------------------------------------------

/** Hash of the source body a translation was made from. */
export function sourceHashOf(note) {
  return sha256(note.body);
}

/**
 * State of the translation of a note into `lang`:
 *   missing | needs-review | approved | outdated | rejected
 */
export function translationState(note, lang, manifest) {
  const entry = getEntry(manifest, lang, note);
  if (!entry) return { state: 'missing', entry: null, sourceChanged: false };
  const overlay = loadOverlay(lang, note);
  if (!overlay) return { state: 'missing', entry, sourceChanged: false, missingFile: true };
  const hashNow = sourceHashOf(note);
  const sourceChanged = !!entry.sourceHash && entry.sourceHash !== hashNow;
  let state = entry.status || TRANSLATION_STATUS.NEEDS_REVIEW;
  if (sourceChanged && (state === TRANSLATION_STATUS.APPROVED || state === TRANSLATION_STATUS.NEEDS_REVIEW)) {
    state = TRANSLATION_STATUS.OUTDATED;
  }
  return { state, entry, sourceChanged, hashNow, hashStored: entry.sourceHash || null };
}
