---
title: Style Snippet
tags:
  - dotnet-aspire
  - meta
created: 2026-11-15
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the optional snippet that adds the **.NET Aspire palette**, colour-coded callouts and a calmer code palette.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# Style Snippet

## 1. The snippet

> [!tip] Already set up
> The stylesheet ships with the folder at **`DotnetNet Aspire/_css/aspire-notes.css`** and is registered in `.obsidian/snippets/` as **`aspire-notes.css`**. It is enabled in *Settings → Appearance → CSS snippets*.
> The colours of the page you are reading come from exactly this snippet, so if the page looks flat, the snippet is switched off.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. The file **`aspire-notes.css`** is already there (or copy it from `DotnetNet Aspire/_css/`).
4. Enable the snippet in the list.

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled — otherwise code blocks, ASCII diagrams and tables will look mirrored.

## 2. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 .NET purple `#512bd4` | Introduction & platform | titles, index, chapter headers |
| 🟦 Blue `#1f6feb` | Getting started | quick start, terminology, prerequisites |
| 🟨 Amber `#d29922` | Smart defaults | observability, resiliency, health checks |
| 🟩 Green `#2d9d78` | Dashboard | resources, traces, ports |
| 🟧 Orange `#d97706` | Orchestration & tooling | AppHost, before/after |
| 🟫 Brown `#8a5a2b` | Service discovery | configuration, injected variables |
| 🟥 Red `#d6336c` | Integrations & deployment | containers, publish |
| ⬛ Slate `#4c566a` | Appendix | this page, source material |

## 3. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim passage or code from the source slides |
| `> [!info]` | A concept, or a "how it works" aside |
| `> [!example]` | A command sequence, demo step, or table sample |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A production / data-loss risk |
| `> [!success]` | A recap or decision guide |

## 4. Frontmatter schema

Every numbered note uses the same properties, so Bases / Dataview queries work:

```yaml
---
title: Service Discovery with .NET Aspire   # note title
chapter: 16                                 # numeric position in the material
section: Service Discovery                  # grouping used by the index
tags: [dotnet-aspire, service-discovery]    # folder tag first
created: 2026-11-15
---
```

## 5. What the snippet does

| Selector | Effect |
| -------- | ------ |
| `h1` | purple rule under the note title |
| `h2` / `h3` / `h4` | coloured left spines: violet, teal, orange |
| `thead th` | secondary background with a purple bottom border |
| `code` | purple-tinted inline code pill |
| `pre` | purple left spine; `csharp` / `json` / `yaml` / `bash` / `text` blocks get a green spine |
| `.callout[...]` | one colour per callout type (abstract = purple, tip = teal, danger = red, …) |
| `a.tag` | rounded tag pills |
| `p:last-of-type a.internal-link` | bold **Prev / Index / Next** links |

> [!info] Scope
> Everything is prefixed with `.workspace-leaf-content[data-path^="DotnetNet Aspire"]`, so the snippet **only** affects notes inside the `DotnetNet Aspire` folder and cannot leak into `Redis`, `Golang` or any other folder.

## 6. Folder layout

```text
DotnetNet Aspire/
├── 00 - Index.md
├── 01 - What is .NET Aspire.md
├── 02 - Build Anything with a Unified Platform.md
├── 03 - Quick Start.md
├── 04 - Terminology.md
├── 05 - Initial App Walkthrough (Demo).md
├── 06 - Smart Defaults Overview.md
├── 07 - Observability.md
├── 08 - Resiliency.md
├── 09 - Health Checks.md
├── 10 - Developer Dashboard.md
├── 11 - Integrating the Developer Dashboard.md
├── 12 - Orchestration Before.md
├── 13 - Orchestration with .NET Aspire.md
├── 14 - Visual Studio Tooling for .NET Aspire.md
├── 15 - Service Discovery Before.md
├── 16 - Service Discovery with .NET Aspire.md
├── 17 - Hosting Integrations.md
├── 18 - Client Integrations.md
├── 19 - Flexible Integrations and Deployment.md
├── 20 - References and Why Aspire.md
├── Style Snippet.md
├── NET Aspire.md                 ← original source material (unchanged)
└── _css/
    └── aspire-notes.css          ← source copy of the Obsidian snippet
```

---

**Back to:** [[00 - Index]] · **Prev:** [[20 - References and Why Aspire]]

#dotnet-aspire/meta
