---
title: vi and vim
chapter: 19
section: The Editor
tags:
  - linux
  - vim
  - vi
  - editor
created: 2026-11-27
---

> [!abstract] Chapter 19 — The Editor
> `vi` is on **every** Linux box, including a 20 MB container where nothing else exists. It is a **modal** editor: the same keys mean different things in *normal*, *insert*, *visual* and *command* mode — which is why it feels hostile for ten minutes and then saves you hours. This chapter gives the four modes, the 30 commands that cover 95 % of work, the **history** (`undo`, `:earlier`, `/` search history), the `vimrc` that makes it civilised, and the exit path from the classic trap.

# 19 — `vi` / `vim`

## 1. Four modes, one editor

```text
                  i  a  o  I  A  O
   ┌────────────┐ ───────────────▶ ┌────────────────┐
   │   NORMAL   │                  │     INSERT     │
   │ (default)  │ ◀─────────────── │  (typing text) │
   └────────────┘        Esc       └────────────────┘
      │      │
  v V Ctrl-V  │ :
      ▼       ▼
 ┌─────────┐ ┌───────────┐
 │ VISUAL  │ │  COMMAND  │   :w  :q  :wq  :q!  :s///  :%s///g
 │ select  │ │  (ex)     │   :e  :set  :!cmd  :earlier
 └─────────┘ └───────────┘
```

| Mode | You are there to… | Enter with | Leave with |
| ---- | ----------------- | ---------- | ---------- |
| **normal** | move, delete, copy, paste | `Esc` | `i a o …` or `:` |
| **insert** | type text | `i`, `a`, `o`, `I`, `A`, `O` | `Esc` |
| **visual** | select text | `v` (char), `V` (line), `Ctrl-V` (block) | `Esc` |
| **command** (ex) | save, quit, substitute, run a shell | `:` | `Enter` |

> [!danger] The "I am stuck in vim" escape sequence
> 1. Press **`Esc`** (twice, to be sure you are in normal mode).
> 2. Type **`:q!`** and `Enter` — quit **without** saving.
> 3. If it says *"No write since last change"* you typed `:q` — that is what `!` is for.
> 4. `:wq` (or `ZZ` in normal mode) saves **and** quits; `:x` is the same thing.
> Nothing you typed before `Esc` is lost until you quit without writing — so the safe move is always `Esc`, look, then decide.

## 2. The 30 commands that cover 95 % of work

### Moving (normal mode)

| Key | Moves |
| --- | ----- |
| `h j k l` | left, down, up, right |
| `w` / `b` | next / previous **word** |
| `0` / `^` / `$` | start of line / first non-blank / end of line |
| `gg` / `G` | first / last line |
| `42G` or `:42` | line 42 |
| `Ctrl-d` / `Ctrl-u` | half page down / up |
| `%` | jump to the matching bracket |
| `{` / `}` | previous / next paragraph (blank-line block) |

### Editing

| Key | Action |
| --- | ------ |
| `i` / `a` | insert before / after the cursor |
| `I` / `A` | insert at line start / line end |
| `o` / `O` | open a new line below / above |
| `x` / `X` | delete char under / before the cursor |
| `dd` / `5dd` | delete line / five lines |
| `dw` / `d$` | delete word / to end of line |
| `yy` / `5yy` | yank (copy) line / five lines |
| `p` / `P` | paste after / before |
| `u` / `Ctrl-r` | **undo** / **redo** |
| `.` | **repeat the last change** — the best key in vim |
| `r` / `R` | replace one char / replace mode |
| `cw` | change word (delete + insert) |
| `>>` / `<<` | indent / unindent line |
| `J` | join the next line |
| `~` | toggle case of one char |
| `guu` / `gUU` | whole line lower / UPPER |
| `>>` with visual | indent a selection |

> [!tip] `[count] + [operator] + [motion]` is the whole language
> `3dd` = delete 3 lines, `d2w` = delete 2 words, `y$` = copy to end of line, `caw` = change a word, `5>>` = indent 5 lines, `d}` = delete to the next paragraph. Learn the pattern, not the commands: **count · verb · target**.
> And `.` repeats the last change anywhere — fix a typo once, then `n` (next match) and `.` (repeat) through a hundred lines.

## 3. Search, replace, and command mode

| Command | Does |
| ------- | ---- |
| `/word` `Enter` | search forward (`n` next, `N` previous) |
| `?word` `Enter` | search backward |
| `*` | search for the word under the cursor |
| `:s/old/new/` | replace first occurrence on this **line** |
| `:%s/old/new/g` | replace **every** occurrence in the file |
| `:%s/old/new/gc` | …and **confirm** each one |
| `:1,20s/old/new/g` | only lines 1–20 |
| `:'<,'>s/old/new/g` | only the visual selection |
| `:w` / `:w file` | save / save as |
| `:q` / `:q!` / `:wq` / `:x` / `ZZ` | quit / force quit / write+quit |
| `:e!` | reload the file, discarding changes |
| `:set nu` / `:set nonu` | line numbers on / off |
| `:set ff=unix` | convert CRLF → LF (chapter 17) |
| `:!cmd` | run a shell command |
| `:r !cmd` | **insert** the command's output below the cursor |

```text
:%s/http:\/\//https:\/\//g        ← escape the slashes, or use another delimiter
:%s#http://#https://#g            ← same thing, readable
```

## 4. History — the part the source material asks about

`vim` has **six** histories, and they are what makes it a session, not a scratchpad.

| History | Where | How to use it |
| ------- | ----- | ------------- |
| **undo tree** | `u`, `Ctrl-r` | `u` back, `Ctrl-r` forward |
| **time travel** | `:earlier 10m`, `:later 30s`, `:earlier 5` | jump to the file as it was ten minutes / five changes ago |
| **persistent undo** | `set undofile` | undo survives closing the file (`~/.vim/undodir`) |
| **search history** | `/` then `↑`/`↓` | re-use previous patterns |
| **command history** | `:` then `↑` → `q:` | `q:` opens a buffer of all past `:` commands — edit and re-run one |
| **registers** | `"1p`, `":0p` | the yank/delete history, one register per `dd` |
| **`viminfo` / `shada`** | `~/.viminfo`, `~/.local/state/nvim/shada` | marks, registers and history across sessions |

```vim
" the three lines that make history actually useful
set undofile                 " persistent undo
set undodir=~/.vim/undodir   " …stored here (mkdir it once)
set viminfo='100,<100,s10,h  " remember 100 files, 100 lines of registers
```

> [!warning] The swap file is your safety net, not a nuisance
> `E325: ATTENTION — Found a swap file` means vim is **still editing** that file somewhere (or crashed). Do **not** delete `.file.swp` blindly. Options offered are `Open Read-Only`, `Edit anyway`, `Recover`, `Quit`. Choose **`R`ecover**, then `:w`, then delete the swap file. That is how you get your unsaved work back after an SSH drop — the crash recovery chapter of every "vim saved me" story.

## 5. A `.vimrc` that is worth typing

```vim
set nocompatible            " vi compatibility OFF — this must be first
syntax on
set number relativenumber   " absolute + relative line numbers (jump with 5j)
set mouse=a                 " scroll and click in a terminal
set smartcase ignorecase    " /error finds Error too, /Error is exact
set incsearch hlsearch      " search as you type, highlight all hits
set expandtab tabstop=4 shiftwidth=4   " spaces, 4 wide
set autoindent
set wrap linebreak
set undofile                " history across sessions
set clipboard=unnamedplus   " yank to the system clipboard (needs vim-gtk/vim-x11)
set backspace=indent,eol,start
set wildmenu                " tab-completion for :commands and files
```

| The `vi`-vs-`vim` question | |
| --------------------------- | --- |
| `/usr/bin/vi` on Debian/Ubuntu | often a symlink to `vim.basic` (or to `nvi` on some BSDs) |
| `vim.tiny` | the minimal build: no syntax highlight, no `+clipboard`, no `:earlier` |
| `sudo apt install vim` | the full-ish build; `vim-nox` or `vim-gtk3` add `+python3`, `+clipboard` |
| "`vi` is not `vim` on my server" | `update-alternatives --config vi`, or just run `vim` explicitly |
| `:help` | the **complete** manual — `:help :earlier`, `:help registers`, `:help undofile` |

> [!success] Recap
> Four modes (`Esc` is home), **count · verb · target** (`3dd`, `d2w`, `%s/a/b/gc`), `.` to repeat, `u` / `Ctrl-r` to undo, `:earlier 10m` to travel, `:wq` / `:q!` to leave, and a `.vimrc` with `nocompatible`, `number`, `expandtab`, `undofile`. Recover from `E325` with **`Recover`**, never by deleting the swap file first.

---

**Prev:** [[18 - grep and Regular Expressions]] · **Index:** [[00 - Index]] · **Next:** [[20 - Compression vs Archiving - gzip, bzip2, xz, zip, 7z, tar]]

#linux/editor/vim

