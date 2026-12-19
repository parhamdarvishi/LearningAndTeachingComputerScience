import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

import { parseFrontmatter, stringifyFrontmatter } from './frontmatter.mjs';
import { splitFrontmatter } from './content.mjs';

const sha = (s) => crypto.createHash('sha256').update(s, 'utf8').digest('hex');

// Frontmatter, a blank line, then the body — the shape every Obsidian note has.
const lfNote = '---\ntitle: Hostname\nchapter: 1\ntags:\n  - linux\n---\n\n> [!abstract] Intro\n\nBody text.\n';

test('parseFrontmatter: CRLF and LF notes yield the same body hash', () => {
  const crlfNote = lfNote.replace(/\n/g, '\r\n');
  const { body: lfBody } = parseFrontmatter(lfNote);
  const { body: crlfBody } = parseFrontmatter(crlfNote);
  assert.equal(lfBody, crlfBody, 'body must be identical on Windows (CRLF) and Linux (LF)');
  assert.equal(sha(lfBody), sha(crlfBody), 'content hash must match across line endings');
});

test('parseFrontmatter: body starts at the content, not at the blank line after ---', () => {
  const { body } = parseFrontmatter(lfNote);
  assert.equal(body, '> [!abstract] Intro\n\nBody text.\n');
  assert.ok(!body.startsWith('\n'), 'no leading newline');
  assert.ok(!body.startsWith('\r'), 'no leading carriage return');
});

test('parseFrontmatter: no frontmatter keeps the whole text', () => {
  const raw = 'Just a note.\n';
  const { data, body } = parseFrontmatter(raw);
  assert.deepEqual(data, {});
  assert.equal(body, raw);
});

test('splitFrontmatter: same normalisation as parseFrontmatter', () => {
  const crlfNote = lfNote.replace(/\n/g, '\r\n');
  assert.equal(splitFrontmatter(lfNote).body, splitFrontmatter(crlfNote).body);
  assert.equal(splitFrontmatter(lfNote).body, parseFrontmatter(lfNote).body);
});

test('stringifyFrontmatter: round-trips through parseFrontmatter', () => {
  const fm = { title: 'Hostname', outline: [2, 3], lang: 'en' };
  const raw = stringifyFrontmatter(fm) + '\n# Heading\n';
  const { data, body } = parseFrontmatter(raw);
  assert.equal(data.title, 'Hostname');
  // list items come back as strings — the parser is the minimal Obsidian subset
  assert.deepEqual(data.outline, ['2', '3']);
  assert.equal(data.lang, 'en');
  assert.equal(body, '# Heading\n');
});
