/**
 * Obsidian → VitePress markdown transform.
 *
 * Handles:
 *  - Wikilinks: [[Note]], [[Note|Alias]], [[Note#Heading]], [[folder/Note|Alias]]
 *  - Callouts:  > [!type] Title ... lines  →  ::: type Title ... :::
 *               (including code fences and lists inside the callout)
 *  - Inline tags: #topic/subtag  →  <span class="vp-tag">…</span>
 *  - Inline HTML kept as-is (VitePress / Vue is fine with <br>, <mark>, <u>, <sup>)
 *  - Raw text that looks like HTML (e.g. <T>, <string>, <int> in prose) is escaped
 *  - VitePress/Vue interpolation {{ … }} is escaped outside of code blocks
 *  - Obsidian comments %% … %% are removed
 *  - dataview blocks become plain text fences that are dropped
 *  - "Start of picture text" OCR blocks stay hidden as HTML comments
 *
 * The transform is line-based and never touches fenced code blocks, so
 * code samples are preserved byte-for-byte.
 */

export const CALLOUT_MAP = {
  abstract: 'abstract',
  summary: 'summary',
  info: 'info',
  todo: 'todo',
  tip: 'tip',
  success: 'success',
  question: 'question',
  warning: 'warning',
  caution: 'warning',
  danger: 'danger',
  error: 'danger',
  example: 'example',
  quote: 'quote',
  cite: 'quote',
  note: 'note',
  important: 'important',
  failure: 'danger',
  bug: 'danger',
};

// Tags that are safe to keep in the rendered HTML.
const ALLOWED_HTML = new Set([
  'br', 'mark', 'u', 'sup', 'sub', 'kbd', 'a', 'img', 'code', 'pre', 'b', 'i',
  'strong', 'em', 'span', 'div', 'details', 'summary', 'table', 'thead', 'tbody',
  'tr', 'td', 'th', 'ul', 'ol', 'li', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'blockquote', 'hr', 'center', 'small', 'svg', 'path', 'del', 'ins', 'wbr',
]);

const FENCE_RE = /^(\s*)(`{3,}|~{3,})(.*)$/;

/**
 * @param {string} body         markdown body (frontmatter already stripped)
 * @param {(target:string, fragment?:string)=>string|null} resolveLink
 *        returns the VitePress-relative URL for a wikilink target, or null if unknown
 * @param {(target:string)=>string|null} [resolveAsset]
 *        returns the VitePress-relative URL for an embedded media target
 *        (`![[…png]]`), or null if unknown
 */
export function transformObsidian(body, resolveLink, resolveAsset = null) {
  const lines = body.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let fence = null; // { marker, lang }
  let inComment = false; // %% comments
  let inPicture = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // --- fenced code: copy verbatim -------------------------------------
    // Fences may be inside a blockquote (`> ```csharp`), so detection strips
    // the blockquote prefix first; the original line is still pushed as-is
    // and `calloutBlocksToContainers` removes the `> ` prefix later.
    const inner = line.replace(/^(?:>\s?)+/, '');
    const fm = inner.match(FENCE_RE);

    if (fence) {
      out.push(line);
      const close = inner.match(/^(\s*)(`{3,}|~{3,})\s*$/);
      if (close && close[2][0] === fence.marker[0] && close[2].length >= fence.marker.length) {
        fence = null;
      }
      continue;
    }
    if (fm && !isInlineFence(fm)) {
      const lang = fm[3].trim().split(/\s+/)[0] || '';
      fence = { marker: fm[2], lang };
      // dataview fences are Obsidian-only: drop the block entirely.
      if (/^(dataview|dataviewjs|query)$/i.test(lang)) {
        let j = i + 1;
        while (j < lines.length) {
          const c = lines[j].replace(/^(?:>\s?)+/, '').match(/^(\s*)(`{3,}|~{3,})\s*$/);
          if (c && c[2][0] === fence.marker[0] && c[2].length >= fence.marker.length) break;
          j++;
        }
        i = j;
        fence = null;
        continue;
      }
      out.push(line);
      continue;
    }

    // --- Obsidian %% comments (multi-line) ------------------------------
    if (inComment) {
      if (line.includes('%%')) inComment = false;
      continue;
    }
    if (/^\s*%%/.test(line)) {
      if (!line.slice(line.indexOf('%%') + 2).includes('%%')) inComment = true;
      continue;
    }

    // --- picture-text OCR blocks: leave as HTML comment -----------------
    if (line.includes('<!-- Start of picture text -->')) {
      out.push('<!-- Start of picture text -->');
      inPicture = true;
      continue;
    }
    if (inPicture) {
      if (line.includes('<!-- End of picture text -->')) inPicture = false;
      // Nothing inside an HTML comment is rendered, but markdown-it still
      // wraps the following line in a <p>, so escape every `<`/`>` (OCR text
      // contains things like `Task<int>`) and the `--` sequence that could
      // close the comment early.
      out.push(escapeForComment(line));
      continue;
    }

    out.push(transformLine(line, resolveLink, resolveAsset));
  }

  let text = out.join('\n');

  // callouts (block-level) — done after the line transform so links inside are resolved
  text = calloutBlocksToContainers(text);

  // collapse 3+ blank lines
  text = text.replace(/\n{4,}/g, '\n\n\n');
  return text.trim() + '\n';
}

function isInlineFence(fm) {
  return fm[3].includes(fm[2][0].repeat(3));
}

function transformLine(line, resolveLink, resolveAsset) {
  if (!line.includes('`')) {
    let out = escapeVueInterpolation(line);
    out = escapeRawHtmlTags(out);
    out = convertWikilinks(out, resolveLink, resolveAsset);
    out = convertTags(out);
    return finishHtmlLine(out);
  }
  // Protect inline code spans so `[[…]]`, `<T>` or `#tag` inside backticks
  // survive untouched. A line may mix code spans and prose, so the prose
  // parts are transformed separately from the stashed spans.
  const parts = [];
  let last = 0;
  for (const m of line.matchAll(/(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/g)) {
    if (m.index > last) parts.push({ text: line.slice(last, m.index), code: false });
    parts.push({ text: m[0], code: true });
    last = m.index + m[0].length;
  }
  if (last < line.length) parts.push({ text: line.slice(last), code: false });
  const joined = parts
    .map((p) => {
      if (p.code) return p.text;
      let out = escapeVueInterpolation(p.text);
      out = escapeRawHtmlTags(out);
      out = convertWikilinks(out, resolveLink, resolveAsset);
      out = convertTags(out);
      return out;
    })
    .join('');
  // Tag balance must be checked on the whole line: a `<mark>` before an
  // inline code span is closed after it.
  return finishHtmlLine(joined);
}

/** {{ ... }} outside code would be evaluated by Vue. Escape the braces. */
function escapeVueInterpolation(line) {
  if (!line.includes('{{')) return line;
  return line.replace(/\{\{/g, '&#123;&#123;').replace(/\}\}/g, '&#125;&#125;');
}

// Void elements need no closing tag.
const VOID_HTML = new Set(['br', 'hr', 'img', 'wbr', 'input', 'meta', 'link', 'path']);

/**
 * Raw HTML: keep allowed tags, escape everything else that looks like a tag
 * (C# generics such as <T>, <string>, <int> etc. written as plain text).
 *
 * Vue's template compiler requires balanced tags, so after escaping we check
 * the allowed tags on the line: an unbalanced <mark> / <u> / <sup> / … is
 * turned into plain text (OCR'd source material sometimes has a stray `<`).
 */
function escapeRawHtmlTags(text) {
  // HTML comments pass through untouched (they are structural markers)
  const PROTECT_OPEN = '\u0000CMT_OPEN\u0000';
  const PROTECT_CLOSE = '\u0000CMT_CLOSE\u0000';
  let out = text.replace(/<!--/g, PROTECT_OPEN).replace(/-->/g, PROTECT_CLOSE);

  out = out
    // closing tags must not contain `<` or `>`
    .replace(/<\/\s*([A-Za-z][A-Za-z0-9-]*)\s*>/g, (match, name) =>
      ALLOWED_HTML.has(name.toLowerCase()) ? match : `&lt;/${name}&gt;`
    )
    // opening tags: attributes may not contain `<`; unknown tag names are
    // escaped as text (C# generics such as <T>, <string>, <int>)
    .replace(/<([A-Za-z][A-Za-z0-9-]*)((?:\s[^<>]*)?)\/?>/g, (match, name, attrs) => {
      if (ALLOWED_HTML.has(name.toLowerCase())) return match;
      return `&lt;${name}${attrs}&gt;`;
    });

  return out.replace(/\u0000CMT_OPEN\u0000/g, '<!--').replace(/\u0000CMT_CLOSE\u0000/g, '-->');
}

/**
 * Whole-line HTML finishing pass: balance allowed tags and escape stray `<`.
 * Runs after inline code spans were merged back into the line.
 */
function finishHtmlLine(line) {
  let out = balanceTags(line);
  out = escapeStrayBrackets(out);
  return out;
}

/** Escape every `<` that is not a well-formed allowed tag, an entity or a comment. */
function escapeStrayBrackets(line) {
  return line.replace(/<(\/)?([A-Za-z][A-Za-z0-9-]*)?((?:\s[^<>]*)?)(\/?)(>)?/g, (match, closing, name, attrs, selfClose, gt, offset, whole) => {
    // `<!-- comment -->` passes through untouched
    if (match.startsWith('<!--')) return match;
    // `<` followed by a letter but not closed on this line → text (e.g. `< یا void`)
    if (!gt) return '&lt;' + match.slice(1);
    if (name && ALLOWED_HTML.has(name.toLowerCase())) return match;
    return '&lt;' + match.slice(1);
  });
}

/** Escape a line that lives inside an HTML comment. */
function escapeForComment(line) {
  return line
    .replace(/&(?!#?\w+;)/g, '&amp;')
    .replace(/<!--/g, '\u0000OPEN\u0000')
    .replace(/-->/g, '\u0000CLOSE\u0000')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/--(?![>\s])/g, '&#45;&#45;')
    .replace(/\u0000OPEN\u0000/g, '<!--')
    .replace(/\u0000CLOSE\u0000/g, '-->');
}

/** Escape allowed HTML tags on this line when they are unbalanced or mis-nested. */
function balanceTags(line) {
  const stack = [];
  const tokens = [];
  const re = /<(\/)?([A-Za-z][A-Za-z0-9-]*)((?:\s[^<>]*)?)\/?>/g;
  let m;
  let broken = false;
  while ((m = re.exec(line))) {
    const name = m[2].toLowerCase();
    if (!ALLOWED_HTML.has(name)) continue;
    const closing = !!m[1];
    tokens.push({ start: m.index, end: m.index + m[0].length, name, closing, raw: m[0] });
    if (VOID_HTML.has(name) || /\/>$/.test(m[0])) continue;
    if (!closing) {
      stack.push(name);
    } else {
      // strict nesting: the closing tag must match the innermost open tag
      if (stack[stack.length - 1] === name) stack.pop();
      else broken = true;
    }
  }
  if (!broken && stack.length === 0) return line;

  // Broken HTML: OCR'd source material can interleave tags (e.g. `<sup><em></sup>`).
  // Vue's template compiler requires properly nested tags, so escape every
  // non-void tag on this line and keep the text.
  let result = '';
  let cursor = 0;
  for (const t of tokens) {
    result += line.slice(cursor, t.start);
    if (VOID_HTML.has(t.name)) result += t.raw;
    else result += t.closing ? `&lt;/${t.name}&gt;` : `&lt;${t.name}&gt;`;
    cursor = t.end;
  }
  result += line.slice(cursor);
  return result;
}

const WIKILINK_RE = /(!?)\[\[([^\]]+?)\]\]/g;

/** File extensions treated as embeddable media (Obsidian `![[…png]]`). */
const MEDIA_RE = /\.(png|jpe?g|gif|webp|svg|ico|avif|bmp|mp4|webm|ogg|mp3|wav)$/i;

function convertWikilinks(line, resolveLink, resolveAsset) {
  return line.replace(WIKILINK_RE, (match, bang, inner) => {
    // [[target\|alias]] — the escaped pipe form used in a few notes
    let raw = inner;
    if (/\\\|/.test(raw)) raw = raw.replace(/\\\|/g, '|');
    const pipeIdx = raw.indexOf('|');
    let target = pipeIdx >= 0 ? raw.slice(0, pipeIdx) : raw;
    let alias = pipeIdx >= 0 ? raw.slice(pipeIdx + 1) : null;
    target = target.trim();
    // heading fragment
    let fragment = null;
    const hashIdx = target.indexOf('#');
    if (hashIdx >= 0) {
      fragment = target.slice(hashIdx + 1).trim();
      target = target.slice(0, hashIdx).trim();
    }
    if (target === '') {
      // [[#Heading]] — same-page anchor
      const slug = headingSlug(fragment || '');
      const text = alias || fragment || '';
      return `[${escapeLinkText(text)}](#${slug})`;
    }

    // Obsidian embed: ![[image.png]] / ![[../Attachments/diagram.png]]
    // → markdown image so VitePress renders <img> instead of a dead link.
    if (bang && MEDIA_RE.test(target)) {
      const url = resolveAsset ? resolveAsset(target) : null;
      if (url) {
        const alt = alias || target.split('/').pop() || '';
        return `![${escapeLinkText(alt.replace(MEDIA_RE, ''))}](${url})`;
      }
    }

    const url = resolveLink ? resolveLink(target, fragment) : null;
    const text = alias || (fragment ? `${target} › ${fragment}` : target);
    if (!url) {
      // unresolved: keep the human-readable text, no dead link
      return escapeLinkText(text);
    }
    const hash = fragment ? `#${headingSlug(fragment)}` : '';
    return `[${escapeLinkText(text)}](${url}${hash})`;
  });
}

function escapeLinkText(s) {
  return String(s).replace(/([\[\]])/g, '\\$1');
}

/** Obsidian/VitePress-style heading slug. */
export function headingSlug(text) {
  return String(text)
    .trim()
    .replace(/[`*_~]/g, '')
    .replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Inline tags such as #clean-architecture/domain-layer, #csharp/oop/inheritance.
 * Only matches a tag preceded by whitespace/line-start and followed by a boundary,
 * so headings (# Title) or C# preprocessor directives (#region) are not touched.
 */
function convertTags(line) {
  if (!line.includes('#')) return line;
  if (/^\s*#{1,6}\s/.test(line)) return line;
  return line.replace(
    /(^|\s)(#[a-z0-9][a-z0-9_-]*(?:\/[a-z0-9][a-z0-9_-]*)+)(?=\s|$|[.,;:!?)\]])/gi,
    (m, pre, tag) => `${pre}<span class="vp-tag">${tag}</span>`
  );
}

/**
 * Convert Obsidian callout blockquotes to VitePress custom containers.
 *
 *   > [!tip] Title
 *   > body line
 *   > ```csharp
 *   > code
 *   > ```
 *   >
 *   > more body
 *
 * becomes
 *
 *   ::: callout tip Title
 *   body line
 *   ```csharp
 *   code
 *   ```
 *
 *   more body
 *   :::
 */
export function calloutBlocksToContainers(text) {
  const lines = text.split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const m = lines[i].match(/^>\s*\[!([A-Za-z]+)\]([+-]?)\s*(.*)$/);
    if (!m) {
      out.push(lines[i]);
      i++;
      continue;
    }
    const type = CALLOUT_MAP[m[1].toLowerCase()] || 'note';
    const title = m[3].trim();
    // collect the contiguous blockquote lines belonging to this callout.
    // The block ends at the first line that is not `>`, or at a blank line
    // followed by another callout header (Obsidian renders two consecutive
    // callout blockquotes as two separate callouts).
    const body = [];
    let j = i + 1;
    while (j < lines.length) {
      const l = lines[j];
      if (/^>/.test(l)) {
        body.push(l.replace(/^>\s?/, ''));
        j++;
      } else if (l.trim() === '') {
        const next = lines[j + 1];
        if (next !== undefined && /^>/.test(next) && !/^>\s*\[![A-Za-z]+\]/.test(next)) {
          body.push('');
          j++;
        } else {
          break;
        }
      } else {
        break;
      }
    }

    // strip leading/trailing blank lines inside the container body
    while (body.length && body[body.length - 1].trim() === '') body.pop();
    while (body.length && body[0].trim() === '') body.shift();
    // make sure the opening fence starts on its own paragraph: drop trailing
    // blanks we collected, then re-add exactly one blank line if needed.
    while (out.length && out[out.length - 1].trim() === '') out.pop();
    if (out.length) out.push('');
    // a closing fence must be preceded by a blank line to end the container
    // when the body ends with a nested block (list, code fence, table, …)

    out.push(`::: callout ${type}${title ? ' ' + title : ''}`);
    if (body.length) out.push('');
    out.push(...body);
    out.push('');
    out.push(':::');
    out.push('');
    i = j;
    // The blank line after the closing fence is mandatory for markdown-it.
    // Consume any blank lines in the source so the loop does not push a
    // second one and we always keep exactly one separator.
    while (i < lines.length && lines[i].trim() === '') i++;
  }
  return out.join('\n');
}
