/**
 * translate-segmenter.mjs — split Markdown into translatable text units and
 * reassemble them after translation.
 *
 * Guarantees:
 *  - Fenced code blocks, inline code spans and LaTeX stay byte-for-byte.
 *  - URLs, file paths, CLI flags and file names inside prose are protected.
 *  - Markdown syntax (headings, lists, tables, callouts, emphasis, links)
 *    stays in place; only the text between the syntax is extracted.
 *  - Frontmatter: only whitelisted keys are translated.
 *
 * Units are numbered:  u1: text ...   and the LLM answers with the same ids.
 */

const PH_OPEN = '\uE000';
const PH_CLOSE = '\uE001';
const PH_RE = /\uE000(\d+)\uE001/g;
const ph = (i) => `${PH_OPEN}${i}${PH_CLOSE}`;

/** Fragments that must never be sent to the translator. */
const PROTECT_RES = [
  /https?:\/\/[^\s<>"'`)\]]+/g, // URLs
  /\]\([^)\n]+\)/g, // markdown link / image destinations
  /\[\[[^\]\n]+\]\]/g, // wikilinks
  /\b[A-Za-z]:\\[^\s`"'<>|]*/g, // Windows paths
  /(?<![\w])\/(?:home|usr|etc|var|opt|tmp|bin|sbin|lib|root|mnt|media|proc|sys|dev|boot|srv|run)(?:\/[^\s`"'<>|]*)?/g, // unix paths
  /\b[\w.-]+\.(?:cs|csproj|sln|json|yml|yaml|xml|md|txt|png|jpe?g|gif|svg|css|js|ts|mts|ps1|sh|conf|env|sql|proto|html|vue|dll|exe|config|toml|lock)\b/gi, // file names
  /(?<!\S)--[a-z][a-z0-9-]*/gi, // CLI flags
];

/** Inline constructs whose *text* is translated but whose syntax is kept. */
const INLINE_RE = /(!?)\[([^\]\n]+)\]\(([^)\n]+)\)|`([^`\n]+)`|\$([^$\n]+)\$|(<\/?[A-Za-z][^<>\n]*>)/g;

/** Obsidian callout marker `[!type]` — a keyword, never translated. */
const CALLOUT_MARKER_RE = /\[![A-Za-z][A-Za-z0-9_-]*\][+-]?/g;

const RE_FENCE = /^\s{0,3}(`{3,}|~{3,})/;

export function hasLetters(text) {
  return /\p{L}/u.test(text);
}

const isCjkOrLatin = (c) => /[A-Za-z]/.test(c);

/**
 * Replace protected substrings with numbered placeholders.
 * Returns { text, placeholders } where placeholders[i] is the original token
 * for placeholder i (never translated, re-inserted verbatim).
 */
function protect(text) {
  const placeholders = [];
  let out = text;
  for (const re of PROTECT_RES) {
    out = out.replace(re, (m) => {
      const i = placeholders.length;
      placeholders.push(m);
      return ph(i);
    });
  }
  return { text: out, placeholders };
}

function unprotect(text, placeholders) {
  return text.replace(PH_RE, (m, i) => placeholders[Number(i)] ?? m);
}

/**
 * Placeholder table shared by one line / block: index → original text.
 * Kept / tokens are stored separately so the model sees `\uE000N\uE001` only.
 */
function makeLineProtector() {
  const placeholders = [];
  const protectOne = (s) => {
    const i = placeholders.length;
    placeholders.push(s);
    return ph(i);
  };
  return { placeholders, protectOne };
}

/**
 * Protect one line of Markdown. Returns the line with placeholders or null
 * when there is no translatable letter left.
 * @param {string} line
 * @param {(s:string)=>string} protectOne
 */
function protectLine(line, protectOne) {
  // 1. Inline constructs: code, math, html tags, links, wikilinks.
  let out = '';
  let last = 0;
  for (const m of line.matchAll(INLINE_RE)) {
    out += line.slice(last, m.index);
    const whole = m[0];
    // `[text](url)` and `![alt](url)` → placeholder for the URL part only;
    // the visible text stays translatable.
    if (/^!?\[/.test(whole)) {
      const mm = whole.match(/^(!?\[)([^\]]+)(\]\([^)]+\))$/);
      out += mm[1] + mm[2] + protectOne(mm[3]);
    } else {
      out += protectOne(whole);
    }
    last = m.index + whole.length;
  }
  out += line.slice(last);

  // 1b. Obsidian callout markers like `[!tip]` are keywords — protect them.
  out = out.replace(CALLOUT_MARKER_RE, (m) => protectOne(m));

  // 2. Bare URLs, file names, paths, flags inside remaining prose.
  out = out.replace(/(?<!\uE001)https?:\/\/[^\s<>"'`)\]]+/g, (m) => protectOne(m));
  out = out.replace(/\b[A-Za-z]:\\[^\s`"'<>|]*/g, (m) => protectOne(m));
  out = out.replace(
    /(?<![\w])\/(?:home|usr|etc|var|opt|tmp|bin|sbin|lib|root|mnt|media|proc|sys|dev|boot|srv|run)(?:\/[^\s`"'<>|]*)?/g,
    (m) => protectOne(m)
  );
  out = out.replace(
    /\b[\w.-]+\.(?:cs|csproj|sln|json|yml|yaml|xml|md|txt|png|jpe?g|gif|svg|css|js|ts|mts|ps1|sh|conf|env|sql|proto|html|vue|dll|exe|config|toml|lock)\b/gi,
    (m) => protectOne(m)
  );
  out = out.replace(/(?<!\S)--[a-z][a-z0-9-]*/gi, (m) => protectOne(m));

  return out;
}

/* ------------------------------------------------------------------------- */
/* Block segmentation                                                         */
/* ------------------------------------------------------------------------- */

/**
 * Decide whether a block line is "translatable prose" and build a unit.
 * Supported block types:
 *   paragraph line, heading, list item, table row/cell, blockquote line,
 *   callout title (`::: callout type Title`), frontmatter title/description.
 *
 * Each unit keeps only the translatable portion of the line; its prefix and
 * suffix are static and re-attached when joining the answer.
 *
 * @param {string} line
 * @returns {{ prefix: string, body: string, suffix: string, placeholders: string[] }|null}
 */
function segmentLine(line) {
  if (!hasLetters(line.replace(/```[^`]*```|`[^`]*`/g, ''))) return null;

  // Headings: "## Title" — keep the marker.
  let m = line.match(/^(\s{0,3}#{1,6}\s+)(.*?)(\s*#+\s*)?$/);
  if (m) {
    const p = makeProtectorFromProtected(m[2]);
    return { prefix: m[1], ...p, suffix: m[3] || '' };
  }
  // Table row: "| a | b |"
  if (/^\s*\|/.test(line)) {
    return segmentTableRow(line);
  }
  // List item: "- text" / "1. text" / "- [ ] text"
  m = line.match(/^(\s*(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?)(.*)$/);
  if (m) {
    const p = makeProtectorFromProtected(m[2]);
    return { prefix: m[1], ...p, suffix: '' };
  }
  // Blockquote: "> text"
  m = line.match(/^(\s*>\s?)(.*)$/);
  if (m) {
    const p = makeProtectorFromProtected(m[2]);
    return { prefix: m[1], ...p, suffix: '' };
  }
  // Callout header: "::: callout tip Title" → only the title is translated.
  if (/^:{3,}\s/.test(line)) {
    const callout = line.match(/^(:{3,}\s*callout\s+[A-Za-z-]+\s*)(.*)$/);
    if (callout && callout[2].trim()) {
      const p = makeProtectorFromProtected(callout[2]);
      return { prefix: callout[1], ...p, suffix: '' };
    }
    return null;
  }
  // Definition-style: "**Term:** rest" → treat as a whole line, protect markers.
  const p = makeProtectorFromProtected(line);
  return { prefix: '', ...p, suffix: '' };
}

function makeProtectorFromProtected(text) {
  const protectOne = makeLineProtector();
  const body = protectLine(text, protectOne.protectOne);
  return { body, placeholders: protectOne.placeholders };
}

function segmentTableRow(line) {
  // `| a | b |` → prefix '| ', then cells joined with ' | ', suffix ' |'
  const leading = line.match(/^\s*/)[0];
  const core = line.trim();
  const inner = core.slice(1, core.endsWith('|') ? -1 : core.length);
  if (!hasLetters(inner)) return null;
  const cells = inner.split('|');
  // protect each cell separately and join with ` | `
  const parts = [];
  const placeholders = [];
  for (const c of cells) {
    const p = makeProtectorFromProtected(c.trim());
    const base = placeholders.length;
    placeholders.push(...p.placeholders);
    // renumber placeholders in this cell's body to the shared table
    const rebased = p.body.replace(PH_RE, (m, i) => ph(base + Number(i)));
    parts.push(rebased);
  }
  return {
    prefix: leading + '| ',
    body: parts.join(' | '),
    suffix: core.endsWith('|') ? ' |' : '',
    placeholders,
  };
}

/* ------------------------------------------------------------------------- */
/* Whole-document segment / reassemble                                        */
/* ------------------------------------------------------------------------- */

const FRONTMATTER_KEY_RE = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/;
const TRANSLATABLE_KEYS = new Set(['title', 'description', 'tagline', 'text', 'details', 'sidebarLabel', 'summary', 'label']);

/**
 * Split a Markdown body into a list of line records. Fenced code blocks,
 * HTML comment regions and dataview fences are opaque and never segmented.
 *
 * @param {string} markdown
 * @returns {Array<{ line: string, kind: 'text'|'opaque' }>}
 */
export function splitBody(markdown) {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let fence = null; // { marker, len }
  let inComment = false;
  for (const line of lines) {
    const inner = line.replace(/^(?:\s*>)*\s*/g, '');
    const fm = inner.match(RE_FENCE);
    if (fence) {
      out.push({ line, kind: 'opaque' });
      const close = inner.match(/^\s*(`{3,}|~{3,})\s*$/);
      if (close && close[1][0] === fence.marker && close[1].length >= fence.len) fence = null;
      continue;
    }
    if (fm) {
      fence = { marker: fm[1][0], len: fm[1].length };
      out.push({ line, kind: 'opaque' });
      continue;
    }
    if (inComment) {
      out.push({ line, kind: 'opaque' });
      if (line.includes('-->')) inComment = false;
      continue;
    }
    if (line.includes('<!--') && !line.includes('-->')) {
      inComment = true;
      out.push({ line, kind: 'opaque' });
      continue;
    }
    out.push({ line, kind: 'text' });
  }
  return out;
}

/**
 * Segment a document (frontmatter + body) into translation units.
 *
 * @param {string} markdown  full file content (frontmatter optional)
 * @returns {{
 *   units: Array<{ id: string, text: string, prefix: string, suffix: string, placeholders: string[], where: 'frontmatter'|'body', lineNo: number }>,
 *   lines: Array<{ line: string, unitId: string|null }>,
 *   frontmatter: string,
 *   body: string
 * }}
 */
export function segmentDocument(markdown) {
  const text = markdown.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  let frontmatter = '';
  let body = text;
  const fmMatch = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (fmMatch) {
    frontmatter = fmMatch[1];
    body = text.slice(fmMatch[0].length);
  }

  const units = [];
  const records = []; // { line, unitId }
  let n = 0;
  const addUnit = (seg, where) => {
    const id = `u${++n}`;
    units.push({
      id,
      text: seg.body,
      prefix: seg.prefix || '',
      suffix: seg.suffix || '',
      placeholders: seg.placeholders || [],
      where,
    });
    return id;
  };

  // --- frontmatter: only whitelisted scalar keys are translated ---
  if (frontmatter) {
    for (const line of frontmatter.split('\n')) {
      const m = line.match(FRONTMATTER_KEY_RE);
      const key = m ? m[1] : null;
      if (m && TRANSLATABLE_KEYS.has(key) && m[2].trim()) {
        // strip surrounding quotes, translate the value, re-add quotes
        const raw = m[2].trim();
        const quoted = (raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"));
        const value = quoted ? raw.slice(1, -1) : raw;
        if (hasLetters(value)) {
          const p = makeProtectorFromProtected(value);
          const id = addUnit({ ...p, prefix: '', suffix: '' }, 'frontmatter');
          units[units.length - 1].fmPrefix = `${key}: ${quoted ? raw[0] : ''}`;
          units[units.length - 1].fmSuffix = quoted ? raw[0] : '';
        }
      }
    }
  }

  // --- body ---
  const bodyRecords = splitBody(body);
  for (const rec of bodyRecords) {
    if (rec.kind === 'opaque' || rec.line.trim() === '') {
      records.push({ line: rec.line, unitId: null });
      continue;
    }
    // HTML-comment-only lines and closing container fences (`:::`) are opaque
    if (/^\s*:::+\s*$/.test(rec.line) || /^\s*(?:---|\*\*\*|___)\s*$/.test(rec.line)) {
      records.push({ line: rec.line, unitId: null });
      continue;
    }
    const seg = segmentLine(rec.line);
    if (!seg || !hasLetters(unprotect(seg.body, seg.placeholders).replace(PH_RE, ''))) {
      records.push({ line: rec.line, unitId: null });
      continue;
    }
    const id = addUnit(seg, 'body');
    records.push({ line: rec.line, unitId: id });
  }

  return { units, records, frontmatter, body };
}

/* ------------------------------------------------------------------------- */
/* Reassembly                                                                 */
/* ------------------------------------------------------------------------- */

/**
 * Rebuild the translated Markdown from a segmentation and the model answers.
 *
 * @param {ReturnType<typeof segmentDocument>} doc
 * @param {Record<string,string>} answers  unit id → translated body
 * @returns {{ markdown: string, missing: string[] }}
 */
export function reassemble(doc, answers) {
  const missing = [];
  // Frontmatter: start from the original and replace only translated values.
  let fmOut = doc.frontmatter;
  if (fmOut) {
    const fmLines = fmOut.split('\n');
    const fmUnits = doc.units.filter((u) => u.where === 'frontmatter');
    for (const unit of fmUnits) {
      const answer = answers[unit.id];
      if (answer === undefined) {
        missing.push(unit.id);
        continue;
      }
      const value = unprotect(answer.trim(), unit.placeholders);
      const key = unit.fmPrefix.replace(/:.*$/, '');
      const idx = fmLines.findIndex((l) => new RegExp(`^${key}\\s*:`).test(l));
      if (idx >= 0) fmLines[idx] = `${key}: ${unit.fmPrefix.replace(/^[^:]*:\s*/, '')}${value}${unit.fmSuffix}`;
    }
    fmOut = fmLines.join('\n');
  }

  const outLines = doc.records.map((rec) => {
    if (!rec.unitId) return rec.line;
    const unit = doc.units.find((u) => u.id === rec.unitId);
    if (unit.where === 'frontmatter') return rec.line; // written through fmOut
    const answer = answers[unit.id];
    if (answer === undefined) {
      missing.push(unit.id);
      return rec.line;
    }
    return unit.prefix + unprotect(answer, unit.placeholders) + unit.suffix;
  });

  const frontmatter = fmOut ? `---\n${fmOut}\n---\n` : '';
  return { markdown: frontmatter + outLines.join('\n'), missing };
}

/** Placeholder ids the model is not allowed to drop, duplicate or invent. */
export function placeholdersOf(text) {
  return [...text.matchAll(PH_RE)].map((m) => Number(m[1]));
}

/**
 * Validate one translated unit against its source unit.
 * @returns {{ ok: boolean, problems: string[] }}
 */
export function validateUnit(unit, answer) {
  const problems = [];
  if (typeof answer !== 'string' || answer.trim() === '') {
    problems.push('empty translation');
    return { ok: false, problems };
  }
  const srcPh = placeholdersOf(unit.text).sort((a, b) => a - b);
  const outPh = placeholdersOf(answer).sort((a, b) => a - b);
  if (srcPh.length !== outPh.length || srcPh.some((v, i) => v !== outPh[i])) {
    problems.push(`placeholder mismatch: expected [${srcPh.join(',')}] got [${outPh.join(',')}]`);
  }
  if (answer.includes('\n')) problems.push('translation contains a newline (unit must stay on one line)');
  return { ok: problems.length === 0, problems };
}

/** Count code fences in a Markdown body (used by validation). */
export function fenceCount(markdown) {
  return (markdown.match(/^\s{0,3}(`{3,}|~{3,})/gm) || []).length;
}

/** Inline code spans in a Markdown body (strings, sorted for comparison). */
export function inlineCodeSpans(markdown) {
  return [...markdown.matchAll(/`([^`\n]+)`/g)].map((m) => m[1]).sort();
}

/** Block-level syntax signature of a Markdown body. */
export function syntaxSignature(markdown) {
  const body = markdown.replace(/^---\n[\s\S]*?\n---\n?/, '');
  return {
    fences: fenceCount(body),
    inlineCode: inlineCodeSpans(body).length,
    headings: (body.match(/^#{1,6}\s/gm) || []).length,
    tables: (body.match(/^\s*\|/gm) || []).length,
    images: (body.match(/!\[[^\]]*\]\([^)]+\)/g) || []).length,
    links: (body.match(/(?<!!)\[[^\]]+\]\([^)]+\)/g) || []).length,
  };
}


