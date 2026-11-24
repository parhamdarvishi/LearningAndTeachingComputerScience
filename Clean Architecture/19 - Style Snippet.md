---
title: Style Snippet
chapter: 19
section: Appendix
tags:
  - clean-architecture
  - meta
created: 2026-11-14
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the **optional** snippet that adds a Clean Architecture colour palette, **layer-coloured callouts**, card-style headings and a calmer code palette.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# 19 — Style Snippet

## 1. Add the snippet

> [!tip] Already done
> The stylesheet is installed at **`.obsidian/snippets/clean-architecture-notes.css`** and scoped with `data-path^="Clean Architecture"`, so it only affects this folder. Enable it in *Settings → Appearance → CSS snippets*.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Confirm the file **`clean-architecture-notes.css`** is in the list.
4. Toggle it on (a reload may be needed).

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled, otherwise code blocks, ASCII layer diagrams and tables will look mirrored.

## 2. The CSS

The full snippet lives at `.obsidian/snippets/clean-architecture-notes.css` — see the two blocks below. It is split here for readability.

### 2.1 Palette, headings and tables

```css
:root {
  --ca-violet: #6d4aff;          /* foundations / dependency rule */
  --ca-violet-soft: rgba(109, 74, 255, 0.12);
  --ca-indigo: #3b5bdb;          /* domain layer                  */
  --ca-teal: #0f8b8d;            /* application layer             */
  --ca-amber: #d29922;           /* aggregates / rules            */
  --ca-orange: #d97706;          /* infrastructure                */
  --ca-rose: #c2416b;            /* presentation / danger         */
  --ca-slate: #5c6b7a;           /* principles / appendix         */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--ca-violet);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ca-teal);
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ca-indigo);
  opacity: 0.95;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--ca-violet);
  font-weight: 600;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}
```

### 2.2 Code, callouts and navigation

```css
.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered code:not(pre code) {
  background: var(--ca-violet-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre {
  border-left: 3px solid var(--ca-indigo);
  border-radius: 6px;
  padding: 0.85em 1em;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre[class*="language-csharp"],
.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre[class*="language-text"],
.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre[class*="language-css"],
.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre[class*="language-yaml"] {
  border-left-color: var(--ca-teal);
  background: var(--background-secondary-alt);
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout {
  border-radius: 8px;
  margin-block: 1em;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="info"] {
  --callout-color: 109, 74, 255;      /* violet */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="important"],
.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="question"] {
  --callout-color: 59, 91, 219;       /* indigo */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="success"],
.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="tip"] {
  --callout-color: 15, 139, 141;      /* teal   */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="example"] {
  --callout-color: 217, 119, 6;       /* orange */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="bug"] {
  --callout-color: 194, 65, 107;      /* rose   */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="quote"] {
  --callout-color: 92, 107, 122;      /* slate  */
}

.workspace-leaf-content[data-path^="Clean Architecture"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

@media print {
  .workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered table { page-break-inside: avoid; }
}
```

## 3. Colours used in this folder

Each section of the index has its own colour, and the callouts follow the same scheme:

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Violet `#6d4aff` | Foundations | pattern vs style, four layers, dependency rule |
| 🟦 Indigo `#3b5bdb` | Domain Layer | entities, value objects, aggregates |
| 🟩 Teal `#0f8b8d` | Application Layer · code blocks | use cases, contracts |
| 🟧 Orange `#d97706` | Infrastructure | adapters, EF Core, brokers |
| 🟥 Rose `#c2416b` | Presentation | entry points, pitfalls, data risks |
| 🟨 Amber `#d29922` | Aggregate rules | invariants, golden rules |
| ⬛ Slate `#5c6b7a` | Package Principles · Appendix | stability metrics, tooling |

## 4. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim definition or list from the source |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!important]` | A rule you should not break (the dependency rule, the golden seven) |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A code or project-structure sample |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A correctness / architecture risk (leaks, broken boundaries) |
| `> [!success]` | The advantages of the architecture |
| `> [!question]` | An interview-style question and its answer |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: The Dependency Rule      # note title
chapter: 4                      # numeric position in the material
section: Foundations            # grouping used by the index
tags: [clean-architecture, dependency-rule]
created: 2026-11-14
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "Clean Architecture"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]] · **Prev:** [[18 - Tooling and NDepend]]

#clean-architecture/meta

