---
title: Style Snippet
tags:
  - redis
  - meta
created: 2026-11-15
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the optional snippet that adds the **Redis palette**, colour-coded callouts, card-style headings and a calmer code palette.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# Style Snippet

## 1. Add the snippet

> [!tip] Already done
> The stylesheet ships with the folder at **`Redis/_css/redis-notes.css`** and has been registered in `.obsidian/snippets/` as **`redis-notes.css`**. Enable it in *Settings → Appearance → CSS snippets*.
> The colours of the page you are reading were produced by exactly this snippet, so if the page looks flat, the snippet is switched off.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. The file **`redis-notes.css`** is already there (or copy it from `Redis/_css/`).
4. Enable the snippet in the list.

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled — otherwise code blocks, ASCII diagrams and tables will look mirrored.

## 2. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟥 Redis red `#c0392b` | Introduction & data model | titles, index, chapter headers |
| 🟧 Orange `#d97706` | Caching | cache aside, locks, pub/sub, queues |
| 🟨 Amber `#d29922` | Use cases | sessions, leaderboards, rate limits, autocomplete |
| 🟩 Green `#2d9d78` | Durability & memory | RDB, AOF, `maxmemory`, eviction |
| 🟦 Blue `#1f6feb` | High availability | Sentinel, Cluster, failover |
| 🟪 Purple `#7c5cbf` | Working with Redis | Lua, .NET client, hashes, sets |
| ⬛ Slate `#4c566a` | Appendix | this page, source material |

## 3. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim passage from the source (translated where needed) |
| `> [!info]` | A concept, or a "how it works" aside |
| `> [!example]` | A command sequence, a script, or a table sample |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A data-loss or availability risk |
| `> [!success]` | A recap or decision guide |

## 4. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Data Structures      # note title
chapter: 2                  # numeric position in the material
section: Data Model         # grouping used by the index
tags: [redis, data-structures, strings, hashes]
created: 2026-11-15
---
```

> [!tip] Query example
> ````text
> ```dataview
> TABLE chapter, section
> FROM "Redis"
> WHERE chapter
> SORT chapter ASC
> ```
> ````

## 5. What the snippet does

| Selector | Effect |
| -------- | ------ |
| `h1` | Redis-red rule under the note title |
| `h2` / `h3` / `h4` | Coloured left spines: crimson, orange, purple |
| `thead th` | Secondary background with a red bottom border |
| `code` | Red-tinted inline code pill |
| `pre` | Red left spine; `bash` / `lua` / `csharp` / `yaml` / `text` blocks get a green spine |
| `.callout[...]` | One colour per callout type (abstract = red, quote = orange, danger = crimson, …) |
| `a.tag` | Rounded tag pills |
| `p:last-of-type a.internal-link` | Bold **Prev / Index / Next** links |

> [!info] Scope
> Everything is prefixed with `.workspace-leaf-content[data-path^="Redis"]`, so the snippet **only** affects notes inside the `Redis` folder and cannot leak into `Golang`, `Database` or any other folder.

## 6. Folder layout

```text
Redis/
├── 00 - Index.md
├── 01 - Redis References.md
├── 02 - Data Structures.md
├── …
├── 16 - Sets - Unique Members.md
├── Style Snippet.md
├── Redis.md                 ← original source material (unchanged)
└── _css/
    └── redis-notes.css      ← source copy of the Obsidian snippet
```

---

**Back to:** [[00 - Index]] · **Prev:** [[16 - Sets - Unique Members]]

#redis/meta
