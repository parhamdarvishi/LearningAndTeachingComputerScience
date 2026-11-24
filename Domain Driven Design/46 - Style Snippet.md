---
title: Style Snippet
tags:
  - ddd
  - meta
created: 2026-11-14
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the **optional** snippet that adds colour-coded callouts, card-style headings and a calmer code palette for the DDD notes.
>
> This note is documentation only — it is **not** part of the chapter sequence.

# 46 — Style Snippet

## 1. Add the snippet

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Create a file named **`ddd-notes.css`**.
4. Paste the CSS below and enable the snippet in the list.

> [!warning] Keep the RTL snippet off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled (or scope it, as shown in section 3) or the code blocks, diagrams and tables will look mirrored.

## 2. The CSS

```css
/* ─────────────────────────────────────────────────────────────
   Domain-Driven Design — note styling
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours (headings, spines, progress bars) ────────── */
:root {
  --ddd-indigo: #4c3fd6;         /* strategic design / core */
  --ddd-indigo-soft: rgba(76, 63, 214, 0.12);
  --ddd-teal: #178a7c;           /* boundaries / contexts    */
  --ddd-amber: #d29922;          /* rules and pitfalls       */
  --ddd-rose: #c2416b;           /* events / warnings        */
}

/* ── Headings: a coloured spine ─────────────────────────────── */
.markdown-rendered h1 {
  border-bottom: 2px solid var(--ddd-indigo);
  padding-bottom: 0.25em;
  letter-spacing: -0.01em;
}

.markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ddd-teal);
}

.markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ddd-indigo);
  opacity: 0.95;
}

/* ── Tables ────────────────────────────────────────────────── */
.markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--ddd-indigo);
  font-weight: 600;
}

.markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}

/* ── Inline code & code blocks ─────────────────────────────── */
.markdown-rendered code:not(pre code) {
  background: var(--ddd-indigo-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.markdown-rendered pre {
  border-left: 3px solid var(--ddd-indigo);
  border-radius: 6px;
}

/* ── Callouts ──────────────────────────────────────────────── */
.callout {
  border-radius: 8px;
  margin-block: 1em;
}

.callout[data-callout="important"] {
  border-left: 3px solid var(--ddd-indigo);
}

.callout[data-callout="warning"],
.callout[data-callout="danger"] {
  border-left: 3px solid var(--ddd-rose);
}

.callout[data-callout="quote"] {
  border-left: 3px solid var(--ddd-teal);
}

/* ── Tag pills & navigation line ───────────────────────────── */
a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

/* ── Print / export friendliness ───────────────────────────── */
@media print {
  .markdown-rendered pre,
  .markdown-rendered table { page-break-inside: avoid; }
}
```

## 3. Colours used in this folder

Each section of the index has its own colour, and the callouts follow the same scheme:

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Purple | Foundations · Tactical Design | core theory and definitions |
| 🟦 Blue | The Domain · Aggregates | modelling structure |
| 🟩 Green | Model and Language · Events and Services | vocabulary and communication |
| 🟨 Amber | Bounded Context | boundaries and decisions |
| 🟧 Orange | Context Mapping | integration patterns |
| 🟥 Red | Implementing Business Logic | procedural pitfalls |

## 4. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!important]` | A rule you should not break |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A code or modelling sample |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A correctness risk (consistency, data loss, coupling) |
| `> [!quote]` | Verbatim definition from the source |
| `> [!question]` | An interview-style question and its answer |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Bounded Context (Definition)   # note title
chapter: 17                           # numeric position in the material
section: Bounded Context              # grouping used by the index
tags: [ddd, bounded-context]
created: 2026-11-14
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "Domain Driven Design"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]] · **Prev:** [[45 - DDD Cycle]]

#ddd/meta
