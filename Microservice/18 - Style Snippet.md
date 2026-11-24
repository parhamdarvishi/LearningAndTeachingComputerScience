---
title: Style Snippet
chapter: 18
section: Appendix
tags:
  - microservices
  - meta
created: 2026-11-15
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the **optional** snippet that adds a Microservices colour palette, colour-coded callouts, card-style headings and a calmer code palette.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# 18 — Style Snippet

## 1. Add the snippet

> [!tip] Already done
> The stylesheet is installed at **`.obsidian/snippets/microservice-notes.css`** (source copy: `Microservice/_css/microservice-notes.css`) and scoped with `data-path^="Microservice"`, so it only affects this folder. Enable it in *Settings → Appearance → CSS snippets*.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Confirm the file **`microservice-notes.css`** is in the list.
4. Toggle it on (a reload may be needed).

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled, otherwise code blocks, ASCII diagrams and tables will look mirrored.

## 2. The CSS

The full snippet lives at `.obsidian/snippets/microservice-notes.css`. It is split below for readability.

### 2.1 Palette, headings and tables

```css
:root {
  --ms-purple: #5b21b6;          /* overview / definitions / index */
  --ms-purple-soft: rgba(91, 33, 182, 0.12);
  --ms-blue: #1f6feb;            /* catalogs & core infra          */
  --ms-indigo: #3b5bdb;          /* decomposition & migration      */
  --ms-teal: #0f8b8d;            /* integration / communication    */
  --ms-green: #2d9d78;           /* database & data patterns       */
  --ms-amber: #d29922;           /* stability / pitfalls           */
  --ms-orange: #d97706;          /* security / operational         */
  --ms-rose: #c2416b;            /* failure modes / anti-patterns  */
  --ms-slate: #5c6b7a;           /* appendix / meta                */
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--ms-purple);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ms-blue);
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ms-teal);
  opacity: 0.95;
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--ms-purple);
  font-weight: 600;
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}
```

### 2.2 Code, callouts and navigation

```css
.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered code:not(pre code) {
  background: var(--ms-purple-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered pre {
  border-left: 3px solid var(--ms-blue);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* text, ASCII diagrams, yaml, css and json get a teal bar */
.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered pre[class*="language-text"],
.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered pre[class*="language-css"],
.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered pre[class*="language-yaml"],
.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered pre[class*="language-json"] {
  border-left-color: var(--ms-teal);
  background: var(--background-secondary-alt);
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="info"] {
  --callout-color: 91, 33, 182;       /* purple */
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="important"],
.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="question"] {
  --callout-color: 31, 111, 235;      /* blue   */
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="success"] {
  --callout-color: 45, 157, 120;      /* green  */
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="tip"],
.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="quote"] {
  --callout-color: 15, 139, 141;      /* teal   */
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="warning"],
.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="caution"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="bug"] {
  --callout-color: 194, 65, 107;      /* rose   */
}
```

## 3. Colours used in this folder

Each section of the index has its own colour, and the callouts follow the same scheme:

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Purple `#5b21b6` | Foundations | definitions, catalog, index |
| 🟦 Blue `#1f6feb` | Decomposition & Migration | capability cuts, Strangler, `h2` spines |
| 🟩 Green `#2d9d78` | Resilience Patterns | Bulkhead, Circuit Breaker, Sidecar |
| 🟨 Amber `#d29922` | System Stability | Fiddling, Steady State, Fail Fast |
| 🟧 Orange `#d97706` | Building the Service | security, DevOps, performance |
| 🟥 Rose `#c2416b` | Deployment & Distributed Concerns | deployment, sharding, SOA, communication |
| ⬛ Slate `#5c6b7a` | Appendix | quotes, style documentation |

## 4. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim definition or list from the source |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!important]` | A rule you should not break (boundary, stability, contract) |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A sample, service list or configuration |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A distributed-system risk (cascading failure, unbounded growth) |
| `> [!success]` | The benefit side of a trade-off |
| `> [!question]` | An interview-style question and its answer |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Bulkhead Pattern             # note title
chapter: 6                          # numeric position in the material
section: Resilience Patterns        # grouping used by the index
tags: [microservices, resilience, patterns]
created: 2026-11-15
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "Microservice"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]] · **Prev:** [[17 - Inter-Service Communication]]

#microservices/meta
