/**
 * translator.mjs — AI-assisted Markdown translation core.
 *
 * Flow:
 *   1. segmentDocument(source)  → numbered text units (code/syntax untouched)
 *   2. translateUnits(units)    → LLM fills in `uN: <translation>` lines
 *   3. validate + reassemble    → Markdown with the original structure
 *   4. apply                   → translations/content/<lang>/<translationKey>.md
 *                                 + manifest entry (status: needs-review)
 *
 * The model is instructed to translate educational prose naturally, keep all
 * technical terms in English, keep placeholders (`\uE000N\uE001`) untouched and
 * return exactly one line per unit.
 */
import fs from 'node:fs';
import path from 'node:path';
import { chat, llmConfig, log } from './llm-client.mjs';
import {
  segmentDocument, reassemble, validateUnit, syntaxSignature,
} from './translate-segmenter.mjs';
import {
  translationSiblingPath, readManifest, writeManifest, entryId, sourceHashOf, relToRoot,
} from './content.mjs';
import { TRANSLATION_STATUS } from './i18n-config.mjs';

/** Maximum characters of unit text per LLM request (keeps prompts small & reliable). */
const BATCH_CHARS = 6000;

/**
 * System prompt: the contract between the translator and the LLM.
 */
export function buildSystemPrompt(fromLangLabel, toLangLabel) {
  return [
    `You are a senior technical writer and translator for a computer-science documentation website.`,
    `Translate educational Markdown prose from ${fromLangLabel} to natural, accurate ${toLangLabel}.`,
    `Write like an experienced teacher: clear, fluent, idiomatic — not word-for-word.`,
    '',
    'HARD RULES:',
    `1. Translate ONLY the human-readable text. Keep every placeholders such as ⟦0⟧ or U+E000 <number> U+E001 exactly as-is (same number, same position meaning).`,
    '2. NEVER translate programming code, code identifiers, CLI commands, flags, URLs, file paths, or file names.',
    '3. Technical terminology stays in English (e.g. thread, cache, dependency injection, Docker image, HTTP status code). Translate only the surrounding connective prose.',
    '4. Preserve Markdown syntax exactly: **bold**, *italic*, `inline code`, [link text](never-change-url), ![alt](url), tables (keep pipes and alignment), list markers, # headings, > quotes, ::: containers, $math$.',
    '5. Keep the leading/trailing markers given to you; only translate the words. Do not add or remove punctuation that is part of Markdown.',
    '6. Keep one unit per line. Never merge or split units, never add notes or explanations.',
    '7. Use consistent translations for repeated terminology across all units.',
    '8. Keep the original tone (teaching, direct, concise). Do not invent facts.',
    '',
    'OUTPUT FORMAT (strict):',
    'u1: <translation of unit u1>',
    'u2: <translation of unit u2>',
    '... one line per input unit, in the same order, with the same ids ...',
  ].join('\n');
}

/** Build the user message for a batch of units. */
export function buildUserPrompt(units) {
  const lines = units.map((u) => {
    const visible = u.text
      .replace(/\uE000(\d+)\uE001/g, (_m, n) => `⟦${n}⟧`)
      .trim();
    return `${u.id}: ${visible}`;
  });
  return [
    'Translate the text of each unit below. Return ONLY the `uN: ...` lines.',
    '',
    ...lines,
  ].join('\n');
}

/** Convert prompt-visible ⟦N⟧ back to internal placeholders. */
function restorePlaceholders(text) {
  return String(text).replace(/⟦(\d+)⟧/g, (_m, n) => `\uE000${n}\uE001`);
}

/**
 * Parse the model answer into a map unitId → translated text.
 * Tolerates: bullets, bold ids, missing/extra whitespace, code fences.
 */
export function parseAnswer(answer, expectedIds) {
  const out = {};
  const text = String(answer).replace(/```[a-zA-Z]*\n?/g, (m) => (m.includes('```') ? '' : m));
  const lineRe = /^\s*(?:[-*•]\s*)?(?:\*\*)?(u\d+)(?:\*\*)?\s*[:：]\s?(.*)$/;
  let currentId = null;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine;
    const m = line.match(lineRe);
    if (m) {
      currentId = m[1];
      out[currentId] = restorePlaceholders(m[2].trim());
    } else if (currentId && line.trim() && expectedIds.includes(currentId)) {
      // continuation line: only accept when the unit tolerates it (validator
      // rejects newlines), join with a space so the result stays usable.
      out[currentId] = (out[currentId] + ' ' + line.trim()).trim();
    }
  }
  // Keep only ids the segmenter expects.
  const filtered = {};
  for (const id of expectedIds) if (out[id] !== undefined) filtered[id] = out[id];
  return filtered;
}

/** Split units into batches that stay below BATCH_CHARS characters. */
export function batchUnits(units, maxChars = BATCH_CHARS) {
  const batches = [];
  let cur = [];
  let size = 0;
  for (const u of units) {
    const len = u.text.length + 16;
    if (cur.length && size + len > maxChars) {
      batches.push(cur);
      cur = [];
      size = 0;
    }
    cur.push(u);
    size += len;
  }
  if (cur.length) batches.push(cur);
  return batches;
}

/**
 * Translate a single unit through the LLM (used when a batch had failures).
 * Retries once with a stricter prompt.
 */
async function translateUnitsWithRetry(units, fromLabel, toLabel, config, attempt = 0) {
  const system = buildSystemPrompt(fromLabel, toLabel);
  const user = buildUserPrompt(units);
  const answer = await chat({ system, user, config });
  const parsed = parseAnswer(answer, units.map((u) => u.id));
  const results = {};
  const failed = [];
  for (const u of units) {
    const candidate = parsed[u.id];
    const check = validateUnit(u, candidate);
    if (check.ok) results[u.id] = candidate;
    else failed.push({ unit: u, problems: check.problems, got: candidate });
  }
  if (failed.length && attempt < 1) {
    log.warn(`${failed.length} unit(s) failed validation — retrying those units individually`);
    for (const f of failed) {
      try {
        const single = await translateUnitsWithRetry([f.unit], fromLabel, toLabel, config, 1);
        if (single[f.unit.id] !== undefined) results[f.unit.id] = single[f.unit.id];
        else log.warn(`still failing: ${f.unit.id} (${f.problems.join('; ')})`);
      } catch (err) {
        log.warn(`retry error for ${f.unit.id}: ${err.message}`);
      }
    }
  } else if (failed.length) {
    log.warn(`${failed.length} unit(s) could not be validated: ${failed.map((f) => f.unit.id).join(', ')}`);
  }
  return results;
}

/**
 * Translate a Markdown document.
 *
 * @param {object} args
 * @param {string} args.markdown       source file content (frontmatter + body)
 * @param {string} args.fromLabel      human label of source language
 * @param {string} args.toLabel        human label of target language
 * @param {string} [args.targetLang]   language code (e.g. 'fa') — added as a marker
 * @param {object} [args.config]       llm config
 * @param {(msg:string)=>void} [args.onProgress]
 * @returns {Promise<{ markdown: string, units: number, failed: string[], translationKey?: string }>}
 */
export async function translateMarkdown({
  markdown, fromLabel, toLabel, targetLang = 'fa', translationKey = null,
  config = llmConfig(), onProgress = () => {},
}) {
  const doc = segmentDocument(markdown);
  const answers = {};
  const batches = batchUnits(doc.units);
  let batchNo = 0;
  for (const batch of batches) {
    batchNo++;
    onProgress(`batch ${batchNo}/${batches.length} (${batch.length} units)`);
    const result = await translateUnitsWithRetry(batch, fromLabel, toLabel, config);
    Object.assign(answers, result);
  }
  const failed = doc.units.filter((u) => answers[u.id] === undefined).map((u) => u.id);
  const { markdown: translated } = reassemble(doc, answers);

  // Structural validation: the reassembled document must keep the source syntax.
  const srcSig = syntaxSignature(markdown);
  const outSig = syntaxSignature(translated);
  const structuralProblems = [];
  for (const key of Object.keys(srcSig)) {
    if (srcSig[key] !== outSig[key]) structuralProblems.push(`${key}: ${srcSig[key]} → ${outSig[key]}`);
  }
  if (failed.length) structuralProblems.push(`untranslated units: ${failed.join(', ')}`);

  const header = {
    lang: targetLang,
    translationKey: translationKey || undefined,
    translatedFrom: targetLang === 'fa' ? 'en' : 'fa',
    translationStatus: TRANSLATION_STATUS.NEEDS_REVIEW,
  };
  const body = translated.replace(/^---\n[\s\S]*?\n---\n?/, '');
  const fm = translated.match(/^---\n([\s\S]*?)\n---\n?/);
  const fmBlock = fm ? fm[1] + '\n' : '';
  const withMarkers = `---\n${fmBlock}${Object.entries(header)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')}\n---\n${body}`;

  return {
    markdown: withMarkers,
    units: doc.units.length,
    failed,
    structuralProblems,
  };
}

/**
 * Save a translated document + manifest entry.
 *
 * Never overwrites without explicit confirmation: when the target file exists
 * and its manifest entry is not `needs-review`, the caller must pass `force`.
 *
 * @param {object} args
 * @param {object} args.note       source note (from collectNotes)
 * @param {string} args.lang       target language
 * @param {string} args.markdown   translated Markdown
 * @param {{ model?: string, units?: number, structuralProblems?: string[] }} [args.meta]
 * @param {boolean} [args.force]
 * @returns {{ written: boolean, reason?: string, file?: string, entry?: object }}
 */
export function saveTranslation({ note, lang, markdown, meta = {}, force = false }) {
  const manifest = readManifest();
  const id = entryId(lang, note.translationKey);
  const existing = manifest.entries[id];
  // The translation is written next to its source, `<name>-<lang>.md`, so the
  // vault is the single place where both languages of a note live.
  const file = translationSiblingPath(lang, note);
  const fileExists = fs.existsSync(file);

  if (fileExists && existing && existing.status !== TRANSLATION_STATUS.NEEDS_REVIEW && !force) {
    return { written: false, reason: `existing translation is "${existing.status}" — pass --force to overwrite`, file };
  }
  if (fileExists && !existing && !force) {
    return { written: false, reason: 'existing translation file is not tracked in the manifest — pass --force to overwrite', file };
  }

  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, markdown.endsWith('\n') ? markdown : markdown + '\n', 'utf8');
  const now = new Date().toISOString();
  const entry = {
    ...(existing || {}),
    lang,
    translationKey: note.translationKey,
    sourceFile: note.rel,
    sourceLang: note.sourceLang,
    sourceHash: sourceHashOf(note),
    sourceModified: fs.statSync(note.abs).mtime.toISOString(),
    file: relToRoot(file),
    status: TRANSLATION_STATUS.NEEDS_REVIEW,
    model: meta.model || llmConfig().model,
    units: meta.units ?? null,
    structuralProblems: meta.structuralProblems || [],
    createdAt: existing?.createdAt || now,
    updatedAt: now,
    reviewedAt: existing?.reviewedAt || null,
  };
  manifest.entries[id] = entry;
  writeManifest(manifest);
  return { written: true, file, entry };
}

