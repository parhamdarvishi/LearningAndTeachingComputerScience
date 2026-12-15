/**
 * markdown-it core rule: fix HTML mis-nesting caused by markdown syntax.
 *
 * The OCR'd source material contains things like `<sup>_</sup>` — markdown-it
 * turns the underscore into an <em> and the result is `<sup><em></sup>`, which
 * Vue's template compiler rejects ("Element is missing end tag").
 *
 * This rule walks the inline children after inline parsing. When an HTML tag
 * does not close the innermost open element, every HTML tag in that inline
 * sequence is demoted to escaped text, so the page still renders.
 */

const ALLOWED = new Set([
  'br', 'mark', 'u', 'sup', 'sub', 'kbd', 'a', 'img', 'code', 'pre', 'b', 'i',
  'strong', 'em', 'span', 'div', 'details', 'summary', 'table', 'thead', 'tbody',
  'tr', 'td', 'th', 'ul', 'ol', 'li', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'blockquote', 'hr', 'center', 'small', 'svg', 'path', 'del', 'ins', 'wbr',
  's', 'strike',
]);
const VOID = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'wbr', 'area', 'base', 'col', 'embed', 'source', 'track', 'path']);

const HTML_TAG_RE = /^<(\/)?([a-zA-Z][a-zA-Z0-9-]*)([^<>]*?)(\/?)>$/;

/** @param {import('markdown-it').default} md */
export default function fixHtmlNesting(md) {
  md.core.ruler.push('fix_html_nesting', (state) => {
    for (const block of state.tokens) {
      if (block.type !== 'inline' || !block.children) continue;
      fixChildren(block.children);
      // nested inline tokens (e.g. inside list items) are separate `inline` tokens
    }
    return true;
  });
}

function fixChildren(children) {
  /** stack of { kind: 'html' | 'md', name, index } */
  const stack = [];
  let broken = false;

  for (let i = 0; i < children.length; i++) {
    const t = children[i];
    if (t.type === 'html_inline') {
      const m = HTML_TAG_RE.exec(t.content.trim());
      if (!m) continue;
      const name = m[2].toLowerCase();
      if (!ALLOWED.has(name)) continue;
      const closing = !!m[1];
      const selfClosing = /\/$/.test(m[4]) || VOID.has(name);
      if (selfClosing) continue;
      if (!closing) {
        stack.push({ kind: 'html', name, index: i });
      } else if (stack.length && stack[stack.length - 1].name === name) {
        stack.pop();
      } else {
        broken = true;
        break;
      }
    } else if (t.nesting === 1 && t.type.endsWith('_open')) {
      stack.push({ kind: 'md', name: t.tag, index: i });
    } else if (t.nesting === -1 && t.type.endsWith('_close')) {
      if (stack.length && stack[stack.length - 1].name === t.tag) stack.pop();
      else {
        broken = true;
        break;
      }
    }
  }
  if (!broken && stack.every((s) => s.kind === 'md')) return; // html tags are balanced
  if (!broken && stack.length === 0) return;
  if (!broken) return; // only md tokens left open: markdown-it handles those

  // Broken: demote every html_inline tag of this inline block to text.
  for (let i = 0; i < children.length; i++) {
    const t = children[i];
    if (t.type !== 'html_inline') continue;
    const m = HTML_TAG_RE.exec(t.content.trim());
    if (!m) continue;
    const name = m[2].toLowerCase();
    if (!ALLOWED.has(name) || VOID.has(name) || /\/$/.test(m[4])) continue;
    t.type = 'text';
    t.content = (m[1] ? `&lt;/${name}&gt;` : `&lt;${name}&gt;`);
  }
}
