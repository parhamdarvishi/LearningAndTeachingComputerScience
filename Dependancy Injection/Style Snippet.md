---
title: Style Snippet
tags:
  - dependency-injection
  - meta
created: 2026-11-15
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the **optional** snippet that adds a Dependency Injection colour palette, **lifetime-coloured callouts**, card-style headings and colored code bars.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# Style Snippet

## 1. Add the snippet

> [!tip] Already done
> The stylesheet is installed at **`.obsidian/snippets/dependency-injection-notes.css`** and scoped with `data-path^="Dependancy Injection"`, so it only affects this folder. Enable it in *Settings → Appearance → CSS snippets*.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Confirm the file **`dependency-injection-notes.css`** is in the list.
4. Toggle it on (a reload may be needed).

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled, otherwise code blocks, ASCII diagrams and tables will look mirrored.

## 2. The CSS

The full snippet lives at `.obsidian/snippets/dependency-injection-notes.css` — see the two blocks below. It is split here for readability.

### 2.1 Palette, headings and tables

```css
:root {
  --di-violet: #6d4aff;          /* foundations / IoC          */
  --di-violet-soft: rgba(109, 74, 255, 0.12);
  --di-indigo: #3b5bdb;          /* injection types            */
  --di-teal: #0f8b8d;            /* containers / aspnet core   */
  --di-amber: #d29922;           /* lifetimes / rules          */
  --di-orange: #d97706;          /* design choices             */
  --di-rose: #c2416b;            /* danger / captive dependency*/
  --di-slate: #5c6b7a;           /* appendix / meta            */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--di-violet);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--di-teal);
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--di-indigo);
  opacity: 0.95;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--di-violet);
  font-weight: 600;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}
```

### 2.2 Code, callouts and navigation

```css
.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered code:not(pre code) {
  background: var(--di-violet-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre {
  border-left: 3px solid var(--di-indigo);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* C#, text diagrams, YAML frontmatter and HTTP samples get a teal bar */
.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre[class*="language-csharp"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre[class*="language-text"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre[class*="language-yaml"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre[class*="language-http"] {
  border-left-color: var(--di-teal);
  background: var(--background-secondary-alt);
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout {
  border-radius: 8px;
  margin-block: 1em;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="info"] {
  --callout-color: 109, 74, 255;      /* violet */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="important"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="question"] {
  --callout-color: 59, 91, 219;       /* indigo */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="success"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="tip"] {
  --callout-color: 15, 139, 141;      /* teal   */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="example"] {
  --callout-color: 217, 119, 6;       /* orange */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="bug"] {
  --callout-color: 194, 65, 107;      /* rose   */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="quote"] {
  --callout-color: 92, 107, 122;      /* slate  */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

@media print {
  .workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered table { page-break-inside: avoid; }
}
```

## 3. Colours used in this folder

Each section of the index has its own colour, and the callouts follow the same scheme:

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Violet `#6d4aff` | Foundations | principle vs pattern, IoC, DIP |
| 🟦 Indigo `#3b5bdb` | Coupling & Injection Types | tight coupling, constructor / property / method |
| 🟩 Teal `#0f8b8d` | DI in ASP.NET Core · code blocks | container, interfaces, lifetimes, keyed services |
| 🟧 Orange `#d97706` | Design Choices | singleton vs static, multi-tenancy, framework services |
| 🟨 Amber `#d29922` | Runtime Resolution | startup resolution, rules easy to get wrong |
| 🟥 Rose `#c2416b` | Danger | captive dependencies, tenant leaks |
| ⬛ Slate `#5c6b7a` | Appendix | style snippet, meta |

## 4. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim definition or table from the source |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!important]` | A rule you should not break (never inject scoped into singleton, …) |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A code sample |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A correctness / security risk (captive dependency, tenant leak) |
| `> [!success]` | The recommended option and why |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Service Lifecycle        # note title
chapter: 8                      # numeric position in the material
section: DI in ASP.NET Core     # grouping used by the index
tags: [dependency-injection, lifetime, scoped, singleton]
created: 2026-11-15
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "Dependancy Injection"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]] · **Prev:** [[13 - Resolve a Service at Startup]]

#dependency-injection/meta
