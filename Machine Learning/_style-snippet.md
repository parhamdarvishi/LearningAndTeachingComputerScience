---
title: Style Snippet
tags:
  - machine-learning
  - ml
  - meta
created: 2026-12-20
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian’s default theme, callouts and tables**. This page documents the **optional** snippet that adds a Machine Learning colour palette, coloured callouts, card-style headings and a calmer code palette.
>
> This note is documentation only — it is **not** part of the chapter sequence.

# Style Snippet

## 1. Add the snippet

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Create a file named **`machine-learning-notes.css`**.
4. Paste the CSS below and enable the snippet in the list.

> [!warning] Keep `persian-rtl.css` off for the English notes
> The English notes are written **in English**. The vault’s `persian-rtl.css` snippet forces `direction: rtl` on every note, which mirrors code blocks and tables. Leave it disabled for English, or scope it as shown in section 2. The `-fa` notes already carry `dir: rtl` in their frontmatter.

## 2. The CSS

```css
/* ─────────────────────────────────────────────────────────────
   Machine Learning — note styling
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours ──────────────────────────────────────────── */
:root {
  --ml-violet: #6c4ab6;         /* foundations */
  --ml-violet-soft: rgba(108, 74, 182, 0.12);
  --ml-blue: #1f6feb;           /* data / use-cases */
  --ml-teal: #0f8b8d;           /* performance */
  --ml-amber: #d29922;          /* pitfalls */
  --ml-red: #c0392b;            /* danger */
  --ml-green: #2d9d78;          /* success */
}

/* ── Headings: a coloured spine ─────────────────────────────── */
.markdown-rendered h1 {
  border-bottom: 2px solid var(--interactive-accent);
  padding-bottom: 0.25em;
}

.markdown-rendered h2 {
  padding-left: 0.5em;
  border-left: 3px solid var(--ml-violet);
}

.markdown-rendered h3 {
  padding-left: 0.4em;
  border-left: 2px solid var(--ml-teal);
  color: var(--text-accent);
}

/* ── Tables: results-table look ─────────────────────────────── */
.markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--interactive-accent);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}

/* ── Inline code ────────────────────────────────────────────── */
.markdown-rendered code:not(pre code) {
  background: var(--ml-violet-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

/* ── Code blocks: left accent bar + room to breathe ─────────── */
.markdown-rendered pre {
  border-left: 3px solid var(--interactive-accent);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* “text” (diagram) blocks get the teal bar */
.markdown-rendered pre[class*="language-text"],
.markdown-rendered pre[class*="language-python"] {
  border-left-color: var(--ml-teal);
  background: var(--background-secondary-alt);
}

/* ── Callouts: colour-coding by type ────────────────────────── */
.callout {
  border-radius: 8px;
  margin-block: 1em;
}

.callout[data-callout="abstract"],
.callout[data-callout="info"] {
  --callout-color: 108, 74, 182;      /* violet */
}

.callout[data-callout="example"] {
  --callout-color: 15, 139, 141;      /* teal — worked examples */
}

.callout[data-callout="tip"] {
  --callout-color: 45, 157, 120;      /* green */
}

.callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber */
}

.callout[data-callout="danger"] {
  --callout-color: 192, 57, 43;       /* red — when not to use ML */
}

.callout[data-callout="quote"] {
  --callout-color: 31, 111, 235;      /* blue — verbatim source */
}

/* ── Navigation line + tag pills ────────────────────────────── */
.markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

/* ── Print / export friendliness ───────────────────────────── */
@media print {
  .markdown-rendered pre,
  .markdown-rendered table { page-break-inside: avoid; }
}
```

> [!tip] Want it to apply to this folder only?
> The snippet above covers the whole vault. To scope it to `Machine Learning`, prefix every selector with the workspace path, e.g. `.workspace-leaf-content[data-path^="Machine Learning"] .markdown-rendered h2 { … }`.

## 3. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Violet | Foundations | core theory — what an ML system is |
| 🟦 Blue | Use cases | when to use ML, verbatim source |
| 🟩 Teal | Performance | latency, throughput, worked examples |
| 🟨 Amber | Pitfalls | warnings, things easy to get wrong |
| 🟥 Red | Danger | when *not* to use ML, data poisoning |

## 4. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim definition or framing from the source |
| `> [!important]` | The one line to remember |
| `> [!info]` | Definition, or a “how it works” aside |
| `> [!example]` | A worked example |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | When not to use ML, or a real risk |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Computational Priorities   # note title
chapter: 3                         # numeric position in the material
section: Foundations               # grouping used by the index
tags: [machine-learning, ml, foundations]
created: 2026-12-20
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "Machine Learning"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]]

#machine-learning/meta