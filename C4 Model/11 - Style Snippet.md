---
title: Style Snippet
chapter: 11
section: Appendix
tags:
  - c4-model
  - meta
created: 2026-11-15
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the **optional** snippet that adds a C4 colour palette, level-coded callouts, card-style headings and a calmer code/diagram palette.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# 11 — Style Snippet

## 1. Enable the snippet

> [!tip] Already installed
> The stylesheet lives at **`.obsidian/snippets/c4-model-notes.css`** and is scoped with `data-path^="C4 model"`, so it only affects this folder. Enable it in *Settings → Appearance → CSS snippets*.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Confirm the file **`c4-model-notes.css`** is in the list.
4. Toggle it on (a reload may be needed).

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled, otherwise code blocks, ASCII diagrams and tables will look mirrored.

## 2. The CSS — palette, headings, tables

```css
:root {
  --c4-violet: #6d4aff;           /* foundations / level 1 context     */
  --c4-violet-soft: rgba(109, 74, 255, 0.12);
  --c4-indigo: #3b5bdb;           /* containers / level 2              */
  --c4-teal: #0f8b8d;             /* components / level 3              */
  --c4-amber: #d29922;            /* code / level 4 + pitfalls         */
  --c4-orange: #d97706;           /* diagrams / examples               */
  --c4-rose: #c2416b;             /* "not a Docker container"          */
  --c4-slate: #5c6b7a;            /* appendix / meta                   */
}

.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--c4-violet);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--c4-teal);
}

.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--c4-indigo);
}

.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--c4-violet);
  font-weight: 600;
}
```

## 3. The CSS — code, callouts, navigation

```css
.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered code:not(pre code) {
  background: var(--c4-violet-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
}

.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered pre {
  border-left: 3px solid var(--c4-indigo);
  border-radius: 6px;
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="info"],
.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="abstract"] {
  --callout-color: 109, 74, 255;      /* violet */
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="question"],
.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="important"] {
  --callout-color: 59, 91, 219;       /* indigo */
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="tip"],
.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="success"] {
  --callout-color: 15, 139, 141;      /* teal   */
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="bug"] {
  --callout-color: 194, 65, 107;      /* rose   */
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="quote"] {
  --callout-color: 92, 107, 122;      /* slate  */
}
```

> [!info] The complete file
> The full snippet (tables, tag pills, print rules) is in `.obsidian/snippets/c4-model-notes.css` — the blocks above are the parts that change the look most.

## 4. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Violet `#6d4aff` | Foundations | what the model is, abstraction, level 1 context |
| 🟦 Indigo `#3b5bdb` | Containers | container, container types, container Q&A |
| 🟩 Teal `#0f8b8d` | Components · code blocks | component, component vs code, ASCII diagrams |
| 🟨 Amber `#d29922` | Code · pitfalls | level 4, "waste of time" warnings |
| 🟧 Orange `#d97706` | Diagrams · examples | context, container, component, code diagrams |
| 🟥 Rose `#c2416b` | Dangers | "not Docker", "components are not deployable" |
| ⬛ Slate `#5c6b7a` | Appendix | verbatim quotes, style documentation |

## 5. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim definition or list from the source |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!important]` | A rule you should not break |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A scenario, a sample diagram, a system you know |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A hard "no" — e.g. container ≠ Docker, component ≠ deployable |
| `> [!success]` | The benefit side of a trade-off |
| `> [!question]` | A frequently asked question and its answer |

## 6. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Container Types        # note title
chapter: 4                    # numeric position in the material
section: Containers           # grouping used by the index
tags: [c4-model, container]   # topic tags
created: 2026-11-15
---
```

> [!tip] Query example
> ```dataview
> TABLE chapter, section
> FROM "C4 model"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]] · **Prev:** [[10 - Container, Component and Code Diagrams]]

#c4-model/meta

