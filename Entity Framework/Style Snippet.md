---
title: Style Snippet
tags:
  - entity-framework
  - ef-core
  - meta
created: 2026-11-14
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the optional snippet that adds an **Entity Framework colour palette**, colour-coded callouts, card-style headings and a calmer code palette.
>
> This note is documentation only — it is **not** part of the chapter sequence.

# Style Snippet

## 1. Add the snippet

> [!tip] Already done
> The stylesheet ships with the folder at **`Entity Framework/_css/entity-framework-notes.css`** and has been registered in `.obsidian/snippets/` as **`entity-framework-notes.css`**. Enable it in *Settings → Appearance → CSS snippets*.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. The file **`entity-framework-notes.css`** is already there (or copy it from `Entity Framework/_css/`).
4. Enable the snippet in the list.

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled, otherwise code blocks, ASCII diagrams and tables will look mirrored.

## 2. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Purple `#68217a` | Foundations | .NET / O/RM theory |
| 🟩 Green `#2d9d78` | Getting Started | `DbContext`, saving |
| 🟦 Blue `#1f6feb` | Modelling | conventions, Fluent API |
| 🟧 Orange `#d97706` | Relationships | owned types, inheritance |
| 🟨 Amber `#d29922` | Runtime | change tracking, migrations |
| 🟥 Red `#c0392b` | Querying | N+1, performance risks |

## 3. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim definition or list from the source |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!example]` | A code or modelling sample |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A correctness or performance risk |
| `> [!question]` | An interview-style question |
| `> [!success]` | The answer to that question |

## 4. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Conventions in EF      # note title
chapter: 6                    # numeric position in the material
section: Modelling            # grouping used by the index
tags: [entity-framework, ef-core, conventions]
created: 2026-11-14
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "Entity Framework"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]] · **Prev:** [[17 - Interview Questions]]

#ef/meta