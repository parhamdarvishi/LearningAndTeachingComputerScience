---
title: Style Snippet
tags:
  - linux
  - meta
created: 2026-11-27
---

> [!abstract] Optional styling for this folder
> Every note here already renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the optional snippet that adds the **terminal palette** (tux amber + slate), colour-coded callouts, card-style headings and a calmer code palette for this folder.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# Style Snippet

## 1. The snippet

> [!tip] How to enable it
> The stylesheet ships with the folder at **`Linux/_css/linux-notes.css`**. Copy it to `.obsidian/snippets/linux-notes.css`, then enable it in *Settings → Appearance → CSS snippets*.
> The colours of the page you are reading come from exactly this snippet; if the page looks flat, the snippet is switched off.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Copy **`linux-notes.css`** from `Linux/_css/` into that folder.
4. Press the refresh icon and enable the snippet in the list.

> [!warning] Keep `persian-rtl.css` off for this folder
> These notes are written **in English**, so leave any RTL snippet disabled — otherwise code blocks, ASCII trees, `ls -l` output and tables will look mirrored.

## 2. Colours used in this folder

| Colour | Used for |
| ------ | -------- |
| 🟨 Tux amber `#e0a92c` | titles, index, table headers, chapter abstracts |
| ⬛ Slate `#4c566a` | `h2` spines, quotes from the source, raw terminal output |
| 🟩 Green `#2d9d78` | every shell / `bash` / `text` block — the “commands” colour |
| 🟦 Blue `#1f6feb` | streams, redirection, network, `apt`, users/groups |
| 🟪 Purple `#7c5cbf` | editor (`vi`/`vim`), text processing (`tr`, `sed`, `grep`) |
| 🟥 Red `#c0392b` | `rm -rf`, permissions, security and data-loss risks |

## 3. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim passage, table, command or output from the source |
| `> [!info]` | A concept, or a “how it works” aside |
| `> [!example]` | A runnable command sequence with its real output |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A security or data-loss risk |
| `> [!success]` | A recap of the chapter |

## 4. Frontmatter schema

Every numbered note uses the same properties, so Bases / Dataview queries work:

```yaml
---
title: Hostname and Static vs Dynamic IP   # note title
chapter: 1                                # numeric position in the material
section: Orientation                      # grouping used by the index
tags: [linux, hostname, network]          # folder tag first
created: 2026-11-27
---
```

> [!tip] Query example
> ```dataview
> TABLE chapter, section
> FROM "Linux"
> WHERE chapter
> SORT chapter ASC
> ```

## 5. What the snippet does

| Selector | Effect |
| -------- | ------ |
| `h1` | amber rule under the note title |
| `h2` / `h3` / `h4` | coloured left spines: slate, teal, purple |
| `thead th` | secondary background with an amber bottom border |
| `code` | amber-tinted inline code pill |
| `pre` | slate left spine; `bash` / `shell` / `text` / `ini` / `conf` blocks get a green spine |
| `.callout[...]` | one colour per callout type (abstract = amber, tip = purple, danger = red, …) |
| `a.tag` | rounded tag pills |
| `p:last-of-type a.internal-link` | bold **Prev / Index / Next** links |

> [!info] Scope
> Everything is prefixed with `.workspace-leaf-content[data-path^="Linux"]`, so the snippet **only** affects notes inside the `Linux` folder and cannot leak into `Docker`, `Golang` or any other folder.

## 6. Folder layout

```text
Linux/
├── 00 - Index.md
├── 01 - Hostname and Static vs Dynamic IP.md
├── 02 - man and the Help System.md
├── 03 - watch and wc.md
├── 04 - proc - meminfo and cpuinfo.md
├── 05 - cp, mv, rm - Moving Around Safely.md
├── 06 - rm, -i and -f - How Never to Delete by Accident.md
├── 07 - Recursive Copy and Verify - cp -r, diff -r, rsync.md
├── 08 - Package Tree - dpkg -L, apt-file, tree, pstree.md
├── 09 - Who Cannot Log In on Linux.md
├── 10 - SSHTunnel and Sanctioned Software.md
├── 11 - Input Output Streams and Redirection.md
├── 12 - Verbose Mode - -v Everywhere, watch and pv.md
├── 13 - less, head and tail.md
├── 14 - find - Searching and Acting on Files.md
├── 15 - tr - Translating and Deleting Characters.md
├── 16 - sed - Stream Editing and Streams.md
├── 17 - dos2unix - CRLF, BOM and Line Endings.md
├── 18 - grep and Regular Expressions.md
├── 19 - vi and vim.md
├── 20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar.md
├── 21 - wget - Downloading Files.md
├── 22 - dpkg - The Low-level Package Manager.md
├── 23 - apt - Advanced Package Tool and Disk Hygiene.md
├── 24 - Users and Groups in Linux.md
├── 25 - Linux Permissions - chmod, chown, stat and Special Bits.md
├── 26 - Cheat Sheet and Gotchas.md
├── Style Snippet.md
└── _css/
    └── linux-notes.css            ← source copy of the Obsidian snippet
```

## 7. Where each requested heading went

| Requested heading | Note |
| ----------------- | ---- |
| `hostname` | [[01 - Hostname and Static vs Dynamic IP]] |
| `man` command | [[02 - man and the Help System]] |
| `watch` and `wc` | [[03 - watch and wc]] |
| `/proc/meminfo` and `cpuinfo` | [[04 - proc - meminfo and cpuinfo]] |
| package tree | [[08 - Package Tree - dpkg -L, apt-file, tree, pstree]] |
| copy / `mv` / `rm` | [[05 - cp, mv, rm - Moving Around Safely]] |
| `-i` / `-f` / alias for `rm -r -f` / move instead of delete | [[06 - rm, -i and -f - How Never to Delete by Accident]] |
| `-r` recursive copy of a directory | [[07 - Recursive Copy and Verify - cp -r, diff -r, rsync]] |
| verbose → `-v` | [[12 - Verbose Mode - -v Everywhere, watch and pv]] *(plus the `-v` flag tables in 05–07)* |
| users who cannot log in | [[09 - Who Cannot Log In on Linux]] |
| `sshtunnel`, BlueVPS, OperaVPS, Radar game, Shecan | [[10 - SSHTunnel and Sanctioned Software]] |
| input/output streams `0 1 2`, `>` and `>>` | [[11 - Input Output Streams and Redirection]] |
| `less`, `tail`, `head` | [[13 - less, head and tail]] |
| `find` with options, `ls`, `-exec` | [[14 - find - Searching and Acting on Files]] |
| `tr` | [[15 - tr - Translating and Deleting Characters]] |
| `sed` | [[16 - sed - Stream Editing and Streams]] |
| `dos2unix` | [[17 - dos2unix - CRLF, BOM and Line Endings]] |
| `grep` + options | [[18 - grep and Regular Expressions]] |
| `vi` / `vim`, modes, history | [[19 - vi and vim]] |
| `gzip`, `bzip2`, `zip`, `xz`, `7z`, `tar`, archive ≠ compress | [[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]] |
| `wget` | [[21 - wget - Downloading Files]] |
| `dpkg` | [[22 - dpkg - The Low-level Package Manager]] |
| `apt` advanced, `sources.list`, `archives` / `lists` size, `docker-ce` vs `docker-ee` | [[23 - apt - Advanced Package Tool and Disk Hygiene]] |
| users and groups, `/etc/group`, primary group, `useradd -g -G -aG` | [[24 - Users and Groups in Linux]] |
| permission levels and classes, `chmod`, binary, `chown`, defaults, `stat`, special bits, sticky bit, `WinSCP` | [[25 - Linux Permissions - chmod, chown, stat and Special Bits]] |

---

**Back to:** [[00 - Index]]

#linux/meta
