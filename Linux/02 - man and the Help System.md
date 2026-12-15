---
title: man and the Help System
chapter: 2
section: Orientation
tags:
  - linux
  - man
  - documentation
  - tldr
created: 2026-11-27
---

> [!abstract] Chapter 02 — Orientation
> **`man`** is the offline manual: one page per command, written in `groff` and rendered by `less`. Learn the **8 sections** (a `passwd` can be a file *or* a command), the four ways to **search inside** a page, how to read a **SYNOPSIS** (`[ ]`, `...`, `|`), and the honest limits of a manual that documents *behaviour* but not *intent* — which is what `tldr`, `--help` and `apropos` are for.

# 02 — man and the Help System

## 1. What `man` is

`man` = **manual**. Every installed package ships its documentation under `/usr/share/man/man<1-9>/<name>.<section>.gz`. `man ls` decompresses `man1/ls.1.gz`, pipes `groff` output through a pager (usually `less`), and hands you the page.

```bash
man ls                 # the page for ls
man 5 passwd           # section 5 = file formats → the /etc/passwd FILE
man 1 passwd           # section 1 = commands    → the passwd COMMAND
man ls | col -b > ls.txt   # save a page as plain text (col -b removes bold/underline)
```

| Where the pages live | Contents |
| -------------------- | -------- |
| `/usr/share/man/man1/` … `man9/` | compressed sources (`ls.1.gz`) |
| `/usr/share/man/man1/ls.1.gz` | `zcat`-able groff source, not plain text |
| `/usr/local/share/man/` | pages for software you compiled yourself |
| `$MANPATH`, `~/.manpath` | your own additions / overrides |
| `man -w ls` | prints the **absolute path** of the page that would be shown |
| `man -a printf` | shows **all** pages named `printf` (shell builtin + coreutils + printf(3)) in order |

## 2. The eight sections — why `man 5 passwd` matters

| # | Section | Contains | Example page |
| :-: | ------- | -------- | ------------ |
| 1 | **User commands** | the binaries on your `PATH` | `ls`, `cp`, `rm` |
| 2 | **System calls** | the kernel API (C) | `open`, `fork` |
| 3 | **Library functions** | libc and other libraries | `printf`, `malloc` |
| 4 | **Special files** | device nodes in `/dev` | `null`, `zero` |
| 5 | **File formats** | the *files* on disk and their syntax | `passwd`, `fstab`, `crontab` |
| 6 | **Games** | historical | — |
| 7 | **Miscellaneous** | conventions, protocols | `man-pages`, `ipv6` |
| 8 | **System administration** | root-only tools | `mount`, `iptables` |

> [!tip] When two pages share a name
> `man passwd` shows section 1 by default (the *first* match in section order). If you want the file format, say so: `man 5 passwd`. Same story for `printf` (1 vs 3) and `crontab` (1 vs 5). `man -a <name>` walks every match.

> [!info] The anatomy of a page
> `NAME` (one line — what it is) → `SYNOPSIS` (how to call it) → `DESCRIPTION` (the long explanation) → `OPTIONS` (every flag) → `FILES` → `EXAMPLES` *(not every page has this!)* → `EXIT STATUS` → `SEE ALSO` → `BUGS` / `AUTHOR`.
> Read `EXIT STATUS` before writing a script: that is where `grep` tells you that `1` means "no match" and `2` means "error", which is exactly what `if grep -q …` depends on.

## 3. Navigating a page

`man` opens the page in `less`, so **every `less` key works** (see [[13 - less, head and tail]]):

| Key | Action |
| --- | ------ |
| `Space` / `b` | page down / page up |
| `↓` / `↑` or `j` / `k` | line down / up |
| `/pattern` then `Enter` | search forward inside the page |
| `n` / `N` | next / previous match |
| `g` / `G` | top / bottom of the page |
| `h` | help for the pager itself |
| `q` | quit |

> [!warning] `man` inside `man`
> If a page mentions another command you can type `:man <name>` inside `less` (modern `less`) or just quit with `q` and start a new `man`. Do not leave a trail of forgotten terminals.

## 4. Searching: `apropos`, `whatis`, `-k`, `-K`

```bash
whatis ls                 # ls (1) - list directory contents
apropos -s 1 copy         # every section-1 page whose NAME line mentions "copy"
man -k copy               # exactly the same as apropos
man -k '^cp$'             # anchored regex → only "cp"
man -K 'HISTTIMEFORMAT'   # full-text search inside EVERY page (slow, use rarely)
```

| Tool | Searches | Speed | Use it when |
| ---- | -------- | ----- | ----------- |
| `whatis name` | the `NAME` line only | instant | you know the command's name |
| `apropos word` / `man -k` | the **NAME** lines (index) | instant after `mandb` | you know the *verb* but not the command |
| `man -K word` | the **whole text** of every page | minutes | last resort |
| `man -f name` | same as `whatis` | instant | ambiguity check |

> [!warning] `apropos: nothing appropriate`
> The keyword index is the `mandb` database. On a minimal container image it is empty or missing. Fix it with `sudo mandb` (root), then `apropos` works. On containers you may first need `apt install man-db manpages`.

## 5. Reading the SYNOPSIS like a grammar

```text
cp [OPTION]... [-T] SOURCE DEST
cp [OPTION]... SOURCE... DIRECTORY
cp [OPTION]... -t DIRECTORY SOURCE...
```

| Notation | Means | Example reading |
| -------- | ----- | --------------- |
| `[ ]` | optional | `[-T]` may be omitted |
| `...` | repeatable | `SOURCE...` = one or more sources |
| `\|` | either / or | `-i \| -n` — pick one |
| **UPPERCASE** | an argument *you* supply | `SOURCE` = a path |
| **`-x`** | a literal flag | type `-x` |
| `(bold)` in real pages | type it literally | `cp` |

> [!example] Translate a synopsis to a sentence
> `cp [OPTION]... SOURCE... DIRECTORY` reads as: *"copy one or more sources into a directory; any options may appear anywhere before the sources."*
> That is exactly why `cp a.txt b.txt /tmp/` works but `cp a.txt b.txt` (two files, no directory) is an **error**: `cp: target 'b.txt' is not a directory`.

## 6. When `man` is not enough

`man` documents *what a flag does*. It does not answer *"how do I do the thing I want"*. Four faster tools:

| Tool | Example | Answers |
| ---- | ------- | ------- |
| `--help` | `cp --help` | the short option list, right in the terminal |
| `tldr` | `tldr tar` | 5 community examples — best for "I forgot the flags" |
| `help` | `help cd` | **shell builtins** (`cd`, `alias`, `history`) that have no binary and no `man` page on some distros |
| the web | [man7.org](https://man7.org/linux/man-pages/), [ss64.com](https://ss64.com/), [explainshell.com](https://explainshell.com/) | POSIX wording, and "explain this whole command line" |

```bash
sudo apt install tldr && tldr -u      # install + refresh the cache
tldr find                             # examples, not options
type cd && help cd                    # builtins: `man cd` may hit nothing
cp --help | head -5                   # always available, even in tiny containers
```

> [!tip] `man` has no `-h` and that is not a bug
> `man -h` prints the *man* usage line — it is not a help flag for the page you wanted. Use `man man` once, then trust `--help` and `tldr` for day-to-day work and read `man` when you need the exact semantics.

> [!info] `man` for config files is the hidden superpower
> `man 5 fstab` (mount options), `man 5 crontab` (the five fields), `man 5 sshd_config` (every server directive), `man 5 passwd` (the seven `:` fields in [[24 - Users and Groups in Linux]]), `man 5 sudoers`, `man 7 signal`, `man 5 proc` (everything in [[04 - proc - meminfo and cpuinfo]]).
> Half of "advanced Linux" is remembering that the file format has a manual page too.

> [!success] Recap
> `man <cmd>` for behaviour, `man <section> <name>` for the ambiguous cases, `/word` inside the pager to search, `apropos`/`man -k` to *find* the command, `--help` + `tldr` for the 30-second answer, and `man 5 …` for every config file you will ever edit.

---

**Prev:** [[01 - Hostname and Static vs Dynamic IP]] · **Index:** [[00 - Index]] · **Next:** [[03 - watch and wc]]

#linux/manual/man
