/**
 * review.mjs — translation review / synchronisation helpers.
 *
 * Lifecycle of a translation:
 *   missing ──translate──▶ needs-review ──approve──▶ approved
 *                                │                     │ (source edited)
 *                                ▼ (source edited)     ▼
 *                             outdated ◀────────────────┘
 *                                ├─ translate --force ─▶ needs-review
 *                                └─ reject            ─▶ rejected
 *
 * Approved translations are never regenerated automatically: only an explicit
 * `translate run --force --only <translationKey>` overwrites them.
 */
import fs from 'node:fs';
import {
  collectNotes, readManifest, writeManifest, getEntry, entryId, translationState,
  translationPath, sourceHashOf, loadOverlay, parseTranslation,
} from './content.mjs';
import { TRANSLATION_STATUS, LANG_CODES } from './i18n-config.mjs';
import { slugifyPath } from './slugs.mjs';

/** Normalise a user-supplied filter (`linux/*`, `linux/file-system`, `file-system`). */
export function matchesFilter(note, filter) {
  if (!filter) return true;
  const f = filter.trim().toLowerCase().replace(/\.md$/, '');
  if (f === '*' || f === 'all') return true;
  if (f.endsWith('/*')) return note.translationKey.startsWith(f.slice(0, -1));
  if (f.includes('*')) {
    const re = new RegExp('^' + f.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$');
    return re.test(note.translationKey);
  }
  return (
    note.translationKey === f ||
    note.translationKey.startsWith(f + '/') ||
    note.fileBase.toLowerCase() === f ||
    note.topicSlug === f ||
    slugifyPath(note.folder) === f
  );
}

/** Languages a note can be translated into (everything but its source language). */
export function targetLangsFor(note) {
  return LANG_CODES.filter((c) => c !== note.sourceLang);
}

/**
 * Translation report: for each source note × target language, the state.
 * @returns {{ rows: Array<object>, counts: Record<string, number> }}
 */
export function buildReport(notes = collectNotes(), manifest = readManifest()) {
  const rows = [];
  const counts = { missing: 0, 'needs-review': 0, approved: 0, outdated: 0, rejected: 0 };
  for (const note of notes) {
    for (const lang of targetLangsFor(note)) {
      const st = translationState(note, lang, manifest);
      counts[st.state] = (counts[st.state] || 0) + 1;
      rows.push({
        translationKey: note.translationKey,
        sourceFile: note.rel,
        sourceLang: note.sourceLang,
        lang,
        state: st.state,
        sourceChanged: st.sourceChanged,
        hashNow: st.hashNow,
        hashStored: st.hashStored,
        title: note.title,
        isIndex: note.isIndex,
        entry: st.entry,
      });
    }
  }
  return { rows, counts };
}

/** Approve a translation (manual review done). */
export function approveTranslation(key, lang = 'fa') {
  const notes = collectNotes();
  const note = notes.find((n) => n.translationKey === key);
  if (!note) return { ok: false, reason: `unknown translationKey "${key}"` };
  const manifest = readManifest();
  const id = entryId(lang, note.translationKey);
  const entry = manifest.entries[id];
  if (!entry) return { ok: false, reason: `no translation entry for ${id}` };
  entry.status = TRANSLATION_STATUS.APPROVED;
  entry.reviewedAt = new Date().toISOString();
  entry.sourceHash = sourceHashOf(note);
  writeManifest(manifest);
  return { ok: true, entry };
}

/** Reject a translation (kept on disk for reference, flagged in the manifest). */
export function rejectTranslation(key, lang = 'fa') {
  const notes = collectNotes();
  const note = notes.find((n) => n.translationKey === key);
  if (!note) return { ok: false, reason: `unknown translationKey "${key}"` };
  const manifest = readManifest();
  const id = entryId(lang, note.translationKey);
  const entry = manifest.entries[id];
  if (!entry) return { ok: false, reason: `no translation entry for ${id}` };
  entry.status = TRANSLATION_STATUS.REJECTED;
  entry.reviewedAt = new Date().toISOString();
  writeManifest(manifest);
  return { ok: true, entry };
}

/**
 * Mark every translation whose source hash no longer matches as `outdated`.
 * Only the manifest changes; no Markdown file is touched.
 */
export function markOutdated() {
  const notes = collectNotes();
  const manifest = readManifest();
  const changed = [];
  for (const note of notes) {
    for (const lang of targetLangsFor(note)) {
      const entry = getEntry(manifest, lang, note);
      if (!entry) continue;
      const file = translationPath(lang, note);
      if (!fs.existsSync(file)) continue;
      const hashNow = sourceHashOf(note);
      if (entry.sourceHash && entry.sourceHash !== hashNow && entry.status !== TRANSLATION_STATUS.OUTDATED) {
        changed.push({ translationKey: note.translationKey, lang, from: entry.status });
        entry.status = TRANSLATION_STATUS.OUTDATED;
        entry.outdatedAt = new Date().toISOString();
        entry.sourceHashNow = hashNow;
      }
    }
  }
  if (changed.length) writeManifest(manifest);
  return { changed };
}

/** Quick QA data for a single translation (used by `review show`). */
export function reviewDiagnostics(note, lang) {
  const overlay = loadOverlay(lang, note);
  if (!overlay) return null;
  const parsed = parseTranslation(overlay.raw);
  return {
    sourceHash: sourceHashOf(note),
    file: overlay.file,
    title: parsed.data.title || null,
    lines: overlay.body.split('\n').length,
    hasFences: /^\s{0,3}(`{3,}|~{3,})/m.test(overlay.body),
    persianLetters: (overlay.body.match(/[\u0600-\u06FF]/g) || []).length,
    staleMarker: parsed.data.translationStatus === 'outdated',
  };
}

