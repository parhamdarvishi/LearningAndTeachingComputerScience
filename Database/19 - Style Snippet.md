---
title: Style Snippet
chapter: 19
section: Appendix
tags:
  - database
  - meta
created: 2026-11-14
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the **optional** snippet that adds a Database colour palette, coloured callouts, card-style headings and a calmer SQL palette.
>
> This note is **documentation only** — it is not part of the chapter sequence.

# 19 — Style Snippet

## 1. Add the snippet

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. The file is already there: **`database-notes.css`**.
4. Enable it in the list (a reload may be needed).

> [!warning] Keep `persian-rtl.css` off for this folder
> These notes are written **in English**. The vault's `persian-rtl.css` snippet forces `direction: rtl` on every note, which mirrors code blocks and SQL. Leave it disabled, or scope it as shown below.

## 2. The CSS

The snippet is already installed at `.obsidian/snippets/database-notes.css`. It is split below into three blocks for readability.

### 2.1 Palette and headings

```css
:root {
  --db-slate: #4c566a;           /* index / appendix          */
  --db-purple: #68217a;          /* architecture              */
  --db-blue: #1f6feb;            /* storage engine            */
  --db-teal: #0f8b8d;            /* memory & disk             */
  --db-green: #2d9d78;           /* durability & layout       */
  --db-olive: #7a8b1f;           /* data files & pages        */
  --db-orange: #d97706;          /* database models           */
  --db-amber: #d29922;           /* schema & indexing         */
  --db-red: #c0392b;             /* SQL Server specifics      */
  --db-purple-soft: rgba(104, 33, 122, 0.12);
}

/* Scope: only notes inside the Database folder */
.workspace-leaf-content[data-path^="Database"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--db-purple);
  padding-bottom: 0.25em;
    letter-spacing: -0.01em;
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--db-blue);
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered h3 {
  padding-left: 0.55em;

### 2.2 Tables, code and callouts

```css
.workspace-leaf-content[data-path^="Database"] .markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--db-purple);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered code:not(pre code) {
  background: var(--db-purple-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered pre {
  border-left: 3px solid var(--db-blue);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* SQL, T-SQL and ASCII-diagram blocks get a teal bar */
.workspace-leaf-content[data-path^="Database"] .markdown-rendered pre[class*="language-sql"],
.workspace-leaf-content[data-path^="Database"] .markdown-rendered pre[class*="language-tsql"],
.workspace-leaf-content[data-path^="Database"] .markdown-rendered pre[class*="language-text"] {
  border-left-color: var(--db-teal);
  background: var(--background-secondary-alt);
}

.workspace-leaf-content[data-path^="Database"] .callout {
  border-radius: 8px;
  margin-block: 1em;
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="Database"] .callout[data-callout="info"] {
  --callout-color: 104, 33, 122;      /* purple */
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="example"],
.workspace-leaf-content[data-path^="Database"] .callout[data-callout="success"] {
  --callout-color: 45, 157, 120;      /* green  */
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="tip"] {
  --callout-color: 31, 111, 235;      /* blue   */
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="question"],
.workspace-leaf-content[data-path^="Database"] .callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="danger"] {
  --callout-color: 192, 57, 43;       /* red    */
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="quote"] {
  --callout-color: 217, 119, 6;       /* orange */
}
```

  border-left: 3px solid var(--db-teal);
  opacity: 0.95;
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered h4 {
  padding-left: 0.45em;
  border-left: 2px solid var(--db-green);
  opacity: 0.95;
}
```



### 2.3 Tag pills, navigation and print

```css
.workspace-leaf-content[data-path^="Database"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

@media print {
  .workspace-leaf-content[data-path^="Database"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="Database"] .markdown-rendered table { page-break-inside: avoid; }
}
```

> [!tip] Want it to apply everywhere?
> The snippet is scoped to `Database` through `.workspace-leaf-content[data-path^="Database"]`, so it does not leak into the other folders. Drop that prefix if you want it vault-wide.

## 3. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Purple | Architecture of a DBMS | query processor, optimizer, execution plan |
| 🟦 Blue | Storage engine | transactions, locks, access methods, buffer, recovery |
| 🟩 Teal / green | Memory & durability | in-memory, NVM, WAL, checkpoints |
| 🟧 Orange | Data layout & models | row/column stores, families of databases |
| 🟨 Amber | Schema & indexing | schemas, index cost model |
| 🟥 Red | SQL Server essentials | system DBs, constraints, T-SQL, `TRUNCATE` |
| ⬛ Slate | Appendix | index, this page, source material |

## 4. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim definition, or the textbook's own wording |
| `> [!info]` | A "how it works" explanation |
| `> [!example]` | A concrete case, a log/tombstone, or a SQL sample |
| `> [!success]` | Advantages / benefits |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!question]` | The guiding question of a section |
| `> [!warning]` | A pitfall or something easy to get wrong |
| `> [!danger]` | Data-loss or durability risk |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Memory vs Disk-Based DBMS     # note title
chapter: 3                           # numeric position in the material
section: Memory, Disk and Durability # grouping used by the index
tags: [database, internals, in-memory, durability]
created: 2026-11-14
---
```

> [!tip] Query example
> ```dataview
> TABLE chapter, section
> FROM "Database"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Prev:** [[18 - TRUNCATE vs DELETE]] · **Back to:** [[00 - Index]]

#database/meta

