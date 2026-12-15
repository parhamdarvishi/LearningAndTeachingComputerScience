#!/usr/bin/env node
/**
 * translate.mjs — AI-assisted translation CLI for the bilingual docs site.
 *
 *   node scripts/translate.mjs list     [--lang fa] [--state missing|needs-review|outdated|approved|all] [--only <filter>]
 *   node scripts/translate.mjs plan     [--lang fa] [--only <filter>]
 *   node scripts/translate.mjs run      [--lang fa] [--only <filter>] [--force] [--dry-run] [--limit N]
 *   node scripts/translate.mjs review   [--lang fa] [--only <filter>]
 *   node scripts/translate.mjs show <translationKey> [--lang fa]
 *   node scripts/translate.mjs approve <translationKey> [--lang fa]
 *   node scripts/translate.mjs reject  <translationKey> [--lang fa]
 *   node scripts/translate.mjs status   [--write]
 *   node scripts/translate.mjs clean
 *
 * Filters: `linux/*` (topic), `linux` (topic), `linux/file-system` (key),
 *          `file-system` (file name), `*substring*` (glob).
 *
 * The LLM provider is configured with environment variables (see .env.example).
 * API keys are only read in Node — never bundled into the client.
 */
import process from 'node:process';
import {
  collectNotes, readManifest, translationState, entryId,
} from './lib/content.mjs';
import {
  buildReport, matchesFilter, targetLangsFor, approveTranslation, rejectTranslation,
  markOutdated, reviewDiagnostics,
} from './lib/review.mjs';
import { translateMarkdown, saveTranslation } from './lib/translator.mjs';
import { llmConfig, log } from './lib/llm-client.mjs';
import { langInfo, TRANSLATION_STATUS } from './lib/i18n-config.mjs';
import fs from 'node:fs';

const argv = process.argv.slice(2);
const command = argv[0] || 'status';

function flag(name) {
  const i = argv.indexOf(`--${name}`);
  return i >= 0;
}
function option(name, fallback = undefined) {
  const i = argv.indexOf(`--${name}`);
  if (i < 0) return fallback;
  const v = argv[i + 1];
  return v && !v.startsWith('--') ? v : true;
}
const positional = argv.slice(1).filter((a, i) => !a.startsWith('--') && !(argv[i] && argv[i].startsWith('--') && argv[i + 1] === a));

const LANG = option('lang', 'fa');
const ONLY = option('only', 'all');
const FORCE = flag('force');
const DRY_RUN = flag('dry-run');
const WRITE = flag('write');
const LIMIT = option('limit', null);

function selectNotes() {
  const notes = collectNotes().filter((n) => matchesFilter(n, ONLY));
  return notes;
}

function stateBadge(state) {
  switch (state) {
    case 'approved': return '✔ approved';
    case 'needs-review': return '… needs-review';
    case 'outdated': return '↻ outdated';
    case 'rejected': return '✗ rejected';
    default: return '· missing';
  }
}

function filterByState(rows) {
  const state = option('state', 'all');
  if (!state || state === 'all') return rows;
  const allowed = String(state).split(',').map((s) => s.trim());
  return rows.filter((r) => allowed.includes(r.state));
}

/** `list` — table of translation jobs. */
function cmdList() {
  const { rows } = buildReport(selectNotes(), readManifest());
  const filtered = filterByState(rows.filter((r) => r.lang === LANG));
  if (!filtered.length) {
    log.info(`no ${LANG} translation jobs match (only="${ONLY}")`);
    return;
  }
  for (const r of filtered) {
    log.info(`${r.translationKey.padEnd(58)} ${r.lang}  ${stateBadge(r.state).padEnd(16)} ${r.sourceFile}`);
  }
  const counts = {};
  for (const r of filtered) counts[r.state] = (counts[r.state] || 0) + 1;
  log.info(`\n${filtered.length} job(s): ${Object.entries(counts).map(([k, v]) => `${k}=${v}`).join('  ')}`);
}

/** `plan` — what `run` would do (no network). */
function cmdPlan() {
  const notes = selectNotes();
  const manifest = readManifest();
  let todo = 0;
  let skipped = 0;
  for (const note of notes) {
    if (!targetLangsFor(note).includes(LANG)) continue;
    const st = translationState(note, LANG, manifest);
    const actionable = st.state === 'missing' || st.state === 'needs-review' || st.state === 'outdated' || st.state === 'rejected';
    if (!actionable) {
      skipped++;
      continue;
    }
    if ((st.state === 'outdated' || st.state === 'rejected' || st.state === 'needs-review') && !FORCE) {
      log.info(`[skip] ${note.translationKey} (${st.state}; pass --force to regenerate)`);
      skipped++;
      continue;
    }
    todo++;
    log.info(`[${st.state === 'missing' ? 'new ' : 'redo'}] ${note.translationKey}  (${note.rel})`);
  }
  log.info(`\nplan: ${todo} to translate, ${skipped} skipped — language=${LANG}${FORCE ? ' --force' : ''}`);
}

/** `run` — translate the actionable jobs with the configured LLM. */
async function cmdRun() {
  const config = llmConfig();
  log.info(`LLM: ${config.model} @ ${config.baseUrl} (key ${config.apiKey ? 'set' : 'not set'})`);
  const notes = selectNotes();
  const manifest = readManifest();
  const jobs = [];
  for (const note of notes) {
    if (!targetLangsFor(note).includes(LANG)) continue;
    const st = translationState(note, LANG, manifest);
    if (st.state === 'approved' && !FORCE) {
      log.info(`skip ${note.translationKey}: approved translation — pass --force to regenerate`);
      continue;
    }
    if ((st.state === 'needs-review' || st.state === 'outdated' || st.state === 'rejected') && !FORCE) {
      log.info(`skip ${note.translationKey}: translation exists (${st.state}) — review it, or pass --force`);
      continue;
    }
    jobs.push(note);
  }
  if (LIMIT) jobs.splice(Number(LIMIT));

  if (!jobs.length) {
    log.info('nothing to translate.'); return;
    return;
  }
  log.info(`${jobs.length} document(s) to translate into ${LANG}${DRY_RUN ? ' [dry-run]' : ''}`);

  const fromInfo = langInfo(jobs[0].sourceLang);
  const toInfo = langInfo(LANG);
  let done = 0;
  for (const note of jobs) {
    try {
      log.info(`\n→ ${note.rel}`);
      const result = await translateMarkdown({
        markdown: note.body,
        fromLabel: fromInfo.label,
        toLabel: toInfo.label,
        targetLang: LANG,
        translationKey: note.translationKey,
        config,
        onProgress: (m) => log.info(`   ${m}`),
      });
      if (result.structuralProblems.length) log.warn(`   structure: ${result.structuralProblems.join('; ')}`);
      if (DRY_RUN) {
        log.info(`   [dry-run] ${result.units} units, ${result.failed.length} unchecked`);
        continue;
      }
      const saved = saveTranslation({
        note,
        lang: LANG,
        markdown: result.markdown,
        meta: { model: config.model, units: result.units, structuralProblems: result.structuralProblems },
        force: FORCE,
      });
      if (saved.written) {
        done++;
        log.ok(`   saved ${saved.file} (status: needs-review)`);
      } else {
        log.warn(`   not saved: ${saved.reason}`);
      }
    } catch (err) {
      log.error(`   failed: ${err.message}`);
    }
  }
  log.info(`\ndone: ${done}/${jobs.length} translated. Review them with: node scripts/translate.mjs review --lang ${LANG}`);
}

/** `review` — list translations waiting for human review. */
function cmdReview() {
  const notes = collectNotes();
  const { rows } = buildReport(selectNotes(), readManifest());
  const pending = rows.filter((r) => r.lang === LANG && (r.state === 'needs-review' || r.state === 'outdated'));
  if (!pending.length) {
    log.info(`no pending reviews for ${LANG}.`);
    return;
  }
  for (const r of pending) {
    const diag = reviewDiagnostics(notes.find((n) => n.translationKey === r.translationKey), LANG);
    const changed = r.state === 'outdated' ? ' (source changed!)' : '';
    log.info(`${stateBadge(r.state)}  ${r.translationKey}${changed}`);
    if (diag) log.info(`    ${diag.file} · ${diag.lines} lines · ${diag.persianLetters} Persian chars · title: ${diag.title || '—'}`);
  }
  log.info(`\n${pending.length} pending. Open the files, then:`);
  log.info(`  node scripts/translate.mjs approve <translationKey> --lang ${LANG}`);
  log.info(`  node scripts/translate.mjs reject  <translationKey> --lang ${LANG}`);
}

/** `show` — show one translation file + diagnostics. */
function cmdShow(key) {
  const note = collectNotes().find((n) => n.translationKey === key);
  if (!note) return log.error(`unknown translationKey "${key}"`);
  const diag = reviewDiagnostics(note, LANG);
  if (!diag) return log.info(`${key}: no ${LANG} translation yet.`);
  log.info(`file: ${diag.file}\ntitle: ${diag.title}\nlines: ${diag.lines} · Persian chars: ${diag.persianLetters} · fences: ${diag.hasFences}`);
  log.info('---');
  log.info(fs.readFileSync(diag.file, 'utf8').slice(0, 2000));
}

/** `status` — summary + hash-based outdated detection. */
function cmdStatus() {
  if (WRITE) {
    const { changed } = markOutdated();
    for (const c of changed) log.info(`marked outdated: ${c.lang}:${c.translationKey} (was ${c.from})`);
    log.info(`${changed.length} translation(s) marked outdated.`);
  }
  const { rows } = buildReport(collectNotes(), readManifest());
  const byLang = {};
  for (const r of rows) {
    byLang[r.lang] = byLang[r.lang] || { missing: 0, 'needs-review': 0, approved: 0, outdated: 0, rejected: 0 };
    byLang[r.lang][r.state]++;
  }
  log.info('Translation status (source note × target language):');
  for (const [lang, c] of Object.entries(byLang)) {
    log.info(`  ${lang}: ` + Object.entries(c).map(([k, v]) => `${k}=${v}`).join('  '));
  }
  const outdated = rows.filter((r) => r.state === 'outdated');
  if (outdated.length) {
    log.warn(`${outdated.length} outdated translation(s):
`);
    for (const r of outdated.slice(0, 20)) log.warn(`   ${r.lang}:${r.translationKey}`);
  }
}

/** `clean` — drop manifest entries whose source note disappeared. */
async function cmdClean() {
  const { writeManifest } = await import('./lib/content.mjs');
  const known = new Set(collectNotes().map((n) => n.translationKey));
  const manifest = readManifest();
  let removed = 0;
  for (const [id, entry] of Object.entries(manifest.entries)) {
    if (known.has(entry.translationKey)) continue;
    delete manifest.entries[id];
    removed++;
    log.info(`dropped manifest entry ${id}`);
  }
  if (removed) writeManifest(manifest);
  log.ok(`manifest cleaned (${removed} stale entries).`);
}

// ---------------------------------------------------------------------------
// CLI dispatch
// ---------------------------------------------------------------------------
const needsKey = ['list', 'plan', 'run', 'review', 'show', 'approve', 'reject', 'status', 'clean'];
if (!needsKey.includes(command)) {
  log.error(`unknown command "${command}". Commands: ${needsKey.join(', ')}`);
  process.exit(1);
}

(async () => {
  try {
    if (command === 'list') cmdList();
    else if (command === 'plan') cmdPlan();
    else if (command === 'run') await cmdRun();
    else if (command === 'review') cmdReview();
    else if (command === 'show') cmdShow(positional[0] || '');
    else if (command === 'approve') {
      const key = positional[0];
      if (!key) throw new Error('usage: translate.mjs approve <translationKey> [--lang fa]');
      const r = approveTranslation(key, LANG);
      if (r.ok) log.ok(`${LANG}:${key} approved`); else log.error(r.reason);
    } else if (command === 'reject') {
      const key = positional[0];
      if (!key) throw new Error('usage: translate.mjs reject <translationKey> [--lang fa]');
      const r = rejectTranslation(key, LANG);
      if (r.ok) log.ok(`${LANG}:${key} rejected`); else log.error(r.reason);
    } else if (command === 'status') cmdStatus();
    else if (command === 'clean') await cmdClean();
  } catch (err) {
    log.error(err.stack || err.message);
    process.exit(1);
  }
})();

