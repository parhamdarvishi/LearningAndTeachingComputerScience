---
title: Style Snippet
tags:
  - docker
  - meta
created: 2026-11-15
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the optional snippet that adds the **Docker palette** (whale blue + sky), colour-coded callouts, card-style headings and a calmer code palette for this folder.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# Style Snippet

## 1. The snippet

> [!tip] Already set up
> The stylesheet ships with the folder at **`Docker/_css/docker-notes.css`** and is registered in `.obsidian/snippets/` as **`docker-notes.css`**. It is enabled in *Settings → Appearance → CSS snippets*.
> The colours of the page you are reading come from exactly this snippet, so if the page looks flat, the snippet is switched off.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. The file **`docker-notes.css`** is already there (or copy it from `Docker/_css/`).
4. Enable the snippet in the list.

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled — otherwise code blocks, ASCII diagrams and tables will look mirrored.

## 2. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟦 Docker blue `#1d63ed` | Foundations / index | titles, index, chapter headers |
| 🩵 Sky `#0db7ed` | Container history & scaling | the whale, `h2` spines, mermaid cards |
| 🟩 Green `#2d9d78` | Shell, `Dockerfile`, YAML blocks | every code block that is “commands” |
| 🟪 Purple `#7c5cbf` | Images & Dockerfile | `h4`, tips |
| 🟧 Orange `#d97706` | Virtual machines vs containers | quotes from the source |
| 🟨 Amber `#d29922` | Components & CLI | warnings, gotchas |
| 🟫 Brown `#8a5a2b` | Compose & dev environments | compose-specific notes |
| 🟥 Red `#c0392b` | Compose & data volumes | danger: state, security |
| ⬛ Slate `#4c566a` | Appendix | this page, terminology meta |

## 3. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim passage, table or command from the source |
| `> [!info]` | A concept, or a “how it works” aside |
| `> [!example]` | A `docker` command sequence |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A security or data-loss risk |
| `> [!success]` | A recap of the chapter |

## 4. Frontmatter schema

Every numbered note uses the same properties, so Bases / Dataview queries work:

```yaml
---
title: Docker on Linux          # note title
chapter: 11                     # numeric position in the material
section: Docker on Linux        # grouping used by the index
tags: [docker, linux, install]  # folder tag first
created: 2026-11-15
---
```

> [!tip] Query example
> ```dataview
> TABLE chapter, section
> FROM "Docker"
> WHERE chapter
> SORT chapter ASC
> ```

## 5. What the snippet does

| Selector | Effect |
| -------- | ------ |
| `h1` | Docker-blue rule under the note title |
| `h2` / `h3` / `h4` | coloured left spines: sky, teal, purple |
| `thead th` | secondary background with a blue bottom border |
| `code` | blue-tinted inline code pill |
| `pre` | blue left spine; `dockerfile` / `bash` / `shell` / `yaml` / `json` / `text` blocks get a green spine |
| `.callout[...]` | one colour per callout type (abstract = blue, tip = purple, danger = red, …) |
| `.mermaid` | soft card with a sky spine for diagrams |
| `a.tag` | rounded tag pills |
| `p:last-of-type a.internal-link` | bold **Prev / Index / Next** links |

> [!info] Scope
> Everything is prefixed with `.workspace-leaf-content[data-path^="Docker"]`, so the snippet **only** affects notes inside the `Docker` folder and cannot leak into `Redis`, `Golang` or any other folder.

## 6. Folder layout

```text
Docker/
├── 00 - Index.md
├── 01 - What is Docker.md
├── 02 - What is a Container.md
├── 03 - Brief History of Container Technology.md
├── 04 - Scale Up and Scale Out.md
├── 05 - Docker Use Cases.md
├── 06 - Virtual Machines vs Containers.md
├── 07 - Docker Components and CLI.md
├── 08 - Dockerfile and Docker Image.md
├── 09 - Docker Compose and DevPod Devcontainer.md
├── 10 - Docker Terminology and Taxonomy.md
├── 11 - Docker on Linux.md
├── Style Snippet.md
├── Docker(as developer).md        ← original source material (unchanged)
└── _css/
    └── docker-notes.css           ← source copy of the Obsidian snippet
```

## 7. Where each source heading went

| Source heading in `Docker(as developer).md` | Note |
| ------------------------------------------- | ---- |
| What is Docker? / namespaces & cgroups / Build Once, Run Anywhere | [[01 - What is Docker]] |
| What is Container? | [[02 - What is a Container]] |
| Brief History of Container Technology | [[03 - Brief History of Container Technology]] |
| Scale Up / Scale Out | [[04 - Scale Up and Scale Out]] |
| Docker Use Cases | [[05 - Docker Use Cases]] |
| Virtual Machine vs Containers | [[06 - Virtual Machines vs Containers]] |
| Docker Components / `docker version` | [[07 - Docker Components and CLI]] |
| Create Image or container / DockerFile syntax | [[08 - Dockerfile and Docker Image]] |
| How to dockerize app in .NET / Docker Compose / Devpod & Devcontainer | [[09 - Docker Compose and DevPod Devcontainer]] |
| Docker terminology / Basic taxonomy / managing state and data | [[10 - Docker Terminology and Taxonomy]] |
| Docker on linux | [[11 - Docker on Linux]] |

> [!note] Persian passages
> The source contains Persian sentences mixed into the English text (for example the `namespace` / `cgroup` paragraph). They have been **translated into English** and kept as `[!quote]` blocks marked *“From the source — … translated”*, so nothing is lost and the notes stay left-to-right.

---

**Back to:** [[00 - Index]] · **Prev:** [[11 - Docker on Linux]]

#docker/meta

