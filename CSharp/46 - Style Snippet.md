---
title: Style Snippet
tags:
  - csharp
  - meta
created: 2026-11-14
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the **optional** snippet that adds colour-coded callouts, card-style headings and a calmer code palette.
>
> This note is documentation only — it is **not** part of the chapter sequence.

# 46 — Style Snippet

## 1. Add the snippet

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Create a file named **`csharp-notes.css`**.
4. Paste the CSS below and enable the snippet in the list.

> [!warning] Keep the RTL snippet off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled (or scope it, as shown in section 3) or the code blocks and tables will look mirrored.

## 2. The CSS

```css
/* ─────────────────────────────────────────────────────────────
   CSharp Pro — note styling
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours (used by headings and progress bars) ────── */
:root {
  --csharp-purple: #68217a;   /* official C# purple */
  --csharp-purple-soft: rgba(104, 33, 122, 0.12);
  --csharp-blue: #1f6feb;
  --csharp-green: #2d9d78;
  --csharp-amber: #d29922;
}

/* ── Headings: a coloured spine ────────────────────────────── */
.markdown-rendered h1 {
  border-bottom: 2px solid var(--interactive-accent);
  padding-bottom: 0.25em;
}

.markdown-rendered h2 {
  padding-left: 0.5em;
  border-left: 3px solid var(--csharp-purple);
}

/* ── Tables ────────────────────────────────────────────────── */
.markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--interactive-accent);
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
  background: var(--csharp-purple-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.markdown-rendered pre {
  border-left: 3px solid var(--interactive-accent);
  border-radius: 6px;
}

/* ── Callouts ──────────────────────────────────────────────── */
.callout {
  border-radius: 8px;
  margin-block: 1em;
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
| 🟪 Purple | Platform & Paradigms · Four Pillars · LINQ | core theory |
| 🟦 Blue | OOP Analysis · Data Types | modelling & parameters |
| 🟩 Green | Classes & Members · Testing | definitions & rules |
| 🟨 Amber | Static & Constructors | things easy to get wrong |
| 🟧 Orange | Class Types · Runtime & Memory | extensibility & performance |
| 🟥 Red | Collections · SOLID | pitfalls and hard rules |

## 4. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A code sample |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A runtime or data-loss risk |
| `> [!quote]` | Verbatim definition from the source |
| `> [!question]` | An interview-style question and its answer |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Access Modifiers      # note title
chapter: 14                  # numeric position in the material
section: Classes and Members # grouping used by the index
tags: [csharp, oop, access-modifiers]
created: 2026-11-14
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "CSharp"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]] · **Prev:** [[45 - Static in Memory]]

#csharp/meta
