/**
 * Minimal frontmatter parser for the Obsidian notes.
 * Only supports the subset used in this vault: `key: value`, `tags:` lists,
 * and simple scalar values. Returns { data, body }.
 */

export function parseFrontmatter(raw) {
  // Normalise BOM + line endings FIRST. The frontmatter is usually followed
  // by a blank line; leaving the line break (or a stray `\r`) in the body
  // changes `sha256(body)` between a CRLF (Windows) and LF (Linux) checkout,
  // which makes every translation flip to "outdated" on CI. The body must be
  // byte-identical on every platform.
  const text = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  if (!text.startsWith('---')) return { data: {}, body: text };
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { data: {}, body: text };
  const data = {};
  let key = null;
  for (const line of m[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    if (/^\s*-\s+/.test(line) && key) {
      if (!Array.isArray(data[key])) data[key] = [];
      data[key].push(unquote(line.replace(/^\s*-\s+/, '').trim()));
      continue;
    }
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    key = kv[1];
    const value = kv[2].trim();
    if (value === '') {
      data[key] = [];
    } else if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value.slice(1, -1).split(',').map((s) => unquote(s.trim())).filter(Boolean);
    } else {
      data[key] = unquote(value);
    }
  }
  return { data, body: text.slice(m[0].length).replace(/^\n+/, '') };
}

function unquote(s) {
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'");
  }
  return s;
}

/** Serialise a plain object back to YAML frontmatter (block style). */
export function stringifyFrontmatter(data) {
  const lines = ['---'];
  for (const [k, v] of Object.entries(data)) {
    if (v === undefined || v === null || v === '') continue;
    if (Array.isArray(v)) {
      if (v.length === 0) continue;
      lines.push(`${k}:`);
      for (const item of v) lines.push(`  - ${yamlScalar(item)}`);
    } else if (typeof v === 'boolean' || typeof v === 'number') {
      lines.push(`${k}: ${v}`);
    } else {
      lines.push(`${k}: ${yamlScalar(v)}`);
    }
  }
  lines.push('---');
  return lines.join('\n') + '\n';
}

function yamlScalar(v) {
  const s = String(v);
  if (s === '') return '""';
  // Quote when the value could be misinterpreted by a YAML parser.
  if (/^[\s]|[\s]$|[:#]|^[-?*&!|>%@`{[\]",']|[\n]/.test(s)) {
    return JSON.stringify(s);
  }
  return s;
}
