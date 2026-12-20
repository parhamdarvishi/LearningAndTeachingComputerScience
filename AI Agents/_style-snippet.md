---
title: Style Snippet
tags:
  - ai-agents
  - meta
created: 2026-12-20
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian’s default theme, callouts and tables**. This page documents the **optional** snippet that adds an AI Agents colour palette, coloured callouts, card-style headings and a calmer code palette.
>
> This note is documentation only — it is **not** part of the chapter sequence.

# Style Snippet

## 1. Add the snippet

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Create a file named **`ai-agents-notes.css`**.
4. Paste the CSS below and enable the snippet in the list.

> [!warning] Keep `persian-rtl.css` off for the English notes
> The English notes are written **in English**. The vault’s `persian-rtl.css` snippet forces `direction: rtl` on every note, which mirrors code blocks and tables. Leave it disabled for English, or scope it as shown in section 2. The `-fa` notes already carry `dir: rtl` in their frontmatter.

## 2. The CSS

```css
/* ─────────────────────────────────────────────────────────────
   AI Agents — note styling
   Scoped to the "AI Agents" folder only.
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours ──────────────────────────────────────────── */
:root {
  --agents-violet: #6c4ab6;     /* foundations */
  --agents-violet-soft: rgba(108, 74, 182, 0.12);
  --agents-blue: #1f6feb;       /* architecture */
  --agents-teal: #0f8b8d;       /* frameworks */
  --agents-amber: #d29922;      /* warnings */
  --agents-red: #c0392b;        /* dangers */
  --agents-green: #2d9d78;      /* success */
  --agents-slate: #4c566a;      /* appendix / meta */
}

/* ── Scope: only notes inside the AI Agents folder ─────────── */
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--agents-violet);
  padding-bottom: 0.25em;
  letter-spacing: -0.01em;
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--agents-blue);
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--agents-teal);
  opacity: 0.95;
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered h4 {
  padding-left: 0.5em;
  border-left: 3px solid var(--agents-slate);
  opacity: 0.92;
}

/* ── Tables ───────────────────────────────────────────────── */
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--agents-violet);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}

/* ── Inline code & code blocks ────────────────────────────── */
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered code:not(pre code) {
  background: var(--agents-violet-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre {
  border-left: 3px solid var(--agents-violet);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* Python, C#, YAML and ASCII-diagram blocks — teal bar */
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre[class*="language-python"],
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre[class*="language-csharp"],
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre[class*="language-yaml"],
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre[class*="language-text"] {
  border-left-color: var(--agents-teal);
  background: var(--background-secondary-alt);
}

/* ── Callouts: colour-coding by type ──────────────────────── */
.workspace-leaf-content[data-path^="AI Agents"] .callout {
  border-radius: 8px;
  margin-block: 1em;
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="summary"] {
  --callout-color: 108, 74, 182;        /* violet */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="info"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="note"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="important"] {
  --callout-color: 31, 111, 235;        /* blue   */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="example"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="success"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="check"] {
  --callout-color: 15, 139, 141;        /* teal   */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="tip"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="todo"] {
  --callout-color: 45, 157, 120;        /* green  */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="warning"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="question"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="attention"] {
  --callout-color: 210, 153, 34;        /* amber  */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="bug"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="failure"] {
  --callout-color: 192, 57, 43;         /* red    */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="quote"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="cite"] {
  --callout-color: 31, 111, 235;        /* blue   */
}

/* ── Tag pills & the Prev / Index / Next line ─────────────── */
.workspace-leaf-content[data-path^="AI Agents"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

/* ── Print / export friendliness ──────────────────────────── */
@media print {
  .workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered table {
    page-break-inside: avoid;
  }
}
```

> [!tip] Want it to apply to this folder only?
> The snippet above covers the whole vault. To scope it to `AI Agents`, prefix every selector with the workspace path, e.g. `.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered h2 { … }`.

## 3. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Violet | Foundations | core theory — what an AI Agent is |
| 🟦 Blue | Architecture | the seven-layer model |
| 🟩 Teal | Frameworks | AutoGen, LangGraph, LlamaIndex, AutoGPT |
| 🟨 Amber | Warnings | pitfalls, trade-offs |
| 🟥 Red | Dangers | when *not* to reach for AI |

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
| `> [!danger]` | A real risk |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Taxonomy of AI Agents     # note title
chapter: 4                       # numeric position in the material
section: Foundations             # grouping used by the index
tags: [ai-agents, agents, foundations]
created: 2026-12-20
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "AI Agents"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]]

#ai-agents/meta