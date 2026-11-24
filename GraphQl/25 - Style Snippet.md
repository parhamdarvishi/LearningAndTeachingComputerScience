---
title: Style Snippet
chapter: 25
section: Appendix
tags:
  - graphql
  - meta
  - styling
created: 2026-11-15
---

> [!abstract] Appendix — Style Snippet
> **Optional** styling for the `GraphQl` folder. Everything here renders fine **without**
> CSS — Obsidian's default theme plus callouts already looks good. Use this only if you want the extra colour.

# 25 — Style Snippet

## 1. Add the snippet

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open the snippets folder (`.obsidian/snippets`).
3. The file is already included in this vault as **`graphql-notes.css`**.
4. **Enable** it in the list (toggle on).

> [!info] Scoped by folder — cannot leak
> The whole stylesheet is scoped with `[data-path^="GraphQl"]`, so it **cannot affect** the other folders of the vault (`REST API with ASP.NET Core`, `ASP.net Core gRPC`, `Database`, `CSharp`, …).

## 2. What the snippet does

| Element | Styling |
| ------- | ------- |
| **H1** | magenta underline + tighter letter-spacing |
| **H2** | indigo left spine |
| **H3** | teal left spine |
| **Tables** | collapsed borders, magenta header underline, zebra rows, hover row |
| **Inline code** | soft magenta pill, accent text colour |
| **Code blocks** | indigo left bar; `graphql` / `csharp` / `json` / `sql` / `powershell` / `text` get a teal bar on a secondary background |
| **Callouts** | one colour per type (see below) |
| **Tags** | rounded pills |
| **Print** | code blocks and tables never split across pages |

## 3. The colour palette

| Variable | Colour | Used for |
| -------- | ------ | -------- |
| `--gql-magenta` | `#d63384` | GraphQL brand, H1, table headers |
| `--gql-indigo` | `#4263eb` | schema / types, H2, code-bar |
| `--gql-teal` | `#0f8b8d` | SDL, wire format, H3, code blocks |
| `--gql-green` | `#2d9d78` | examples, success |
| `--gql-purple` | `#7c5cbf` | tips, todos |
| `--gql-amber` | `#d29922` | warnings |
| `--gql-red` | `#c0392b` | dangers |
| `--gql-orange` | `#d97706` | quotes from the source |

## 4. The CSS

The full stylesheet lives at **`.obsidian/snippets/graphql-notes.css`**. Copy it if you want to move these notes to another vault:

```css
/* ── Scope: only notes inside the GraphQl folder ──────────── */
.workspace-leaf-content[data-path^="GraphQl"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--gql-magenta);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="GraphQl"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--gql-indigo);
}

.workspace-leaf-content[data-path^="GraphQl"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--gql-magenta);
}

.workspace-leaf-content[data-path^="GraphQl"] .markdown-rendered code:not(pre code) {
  background: var(--gql-magenta-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
}
```

> [!tip] Delete it freely
> Every note was written so that it looks correct with **plain Markdown only** — the tables, callouts and ASCII diagrams carry the meaning. The CSS is decoration, not structure.

## 5. Callout types used in this folder

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim (or translated) text from the source |
| `> [!info]` | A definition, or a "how it works" aside |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A query, response, C# or CLI sample |
| `> [!todo]` | A checklist |
| `> [!success]` | The three-line takeaway |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A security risk or a **breaking change** |

## 6. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Aliases              # note title
chapter: 13                 # numeric position in the material
section: Operations in Practice
tags: [graphql, aliases, query]
created: 2026-11-15
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "GraphQl"
> WHERE chapter AND chapter <= 24
> SORT chapter ASC
> ```

---

**Prev:** [[24 - Checklist and Recap]] · **Index:** [[00 - Index]]

#graphql/meta