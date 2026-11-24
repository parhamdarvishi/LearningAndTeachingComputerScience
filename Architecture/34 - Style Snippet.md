---
title: Style Snippet
chapter: 34
section: Appendix
tags:
  - architecture
  - meta
created: 2026-11-15
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the **optional** snippet that adds an Architecture colour palette, colour-coded callouts, card-style headings and a calmer code palette.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# 34 — Style Snippet

## 1. Add the snippet

> [!tip] Already done
> The stylesheet is installed at **`.obsidian/snippets/architecture-notes.css`** and scoped with `data-path^="Architecture"`, so it only affects this folder. Enable it in *Settings → Appearance → CSS snippets*.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Confirm the file **`architecture-notes.css`** is in the list.
4. Toggle it on (a reload may be needed).

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled, otherwise code blocks, ASCII diagrams and tables will look mirrored.

## 2. The CSS

The full snippet lives at `.obsidian/snippets/architecture-notes.css` — see the two blocks below. It is split here for readability.

### 2.1 Palette, headings and tables

```css
:root {
  --arc-violet: #6d4aff;          /* foundations / architecture thinking */
  --arc-violet-soft: rgba(109, 74, 255, 0.12);
  --arc-indigo: #3b5bdb;          /* modularity / characteristics        */
  --arc-teal: #0f8b8d;            /* styles / code & diagrams            */
  --arc-amber: #d29922;           /* decisions / rules / pitfalls        */
  --arc-orange: #d97706;          /* history / evolution                 */
  --arc-rose: #c2416b;            /* distributed pitfalls / anti-patterns*/
  --arc-slate: #5c6b7a;           /* laws / appendix                     */
}

.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--arc-violet);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--arc-teal);
}

.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--arc-indigo);
  opacity: 0.95;
}

.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--arc-violet);
  font-weight: 600;
}

.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}
```

### 2.2 Code, callouts and navigation

```css
.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered code:not(pre code) {
  background: var(--arc-violet-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered pre {
  border-left: 3px solid var(--arc-indigo);
  border-radius: 6px;
  padding: 0.85em 1em;
}

.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered pre[class*="language-text"],
.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered pre[class*="language-css"] {
  border-left-color: var(--arc-teal);
  background: var(--background-secondary-alt);
}

.workspace-leaf-content[data-path^="Architecture"] .callout {
  border-radius: 8px;
  margin-block: 1em;
}

.workspace-leaf-content[data-path^="Architecture"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="Architecture"] .callout[data-callout="info"] {
  --callout-color: 109, 74, 255;      /* violet */
}

.workspace-leaf-content[data-path^="Architecture"] .callout[data-callout="important"],
.workspace-leaf-content[data-path^="Architecture"] .callout[data-callout="question"] {
  --callout-color: 59, 91, 219;       /* indigo */
}

.workspace-leaf-content[data-path^="Architecture"] .callout[data-callout="success"],
.workspace-leaf-content[data-path^="Architecture"] .callout[data-callout="tip"] {
  --callout-color: 15, 139, 141;      /* teal   */
}

.workspace-leaf-content[data-path^="Architecture"] .callout[data-callout="example"] {
  --callout-color: 217, 119, 6;       /* orange */
}

.workspace-leaf-content[data-path^="Architecture"] .callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="Architecture"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="Architecture"] .callout[data-callout="bug"] {
  --callout-color: 194, 65, 107;      /* rose   */
}

.workspace-leaf-content[data-path^="Architecture"] .callout[data-callout="quote"] {
  --callout-color: 92, 107, 122;      /* slate  */
}

.workspace-leaf-content[data-path^="Architecture"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="Architecture"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

@media print {
  .workspace-leaf-content[data-path^="Architecture"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="Architecture"] .markdown-rendered table { page-break-inside: avoid; }
}
```

## 3. Colours used in this folder

Each section of the index has its own colour, and the callouts follow the same scheme:

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Violet `#6d4aff` | Foundations | definition, decisions, architectural thinking |
| 🟦 Indigo `#3b5bdb` | Characteristics and Styles | `-ilities`, catalogs, criteria |
| 🟩 Teal `#0f8b8d` | Core Architectural Styles · code blocks | layered, pipeline, microkernel, service-based, EDA |
| 🟨 Amber `#d29922` | The Architect Role · principles | expectations, laws, pitfalls |
| 🟧 Orange `#d97706` | History and Evolution | timeline, MVC, Clean, CQRS |
| 🟥 Rose `#c2416b` | Microservices · fallacies | data isolation, sagas, circuit breakers |
| ⬛ Slate `#5c6b7a` | Appendix | quotes, style documentation |

## 4. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim definition or list from the source |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!important]` | A rule you should not break (decision, criterion, law) |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A sample, a filled-in decision record, or a system you know |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A distributed-system risk (failure, data loss, fallacies) |
| `> [!success]` | The benefit side of a trade-off |
| `> [!question]` | An interview-style question and its answer |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Architecture Decisions     # note title
chapter: 2                        # numeric position in the material
section: Foundations              # grouping used by the index
tags: [architecture, architecture-decision]
created: 2026-11-15
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "Architecture"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]] · **Prev:** [[33 - Resilience, Service Discovery and Scaling]]

#architecture/meta
