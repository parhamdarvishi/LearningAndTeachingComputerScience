---
title: Style Snippet
tags:
  - golang
  - go
  - meta
created: 2026-11-15
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the optional snippet that adds a **Go colour palette**, colour-coded callouts, card-style headings and a calmer code palette.
>
> This note is documentation only — it is **not** part of the chapter sequence.

# Style Snippet

## 1. Add the snippet

> [!tip] Already done
> The stylesheet ships with the folder at **`Golang/_css/golang-notes.css`** and has been registered in `.obsidian/snippets/` as **`golang-notes.css`**. Enable it in *Settings → Appearance → CSS snippets*.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. The file **`golang-notes.css`** is already there (or copy it from `Golang/_css/`).
4. Enable the snippet in the list.

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled — otherwise code blocks, ASCII diagrams and tables will look mirrored.

## 2. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟦 Cyan `#00add8` | Introduction to Go | the Go gopher blue — history, career |
| 🟩 Green `#2d9d78` | Tooling | `gofmt`, `go run`, install, examples |
| 🟪 Purple `#7c5cbf` | Language foundations | interfaces, embedding, paradigms |
| 🟧 Orange `#d97706` | Variables and types | `fmt` verbs, conversions |
| 🟨 Amber `#d29922` | Functions and runtime | warnings, receivers, `nil` gotchas |
| 🟥 Red `#c0392b` | Design and data structures | shared arrays, nil maps, panics |

## 3. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim passage from the source (translated where needed) |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!example]` | A code, table or exercise sample |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A correctness or performance risk |
| `> [!success]` | A recap or decision guide |

## 4. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Packages and Modules   # note title
chapter: 14                   # numeric position in the material
section: Language Foundations # grouping used by the index
tags: [golang, go, packages, modules]
created: 2026-11-15
---
```

> [!tip] Query examples
> ````text
> ```dataview
> TABLE chapter, section
> FROM "Golang"
> WHERE chapter
> SORT chapter ASC
> ```
> ````

## 5. Folder layout

```text
Golang/
├── 00 - Index.md
├── 01 - What is Go.md
├── …
├── 24 - Data Structures - Arrays, Slices and Maps.md
├── Style Snippet.md
├── Go.md                    ← original source material (unchanged)
└── _css/
    └── golang-notes.css     ← source copy of the Obsidian snippet
```

---

**Back to:** [[00 - Index]] · **Prev:** [[24 - Data Structures - Arrays, Slices and Maps]]

#go/meta
