---
title: Style Snippet
tags:
  - rabbitmq
  - meta
created: 2026-11-15
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the optional snippet that adds the **RabbitMQ palette**, colour-coded callouts, card-style headings and a calmer code palette.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# Style Snippet

## 1. Add the snippet

> [!tip] Already done
> The stylesheet ships with the folder at **`RabbitMq/_css/rabbitmq-notes.css`** and has been registered in `.obsidian/snippets/` as **`rabbitmq-notes.css`** and enabled in `appearance.json`. If the page looks flat, enable it in *Settings → Appearance → CSS snippets*.
> The colours of the page you are reading were produced by exactly this snippet.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. The file **`rabbitmq-notes.css`** is already there (or copy it from `RabbitMq/_css/`).
4. Enable the snippet in the list.

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled — otherwise code blocks, ASCII diagrams and tables will look mirrored.

## 2. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟧 RabbitMQ orange `#ff6600` | title, index, all `h1`/`h2` | brand colour, abstract callouts |
| 🟨 Amber `#d29922` | History, warnings | timeline, pitfalls |
| 🟦 Blue `#1f6feb` | RabbitMQ & AMQP, concepts | protocol, `h3`, info callouts |
| 🩵 Sky `#0db7ed` | broker internals, CLI | diagrams and command output |
| 🟪 Purple `#7c5cbf` | MassTransit, middleware | `h4`, tip callouts |
| 🟩 Green `#2d9d78` | examples, recaps | success callouts, code spines |
| 🩶 Teal `#0f8b8d` | queues, bindings, DLQ | quote callouts |
| 🟥 Crimson `#d63031` | danger | data-loss and availability risks |
| 🟥 Red `#c0392b` | rejections, lock-in | failure scenarios |
| ⬛ Slate `#4c566a` | appendix | this page |

## 3. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim passage from the source (translated where needed) |
| `> [!info]` | A concept, or a "how it works" aside |
| `> [!example]` | A command, config or table sample (also ` ```bash ` / ` ```csharp `) |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!question]` | An open question raised by the source |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | Data loss or silent message dropping |
| `> [!success]` | A recap or decision guide |


## 4. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Exchange Types          # note title
chapter: 9                     # numeric position in the material
section: Messaging Model       # grouping used by the index
tags: [rabbitmq, exchanges, direct, fanout, topic, headers]
created: 2026-11-15
---
```

> [!tip] Query example
> ````text
> ```dataview
> TABLE chapter, section
> FROM "RabbitMq"
> WHERE chapter
> SORT chapter ASC
> ```
> ````

## 5. What the snippet does

| Selector | Effect |
| -------- | ------ |
| `h1` | orange rule under the note title |
| `h2` / `h3` / `h4` | coloured left spines: orange, blue, purple |
| `thead th` | secondary background with an orange bottom border |
| `code` | orange-tinted inline code pill |
| `pre` | orange left spine; `bash` / `csharp` / `json` / `yaml` / `text` blocks get a green spine |
| `.callout[...]` | one colour per callout type (abstract = orange, quote = teal, danger = crimson, …) |
| `a.tag` | rounded tag pills |
| `p:last-of-type a.internal-link` | bold **Prev / Index / Next** links |

> [!info] Scope
> Everything is prefixed with `.workspace-leaf-content[data-path^="RabbitMq"]`, so the snippet **only** affects notes inside the `RabbitMq` folder and cannot leak into `Redis`, `Docker` or any other folder.

## 6. Folder layout

```text
RabbitMq/
├── 00 - Index.md
├── 01 - Why Messaging - The Scenario.md
├── 02 - History of Messaging Systems.md
├── 03 - What is RabbitMQ and AMQP.md
├── 04 - Kafka vs RabbitMQ.md
├── 05 - How RabbitMQ Works.md
├── 06 - Install RabbitMQ with Docker.md
├── 07 - Enable the Management Plugin.md
├── 08 - Sending Messages - Queues and Exchanges.md
├── 09 - Exchange Types.md
├── 10 - Exchange Configuration.md
├── 11 - Queues and Bindings.md
├── 12 - Rabbit Client Package - Connections and Channels.md
├── 13 - MassTransit.md
├── 14 - Filters and Middleware - Throttling.md
├── 15 - Push vs Pull Model.md
├── 16 - Debouncing, Load Shedding and Backpressure.md
├── 17 - Dead Letter Queue and DLX.md
├── Style Snippet.md              ← this page
├── RabbitMQ.md                   ← original source material (unchanged)
└── _css/
    └── rabbitmq-notes.css        ← source copy of the Obsidian snippet
```

---

**Back to:** [[00 - Index]] · **Prev:** [[17 - Dead Letter Queue and DLX]]

#rabbitmq/meta
