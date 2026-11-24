---
title: Style Snippet
tags:
  - ado-net
  - sql
  - meta
created: 2026-11-14
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the **optional** snippet that adds an ADO.NET colour palette, coloured callouts, card-style headings and a calmer code/SQL palette.
>
> This note is documentation only — it is **not** part of the chapter sequence.

# Style Snippet

## 1. Add the snippet

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Create a file named **`ado-net-notes.css`**.
4. Paste the CSS below and enable the snippet in the list.

> [!warning] Keep `persian-rtl.css` off for this folder
> These notes are written **in English**. The vault's `persian-rtl.css` snippet forces `direction: rtl` on every note, which mirrors code blocks and tables. Leave it disabled, or scope it as shown in section 2.

## 2. The CSS

```css
/* ─────────────────────────────────────────────────────────────
   ADO.NET — note styling
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours ──────────────────────────────────────────── */
:root {
  --ado-purple: #68217a;        /* .NET purple — ADO.NET / foundations */
  --ado-purple-soft: rgba(104, 33, 122, 0.12);
  --ado-blue: #1f6feb;          /* database design */
  --ado-teal: #0f8b8d;          /* SQL statements */
  --ado-amber: #d29922;         /* query processing */
  --ado-red: #c0392b;           /* security / danger */
  --ado-green: #2d9d78;         /* success */
}

/* ── Headings: a coloured spine ─────────────────────────────── */
.markdown-rendered h1 {
  border-bottom: 2px solid var(--interactive-accent);
  padding-bottom: 0.25em;
}

.markdown-rendered h2 {
  padding-left: 0.5em;
  border-left: 3px solid var(--ado-purple);
}

.markdown-rendered h3 {
  padding-left: 0.4em;
  border-left: 2px solid var(--ado-teal);
  color: var(--text-accent);
}

/* ── Tables: SQL-editor look ────────────────────────────────── */
.markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--interactive-accent);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}

/* ── Inline code ────────────────────────────────────────────── */
.markdown-rendered code:not(pre code) {
  background: var(--ado-purple-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

/* ── Code blocks: left accent bar + room to breathe ─────────── */
.markdown-rendered pre {
  border-left: 3px solid var(--interactive-accent);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* SQL, C# and "diagram" blocks get the teal bar */
.markdown-rendered pre[class*="language-sql"],
.markdown-rendered pre[class*="language-csharp"],
.markdown-rendered pre[class*="language-text"] {
  border-left-color: var(--ado-teal);
  background: var(--background-secondary-alt);
}

/* ── Callouts: colour-coding by type ────────────────────────── */
.callout {
  border-radius: 8px;
  margin-block: 1em;
}

.callout[data-callout="abstract"],
.callout[data-callout="info"] {
  --callout-color: 104, 33, 122;      /* purple */
}

.callout[data-callout="example"] {
  --callout-color: 15, 139, 141;      /* teal — SQL samples */
}

.callout[data-callout="tip"] {
  --callout-color: 45, 157, 120;      /* green */
}

.callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber */
}

.callout[data-callout="danger"] {
  --callout-color: 192, 57, 43;       /* red — destructive SQL */
}

.callout[data-callout="quote"] {
  --callout-color: 31, 111, 235;      /* blue — verbatim source */
}

/* ── Navigation line + tag pills ────────────────────────────── */
.markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

/* ── Print / export friendliness ───────────────────────────── */
@media print {
  .markdown-rendered pre,
  .markdown-rendered table { page-break-inside: avoid; }
}
```

> [!tip] Want it to apply to this folder only?
> The snippet above covers the whole vault. To scope it to `Ado.net`, prefix every selector with the workspace path, e.g. `.workspace-leaf-content[data-path^="Ado.net"] .markdown-rendered h2 { … }`.

## 3. Colours used in this folder

Each section of the index has its own colour, and the callouts follow the same scheme:

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Purple | Foundations | core theory — what ADO.NET is |
| 🟦 Blue | Database Design | normalization, mapping, types |
| 🟩 Green | SQL Statements | `CREATE`, `INSERT`, `UPDATE`, `DELETE` |
| 🟨 Amber | Query Processing | execution order, pitfalls |
| 🟥 Red | Security | injection, destructive statements |

## 4. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim definition or syntax from the source |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!example]` | A SQL statement or a `SqlCommand` sample |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | Data-loss or security risk |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Create Table      # note title
chapter: 7               # numeric position in the material
section: SQL Statements  # grouping used by the index
tags: [ado-net, sql, sql-statements, ddl]
created: 2026-11-14
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "Ado.net"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]]

#ado-net/meta
