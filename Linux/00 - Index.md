---
title: Linux — Index
tags:
  - linux
  - shell
  - index
created: 2026-11-27
---

> [!abstract] Linux — the command line, from first login to permissions
> A complete, chapter-by-chapter reference of the **Linux / shell** notes: from **who am I on this box** (`hostname`, `/etc/hosts`), through the **help system** (`man`), the **inspection tools** (`watch`, `wc`, `/proc`), **copy / move / delete done safely** (`cp`, `mv`, `rm`, `-i`, `-f`, `-r`, `-v`, aliases, `trash-put`), the **login and SSH layer** (who cannot log in, `sshtunnel` + Iranian VPS providers), **streams and redirection** (`0`, `1`, `2`, `>`, `>>`), the **reading tools** (`less`, `head`, `tail`), **search and transform** (`find`, `tr`, `sed`, `grep`, `dos2unix`), the **`vi`/`vim` editor**, **compression vs archiving** (`gzip`, `bzip2`, `xz`, `zip`, `7z`, `tar`), **downloads** (`wget`), **packages** (`dpkg`, `apt`, `sources.list`, cache hygiene, `docker-ce` vs `docker-ee`), **users and groups**, and finally **ownership and permissions** (`chmod`, `chown`, `stat`, `umask`, sticky / setuid / setgid, `WinSCP`).
>
> **25 notes** · in the order the material should be learned · every Persian passage translated to English.

---

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟦 1. Orientation · `01 – 04`

| # | Note |
| :-: | ---- |
| 01 | [[01 - Hostname and Static vs Dynamic IP]] |
| 02 | [[02 - man and the Help System]] |
| 03 | [[03 - watch and wc]] |
| 04 | [[04 - proc - meminfo and cpuinfo]] |

## 🟩 2. Files, Archives and the Tree · `05 – 08`

| # | Note |
| :-: | ---- |
| 05 | [[05 - cp, mv, rm - Moving Around Safely]] |
| 06 | [[06 - rm, -i and -f - How Never to Delete by Accident]] |
| 07 | [[07 - Recursive Copy and Verify - cp -r, diff -r, rsync]] |
| 08 | [[08 - Package Tree - dpkg -L, apt-file, tree, pstree]] |

## 🟪 3. Access and the Network Around It · `09 – 10`

| # | Note |
| :-: | ---- |
| 09 | [[09 - Who Cannot Log In on Linux]] |
| 10 | [[10 - SSHTunnel and Sanctioned Software]] |

## 🟧 4. Streams, Redirection and Feedback · `11 – 12`

| # | Note |
| :-: | ---- |
| 11 | [[11 - Input Output Streams and Redirection]] |
| 12 | [[12 - Verbose Mode - -v Everywhere, watch and pv]] |

## 🟨 5. Reading Output · `13 – 14`

| # | Note |
| :-: | ---- |
| 13 | [[13 - less, head and tail]] |
| 14 | [[14 - find - Searching and Acting on Files]] |

## 🟫 6. Text Processing · `15 – 18`

| # | Note |
| :-: | ---- |
| 15 | [[15 - tr - Translating and Deleting Characters]] |
| 16 | [[16 - sed - Stream Editing and Streams]] |
| 17 | [[17 - dos2unix - CRLF, BOM and Line Endings]] |
| 18 | [[18 - grep and Regular Expressions]] |

## 🟥 7. The Editor · `19`

| # | Note |
| :-: | ---- |
| 19 | [[19 - vi and vim]] |

## ⬛ 8. Compression and Archiving · `20`

| # | Note |
| :-: | ---- |
| 20 | [[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]] |

## 🟦 9. Getting Software · `21 – 23`

| # | Note |
| :-: | ---- |
| 21 | [[21 - wget - Downloading Files]] |
| 22 | [[22 - dpkg - The Low-level Package Manager]] |
| 23 | [[23 - apt - Advanced Package Tool and Disk Hygiene]] |

## 🟩 10. Identities · `24`

| # | Note |
| :-: | ---- |
| 24 | [[24 - Users and Groups in Linux]] |

## 🟪 11. Permissions · `25`

| # | Note |
| :-: | ---- |
| 25 | [[25 - Linux Permissions - chmod, chown, stat and Special Bits]] |

## 📎 Appendix

| # | Note |
| :-: | ---- |
| — | [[26 - Cheat Sheet and Gotchas]] *(one-page recap + the traps)* |
| — | [[Style Snippet]] *(optional CSS for this folder)* |

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `section` property and a `#linux/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] Why this order
> The sequence is **built, not copied**. Three principles:
> 1. **Orient → inspect → change.** You need `hostname` and `man` before you touch anything, and `/proc` + `wc` before you can *measure* what you change.
> 2. **Destructive tools get their full safety story in one place.** `cp`, `mv`, `rm`, `-i`, `-f`, `-r`, `-v`, aliases and `trash-put` sit together (05–07, 12) because the flags only make sense next to each other — and *before* the reader's first `rm -rf`.
> 3. **Read → transform → package → own.** `less/head/tail` → `find/tr/sed/grep` → `tar` → `apt` → users → permissions. Permissions come last because every earlier chapter produced a reason to need them.

> [!info] Styling
> See [[Style Snippet]] for the optional `linux-notes.css` snippet — it adds the terminal palette (tux amber + slate), colour-coded callouts and a calmer code palette. It is scoped to this folder, so it cannot leak into any other folder's notes.

> [!note] Translation and verification policy
> The source material mixes English and Persian. In these notes **every Persian sentence has been rewritten in English**; the English technical term is kept everywhere, including inside tables and code comments.
> Every command here was **executed on a real shell** (Ubuntu 24.04, bash 5.2) before it was written down, and the output blocks are trimmed copies of real output. Where a behaviour differs between distros, or between a **PC** and a **VPS**, the note says so explicitly.
> Facts that change with the market (Iranian VPS pricing, mirror hosts, specific SSPanel servers) are marked **[verify]** instead of being stated as permanent truth.

> [!info] Related folders
> **[[Docker/00 - Index|Docker]]** — chapter 11 ([[Docker/11 - Docker on Linux|Docker on Linux]]) is the same `apt` + GPG-key + `sources.list.d` workflow that [[23 - apt - Advanced Package Tool and Disk Hygiene]] explains in depth, and `docker-ce` vs `docker-ee` is covered here.
> **[[OS/00 - Index|OS]]** — processes, memory and the kernel vocabulary behind `/proc` in [[04 - proc - meminfo and cpuinfo]].
> **[[Golang/00 - Index|Golang]]** — every Go server you write runs on a box whose *users, ports and permissions* are defined in [[24 - Users and Groups in Linux]] and [[25 - Linux Permissions - chmod, chown, stat and Special Bits]].

#linux/index
