# Style Snippet

This page documents the optional CSS snippet for the **Git & GitHub** notes. The notes remain readable with Obsidian's default theme; the snippet adds a consistent Git-blue palette, colour-coded callouts, card-like headings, clearer tables, and a calmer code palette.

## 1. Install the snippet

1. Open **Settings → Appearance → CSS snippets**.
2. Select the folder icon to open the snippets directory.
3. Copy `git-notes.css` from this folder's `_css/` directory into the snippets directory.
4. Return to Obsidian, refresh the snippets list if needed, and enable `git-notes.css`.

## 2. Language direction

All numbered notes in this folder are written in **English** and should render **left-to-right (LTR)**. Keep any Persian RTL snippet disabled for this folder. The stylesheet explicitly sets `direction: ltr` and `text-align: left` within the `Git & Github` folder, so headings, code blocks, tables, and diagrams remain correctly oriented.

## 3. Palette

| Colour | Section | Used for |
|---|---|---|
| 🟦 Git blue `#2f6feb` | Foundations / index | Main titles, chapter headers, links |
| 🩵 Sky `#0db7ed` | Concepts and diagrams | `h2` spines, Mermaid cards |
| 🟩 Green `#238636` | Commands and examples | Shell, YAML, JSON code blocks; success |
| 🟢 Teal `#2d9d78` | Explanations | `h3` spines |
| 🟪 Purple `#8250df` | Practical guidance | `h4` spines and tips |
| 🟧 Orange `#d97706` | Source quotations | Quote callouts |
| 🟨 Amber `#bf8700` | Common mistakes | Warning callouts |
| 🟫 Brown `#8a5a2b` | Supplementary notes | Reserved accent |
| 🟥 Red `#cf222e` | Risk and destructive actions | Danger callouts |
| ⬛ Slate `#57606a` | Metadata | Secondary information |

## 4. Callout types used in these notes

- `> [!abstract]` — chapter header and one-line purpose
- `> [!quote]` — verbatim source passage or command
- `> [!info]` — concept explanation or how-it-works aside
- `> [!example]` — command walkthrough
- `> [!tip]` — practical advice or rule of thumb
- `> [!warning]` — common mistake or easy-to-miss detail
- `> [!danger]` — security, destructive command, or data-loss risk
- `> [!success]` — chapter recap

Each numbered chapter now includes an `abstract` introduction plus relevant `tip`, `warning`, and `success` blocks. These blocks are added to make the key learning points visually scannable; the original explanatory material and command examples are retained.

## 5. Frontmatter schema

Every numbered note uses the same properties:

```yaml
---
title: Your note title
chapter: 3
section: Local Workflow
tags: [git, github, learning-notes]
language: en
---
```

## 6. What the snippet does

| Selector | Effect |
|---|---|
| `h1` | Git-blue rule under the note title |
| `h2` / `h3` / `h4` | Sky, teal, and purple left spines |
| `thead th` | Soft blue header background and blue bottom border |
| Inline `code` | Blue-tinted code pill |
| `pre` | Blue left spine; shell/YAML/JSON blocks use green |
| `.callout[...]` | Colour-coded callouts by type |
| `.mermaid` | Soft diagram card with a sky spine |
| `a.tag` | Rounded tag pills |
| Final internal links | Bold Prev / Index / Next navigation |

## 7. Scope

All selectors are scoped to `.workspace-leaf-content[data-path^="Git & Github"]`. The snippet therefore affects notes inside this folder only and does not change other folders in the vault.

## 8. Folder layout

```text
Git & Github/
├── 00 - Index.md
├── 01 - Why Version Control.md
├── 02 - Git and Installation.md
├── 03 - Your First Repository.md
├── 04 - Create a GitHub Account and Repository.md
├── 05 - Connect Local and Remote.md
├── 06 - Branches and Merge.md
├── 07 - Git Flow and Pull Requests.md
├── 08 - Commit Messages and Tags.md
├── 09 - Visual Studio and Git GUI.md
├── 10 - Everyday Git Commands.md
├── Style Snippet.md
└── _css/
    └── git-notes.css
```

---

**Back to:** [[00 - Index]] · **Next:** [[01 - Why Version Control]]

#git/meta
