import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

import {
  segmentDocument, reassemble, validateUnit, syntaxSignature,
} from './translate-segmenter.mjs';
import { translateMarkdown, saveTranslation, parseAnswer as parseAns } from './translator.mjs';

// Minimal OpenAI-compatible mock server
function startMock(responder) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let body = '';
      req.on('data', (c) => (body += c));
      req.on('end', () => {
        const json = JSON.parse(body);
        const content = responder(json);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ choices: [{ message: { role: 'assistant', content } }] }));
      });
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, url: `http://127.0.0.1:${server.address().port}/v1` }));
  });
}

/** A "translator" mock: prefix each prose word with FA to simulate translated text. */
function fakeTranslate(userPrompt) {
  const lines = userPrompt.split('\n').filter((l) => /^u\d+: /.test(l));
  return lines
    .map((l) => {
      const m = l.match(/^(u\d+): (.*)$/);
      const id = m[1];
      const text = m[2];
      // keep placeholders ⟦N⟧ intact, "translate" words that are letters
      const out = text.replace(/\p{L}+/gu, (w) => [`ترجمه${w}`, w][1]);
      return `${id}: ${out}`;
    })
    .join('\n');
}

const sample = `---\ntitle: Windows Applications\nchapter: 1\ntags:\n  - csharp\n  - platform\n---\n\n# 01 — Windows Applications\n\n## Creating a graphical interface\n\nA Windows desktop application replaces the console with a **window**: the user clicks, types and drags.\n\nSee [the docs](https://example.com/docs) and \`Form.Show()\` for details.\n\n\`\`\`csharp\nvar form = new Form();\nform.Show(); // modeless\n\`\`\`\n\n| Method | Behaviour |\n| ------ | --------- |\n| \`Show()\` | **Modeless** — the caller keeps running |\n| \`ShowDialog()\` | **Modal** — blocks until closed |\n\n::: callout tip Load vs constructor\n\nUse the **constructor** for fields.\n\n:::\n`;

test('segmenter protects code, URLs, inline code and markdown syntax', () => {
  const doc = segmentDocument(sample);
  const texts = doc.units.map((u) => u.text).join('\n');
  assert.ok(!texts.includes('Form.Show()'), 'inline code must be a placeholder');
  assert.ok(!texts.includes('example.com'), 'URL must be a placeholder');
  assert.ok(doc.units.some((u) => u.text.includes('Windows Applications')), 'title is a unit');
  // reassembling with identity answers reproduces the source exactly
  const answers = Object.fromEntries(doc.units.map((u) => [u.id, u.text]));
  const { markdown, missing } = reassemble(doc, answers);
  assert.deepEqual(missing, []);
  assert.ok(markdown.includes('```csharp\nvar form = new Form();\nform.Show(); // modeless\n```'));
  assert.ok(markdown.includes('[the docs](https://example.com/docs)'));
  assert.equal(syntaxSignature(markdown).fences, syntaxSignature(sample).fences);
  assert.equal(syntaxSignature(markdown).tables, syntaxSignature(sample).tables);
});

test('segmenter keeps frontmatter keys except translatable ones', () => {
  const doc = segmentDocument(sample);
  const answers = Object.fromEntries(doc.units.map((u) => [u.id, u.where === 'frontmatter' ? 'ترجمه شده' : u.text]));
  const { markdown } = reassemble(doc, answers);
  assert.ok(markdown.startsWith('---\ntitle: ترجمه شده\nchapter: 1\n'));
  assert.ok(markdown.includes('tags:\n  - csharp'));
});

test('parseAnswer tolerates bullets and code fences', () => {
  const parsed = parseAns('```text\nu1: سلام ⟦0⟧\n- u2: دنیا\n```', ['u1', 'u2']);
  assert.equal(parsed.u1, 'سلام \uE0000\uE001');
  assert.equal(parsed.u2, 'دنیا');
});

test('validateUnit rejects lost placeholders', () => {
  const unit = { id: 'u1', text: 'Use \uE0000\uE001 here' };
  assert.equal(validateUnit(unit, 'استفاده \uE0000\uE001 اینجا').ok, true);
  assert.equal(validateUnit(unit, 'استفاده اینجا').ok, false);
});

test('translateMarkdown calls the LLM and keeps structure', async () => {
  const { server, url } = await startMock((body) => {
    const user = body.messages.find((m) => m.role === 'user').content;
    return fakeTranslate(user);
  });
  try {
    const result = await translateMarkdown({
      markdown: sample,
      fromLabel: 'English',
      toLabel: 'فارسی',
      targetLang: 'fa',
      config: { apiKey: 'test', baseUrl: url, model: 'mock', temperature: 0, timeoutMs: 5000, maxRetries: 0 },
    });
    assert.deepEqual(result.failed, []);
    assert.ok(result.markdown.includes('```csharp\nvar form = new Form();'));
    assert.ok(result.markdown.includes('translationStatus: needs-review'));
    assert.equal(result.structuralProblems.length, 0);
  } finally {
    server.close();
  }
});

test('translateMarkdown writes translationKey marker and keeps untranslated frontmatter', async () => {
  const { server, url } = await startMock((body) => fakeTranslate(body.messages.find((m) => m.role === 'user').content));
  try {
    const result = await translateMarkdown({
      markdown: sample,
      fromLabel: 'English',
      toLabel: 'فارسی',
      targetLang: 'fa',
      translationKey: 'csharp/01-windows-applications',
      config: { apiKey: 'test', baseUrl: url, model: 'mock', temperature: 0, timeoutMs: 5000, maxRetries: 0 },
    });
    assert.ok(result.markdown.includes('translationKey: csharp/01-windows-applications'));
    assert.ok(result.markdown.includes('lang: fa'));
    assert.ok(result.markdown.includes('translationStatus: needs-review'));
    assert.ok(result.markdown.includes('tags:\n  - csharp'), 'non-translatable frontmatter untouched');
  } finally {
    server.close();
  }
});

test('parseAnswer: rejects answers with missing units (validation catches it)', async () => {
  const { server, url } = await startMock(() => 'u1: only one');
  try {
    const result = await translateMarkdown({
      markdown: '# Title\n\nSome text here.\n\n## Another heading\n\nMore text.\n',
      fromLabel: 'English',
      toLabel: 'فارسی',
      targetLang: 'fa',
      config: { apiKey: 'test', baseUrl: url, model: 'mock', temperature: 0, timeoutMs: 5000, maxRetries: 0 },
    });
    // The mock returns only u1 for every call, so some units stay untranslated
    // and are reported as structural problems instead of silently vanishing.
    assert.ok(result.structuralProblems.some((p) => p.startsWith('untranslated units')));
    assert.ok(result.markdown.includes('## Another heading'), 'untranslated line kept as source text');
  } finally {
    server.close();
  }
});
