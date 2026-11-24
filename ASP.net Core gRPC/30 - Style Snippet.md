---
title: Style Snippet
chapter: 30
tags:
  - grpc
  - meta
created: 2026-11-14
---

> [!abstract] Appendix — Style Snippet
> **Optional** styling for the `ASP.net Core gRPC` folder. Everything here renders fine **without** CSS — Obsidian's default theme plus callouts already looks good. Use this only if you want the extra colour.

# 30 — Style Snippet

## 1. Add the snippet

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open the snippets folder (`.obsidian/snippets`).
3. Create a file named **`grpc-notes.css`**.
4. Paste the CSS below, then **enable** it in the list.

> [!info] Scoped by folder
> The CSS is scoped with `[data-path^="ASP.net Core gRPC"]`, so it **cannot leak** into the other folders of the vault (`REST API`, `Database`, `CSharp`, …).

## 2. The CSS

```css
/* ─────────────────────────────────────────────────────────────
   ASP.NET Core gRPC — note styling
   Scoped to the "ASP.net Core gRPC" folder only.
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours (headings, spines, tables) ─────────────── */
:root {
  --grpc-indigo: #3d6bb3;        /* foundations / gRPC blue   */
  --grpc-indigo-soft: rgba(61, 107, 179, 0.12);
  --grpc-teal: #0f8b8d;          /* protobuf / wire format    */
  --grpc-green: #2d9d78;         /* data types / success      */
  --grpc-amber: #d29922;         /* warnings / gotchas        */
  --grpc-orange: #d97706;        /* quotes / source           */
  --grpc-purple: #7c5cbf;        /* streaming                 */
  --grpc-red: #c0392b;           /* danger / breaking change  */
}

/* ── Scope: only notes inside the gRPC folder ─────────────── */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--grpc-indigo);
  padding-bottom: 0.25em;
  letter-spacing: -0.01em;
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--grpc-teal);
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered h3 {
  padding-left: 0.5em;
  border-left: 3px solid var(--grpc-green);
  opacity: 0.95;
}

/* ── Tables ───────────────────────────────────────────────── */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--grpc-indigo);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}

/* ── Inline code & code blocks ────────────────────────────── */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered code:not(pre code) {
  background: var(--grpc-indigo-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre {
  border-left: 3px solid var(--grpc-teal);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* C#, Protobuf, HTTP, JSON and ASCII diagrams — green bar */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre[class*="language-csharp"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre[class*="language-protobuf"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre[class*="language-json"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre[class*="language-http"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre[class*="language-text"] {
  border-left-color: var(--grpc-green);
  background: var(--background-secondary-alt);
}

/* ── Callouts: colour-coding by type ──────────────────────── */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout {
  border-radius: 8px;
  margin-block: 1em;
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="summary"] {
  --callout-color: 61, 107, 179;       /* indigo */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="info"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="note"] {
  --callout-color: 15, 139, 141;       /* teal   */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="example"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="success"] {
  --callout-color: 45, 157, 120;       /* green  */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="tip"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="todo"] {
  --callout-color: 124, 92, 191;       /* purple */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="warning"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="question"] {
  --callout-color: 210, 153, 34;       /* amber  */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="bug"] {
  --callout-color: 192, 57, 43;        /* red    */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="quote"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="cite"] {
  --callout-color: 217, 119, 6;        /* orange */
}

/* ── Tag pills & the Prev / Index / Next line ─────────────── */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

/* ── Print / export friendliness ──────────────────────────── */
@media print {
  .workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered table {
    page-break-inside: avoid;
  }
}
```

## 3. Callout types used in this folder

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim (or translated) text from the source |
| `> [!info]` | A definition, or a “how it works” aside |
| `> [!note]` | Pointer to the next chapter |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A `.proto`, C# or command-line sample |
| `> [!todo]` | A checklist |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A security risk or a **breaking change** |

## 4. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Data Type Guid        # note title
chapter: 15                  # numeric position in the material
section: Message Flow and Data Types
tags: [grpc, aspnet-core, guid]
created: 2026-11-14
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "ASP.net Core gRPC"
> WHERE chapter AND chapter <= 29
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]]

#grpc/meta
