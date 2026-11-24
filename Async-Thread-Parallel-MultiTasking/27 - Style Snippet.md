---
title: Style Snippet
chapter: 27
section: Appendix
tags:
  - async
  - meta
  - styling
created: 2026-11-15
---

> [!abstract] Appendix — Style Snippet
> **Optional** styling for the `Async-Thread-Parallel-MultiTasking` folder. Everything here renders fine **without** CSS — Obsidian's default theme, callouts and tables already look good. Use this only if you want the extra colour.

# 27 — Style Snippet

## 1. Add the snippet

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open the snippets folder (`.obsidian/snippets`).
3. The file ships with this folder, twice:
   - **`Async-Thread-Parallel-MultiTasking/_css/async-thread-notes.css`** — the copy that lives with the notes,
   - **`.obsidian/snippets/async-thread-notes.css`** — the registered copy Obsidian reads.
4. **Enable** `async-thread-notes` in the list (toggle on).

> [!info] Scoped by folder — cannot leak
> Every selector starts with `[data-path^="Async-Thread-Parallel-MultiTasking"]`, so the stylesheet **cannot affect** the other folders of the vault (`Golang`, `CSharp`, `Architecture`, `Database`, …).

> [!warning] Keep `persian-rtl.css` off for this folder
> These notes are written **in English**. The vault's `persian-rtl.css` snippet forces `direction: rtl` on every note, which mirrors code blocks, ASCII diagrams and tables. Leave it disabled.

## 2. What the snippet does

| Element | Styling |
| ------- | ------- |
| `h1` | purple underline — the folder's brand line |
| `h2` | blue left spine |
| `h3` / `h4` | teal / green left spine |
| `table` | calmer type, purple header rule, zebra rows, hover |
| `mark` (highlights) | soft amber — used for the key sentences |
| inline `code` | purple tint, accent colour |
| `pre` | teal bar for `csharp` / `text` / `console` / `json` blocks |
| callouts | colour-coded per type (see below) |
| `a.tag` | pill shape |

## 3. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Purple `#68217a` | Foundations | concurrency, process — the .NET brand colour |
| 🟦 Blue `#1f6feb` | OS and scheduling | `h2` spines, definitions, the `G-M-P` model |
| 🟩 Green `#2d9d78` | Workload classification | I/O vs CPU, examples and successes |
| 🟨 Amber `#d29922` | Threads | **warnings** — priorities, `async void`, `[ThreadStatic]` |
| 🟧 Orange `#d97706` | Asynchrony in C# | `> [!quote]` — the source's own sentences |
| 🟥 Red `#c0392b` | Synchronization | **danger** — deadlocks, `Thread.Abort`, `ValueTask` rules |

## 4. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim passage from the source (translated where needed) |
| `> [!info]` | Definition, or a “how it works” aside |
| `> [!example]` | A code, table or exercise sample |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A correctness, performance or data-corruption risk |
| `> [!success]` | A recap or decision guide |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Async Await in CSharp      # note title
chapter: 17                       # numeric position in the material
section: Asynchrony in CSharp     # grouping used by the index
tags: [async, await, csharp]
created: 2026-11-15
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "Async-Thread-Parallel-MultiTasking"
> WHERE chapter
> SORT chapter ASC
> ```

## 6. The CSS

The full stylesheet is **`_css/async-thread-notes.css`** in this folder (≈160 lines, comment-annotated). It is reproduced here so the appendix is self-contained.

> [!note] Reading the file
> Open `_css/async-thread-notes.css` in the file explorer (or the identical copy in `.obsidian/snippets`). The essentials are:
>
> ```css
> /* scope: this folder only */
> .workspace-leaf-content[data-path^="Async-Thread-Parallel-MultiTasking"] .markdown-rendered h2 {
>   padding-left: 0.55em;
>   border-left: 3px solid var(--atp-blue);
> }
>
> /* key sentences */
> .workspace-leaf-content[data-path^="Async-Thread-Parallel-MultiTasking"] .markdown-rendered mark {
>   background: var(--atp-amber-soft);
>   border-radius: 3px;
> }
>
> /* code blocks: teal bar for C# and diagrams */
> .workspace-leaf-content[data-path^="Async-Thread-Parallel-MultiTasking"] .markdown-rendered pre[class*="language-csharp"],
> .workspace-leaf-content[data-path^="Async-Thread-Parallel-MultiTasking"] .markdown-rendered pre[class*="language-text"] {
>   border-left-color: var(--atp-teal);
>   background: var(--background-secondary-alt);
> }
> ```

---

**Prev:** [[26 - Deadlocks and SpinLock]] · **Index:** [[00 - Index]]

#async/meta
