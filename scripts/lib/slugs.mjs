/**
 * Slug helpers shared by the docs generator.
 */

/** Folder name → URL segment: "Clean Architecture" → "clean-architecture". */
export function slugifyPath(name) {
  return String(name)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** File name (without .md) → page file name. */
export function slugifyFile(name) {
  return slugifyPath(name);
}

/**
 * Human title from a note file name when frontmatter carries none:
 *  "01 - What is ADO.NET" → "What is ADO.NET"
 *  "Style Snippet"        → "Style Snippet"
 */
export function titleFromFileName(name) {
  return String(name)
    .replace(/^\d+\s*-\s*/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Order index of a numbered note: "07 - Value Objects" → 7, "00 - Index" → 0,
 * unnumbered → Infinity (keeps them in alphabetical order after the chapters).
 */
export function chapterNumber(name) {
  const m = String(name).match(/^(\d+)/);
  return m ? Number(m[1]) : Number.POSITIVE_INFINITY;
}

/** Escape a plain title for use inside generated markdown link text. */
export function mdText(text) {
  return String(text).replace(/[<>]/g, (c) => (c === '<' ? '&lt;' : '&gt;')).replace(/([\[\]])/g, '\\$1');
}
