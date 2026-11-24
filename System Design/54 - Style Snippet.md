---
title: Style Snippet
chapter: 54
section: Appendix
tags:
  - system-design
  - meta
created: 2026-11-15
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the **optional** snippet that adds a System Design colour palette, colour-coded callouts, card-style headings and a calmer code/diagram palette.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# 54 — Style Snippet

## 1. Enable the snippet

> [!tip] Already installed
> The stylesheet lives at **`.obsidian/snippets/system-design-notes.css`** and is scoped with `data-path^="System Design"`, so it only affects this folder. Enable it in *Settings → Appearance → CSS snippets*.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Confirm the file **`system-design-notes.css`** is in the list.
4. Toggle it on (a reload may be needed).

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled, otherwise code blocks, ASCII diagrams and tables will look mirrored.

## 2. The CSS — palette, headings, tables

```css
:root {
  --sd-indigo: #4c6ef5;          /* foundations / syllabus            */
  --sd-indigo-soft: rgba(76, 110, 245, 0.12);
  --sd-blue: #1c7ed6;            /* protocols & HTTP                  */
  --sd-teal: #0f8b8d;            /* building blocks / code & diagrams */
  --sd-violet: #7048e8;          /* API & integration                 */
  --sd-cyan: #0b7285;            /* scale                             */
  --sd-green: #2f9e44;           /* requirements                      */
  --sd-amber: #d29922;           /* reliability / stability           */
  --sd-orange: #d97706;          /* data                              */
  --sd-rose: #c2255c;            /* security / failure                */
  --sd-slate: #5c6b7a;           /* architecture / appendix           */
}

.workspace-leaf-content[data-path^="System Design"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--sd-indigo);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="System Design"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--sd-teal);
}

.workspace-leaf-content[data-path^="System Design"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--sd-blue);
}

.workspace-leaf-content[data-path^="System Design"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--sd-indigo);
  font-weight: 600;
}
```

## 3. The CSS — code, callouts, navigation

```css
.workspace-leaf-content[data-path^="System Design"] .markdown-rendered code:not(pre code) {
  background: var(--sd-indigo-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
}

.workspace-leaf-content[data-path^="System Design"] .markdown-rendered pre {
  border-left: 3px solid var(--sd-violet);
  border-radius: 6px;
}

.workspace-leaf-content[data-path^="System Design"] .callout[data-callout="info"],
.workspace-leaf-content[data-path^="System Design"] .callout[data-callout="abstract"] {
  --callout-color: 76, 110, 245;      /* indigo */
}

.workspace-leaf-content[data-path^="System Design"] .callout[data-callout="question"],
.workspace-leaf-content[data-path^="System Design"] .callout[data-callout="important"] {
  --callout-color: 112, 72, 232;      /* violet */
}

.workspace-leaf-content[data-path^="System Design"] .callout[data-callout="tip"],
.workspace-leaf-content[data-path^="System Design"] .callout[data-callout="success"] {
  --callout-color: 15, 139, 141;      /* teal   */
}

.workspace-leaf-content[data-path^="System Design"] .callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="System Design"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="System Design"] .callout[data-callout="bug"] {
  --callout-color: 194, 37, 92;       /* rose   */
}

.workspace-leaf-content[data-path^="System Design"] .callout[data-callout="quote"] {
  --callout-color: 92, 107, 122;      /* slate  */
}
```

> [!info] The complete file
> The full snippet (tables, task lists, tag pills, print rules) is in `.obsidian/snippets/system-design-notes.css` — the blocks above are the parts that change the look most.

## 4. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Indigo `#4c6ef5` | Foundations · API & Integration | principles, styles, tiers, API styles, gateways |
| 🟦 Blue `#1c7ed6` | Protocols and HTTP | HTTP, headers, status codes, REST |
| 🟩 Teal `#0f8b8d` | Building Blocks · code blocks | databases, caching, load balancing, queues |
| 🟨 Amber `#d29922` | Scale · Reliability | CAP, scaling, RTO/RPO, pitfalls |
| 🟧 Orange `#d97706` | Requirements · Data | BRD, HLD/LLD, data types, pipelines |
| 🟥 Rose `#c2255c` | Stability · Security | cracks, failures, auth risks |
| ⬛ Slate `#5c6b7a` | Architecture · Appendix | characteristics, style documentation |

## 5. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim definition or list from the source |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!important]` | A rule you should not break |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A scenario, a sample configuration, a system you know |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A production risk: data loss, outage, security |
| `> [!success]` | The benefit side of a trade-off |
| `> [!question]` | An interview-style question and its answer |

## 6. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Caching - Redis, Memcached, When and Why   # note title
chapter: 10                                       # numeric position in the material
section: Building Blocks                          # grouping used by the index
tags: [system-design, caching, redis]             # topic tags
created: 2026-11-15
---
```

> [!tip] Query example
> ```dataview
> TABLE chapter, section
> FROM "System Design"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]] · **Prev:** [[53 - Redis and the Single-Thread Question]]

#system-design/meta
