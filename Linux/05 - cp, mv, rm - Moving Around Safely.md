---
title: cp, mv, rm - Moving Around Safely
chapter: 5
section: Files, Archives and the Tree
tags:
  - linux
  - cp
  - mv
  - rm
  - coreutils
created: 2026-11-27
---

> [!abstract] Chapter 05 — Files, Archives and the Tree
> The three commands that change the filesystem, and the mental model behind them. `cp` **copies** (new inode, same bytes), `mv` **renames or relocates** (the inode usually stays the same — which is why it is atomic and instant), `rm` **unlinks** the name and only frees the blocks when the last link is gone. Once that inode model is clear, the flags stop being magic: `-i`, `-f`, `-n`, `-r`, `-u`, `-a`, `-t`, `-v`.

# 05 — `cp`, `mv`, `rm`

## 1. One filesystem, three verbs

```text
                    a.txt ──────────┐
                                     ▼
   directory entry  ──►  inode 42 ──►  data blocks  ("hello")
   (name + inum)
```

| Command | What happens to the inode | Effect on data | Speed |
| ------- | ------------------------- | -------------- | ----- |
| `cp a.txt b.txt` | a **new inode** is allocated for `b.txt` | data is duplicated | bytes copied |
| `mv a.txt b.txt` (same fs) | **the same inode**, directory entry renamed | nothing moves | instant, atomic |
| `mv a.txt /other/fs/` | a copy is made, then the original is unlinked | bytes are copied | slow |
| `rm a.txt` | **the link count drops**; at 0 the inode and blocks are freed | data becomes reusable space | instant |

> [!info] Two consequences that explain everything else
> 1. **`mv` inside one filesystem never loses data on a power cut** — it is a rename. `mv` across filesystems is a copy + delete, so it *can* be interrupted half-way (that is why `rsync` exists for big moves).
> 2. **`rm` does not shred.** The blocks are just marked free; nothing is overwritten. "Recovery after `rm`" means "stop writing to the disk **now**" — see [[06 - rm, -i and -f - How Never to Delete by Accident]] and the `trash-put` habit.

> [!tip] Hard links vs soft links in one line
> `ln a.txt hard.txt` → a second **name for inode 42** (`ls -l` shows link count `2`); deleting `a.txt` leaves the data reachable through `hard.txt`. `ln -s a.txt soft.txt` → a tiny file *containing the string* `a.txt`; delete `a.txt` and `soft.txt` dangles (red in `ls --color`).

## 2. `cp` — copy

```text
cp [OPTION]... [-T] SOURCE DEST
cp [OPTION]... SOURCE... DIRECTORY
cp [OPTION]... -t DIRECTORY SOURCE...
```

```bash
cp report.txt report.bak            # file → new file
cp report.txt docs/                 # file → existing directory (keeps the name)
cp a.txt b.txt docs/                # several files → directory
cp -t docs/ a.txt b.txt             # same, "target first" form (safe with -exec)
cp -r project project-backup        # directory → directory (see chapter 07)
```

| Option | Meaning | Use it when |
| ------ | ------- | ----------- |
| `-i` | **interactive** — ask before overwriting | the safe default |
| `-n` | **no-clobber** — never overwrite | idempotent scripts |
| `-f` | force (unlink the destination if it cannot be opened) | *not* "always overwrite silently" |
| `-u` / `--update` | copy only if the source is **newer** (or the dest is missing) | incremental copies |
| `-r` / `-R` | recursive, for directories | chapter 07 |
| `-a` | **archive** = `-dR --preserve=all` (mode, owner, timestamps, links, xattrs) | backups |
| `-p` | preserve mode, ownership, timestamps | "keep it looking the same" |
| `-v` | **verbose** — print every copy | chapter 12 |
| `-l` | **hard-link** instead of copying the bytes | deduplicating snapshots |
| `--reflink=auto` | copy-on-write clone where the fs supports it (btrfs, xfs) | instant large copies |
| `-T` | treat `DEST` as a **file**, never as a directory | "copy *as* this name" |

> [!warning] The destination-directory trap
> `cp a.txt b.txt` with **two** plain files: `cp` writes `a.txt` *over* `b.txt`. There is no warning unless `b.txt` is newer or read-only, and no undo. Every "I destroyed my config" story starts here.
> Defences, in increasing order of strength: `alias cp='cp -i'`, `cp -n`, or `cp --no-clobber` in scripts.

> [!example] `cp` with and without `-i`, in one shell
> ```bash
> echo hello > a.txt; echo important > b.txt
> printf 'n\n' | cp -i a.txt b.txt       # cp: overwrite 'b.txt'?   → we answer n
> cat b.txt                              # important      ← survived
> printf 'y\n' | cp -i a.txt b.txt       # cp: overwrite 'b.txt'?   → we answer y
> cat b.txt                              # hello          ← gone
> ```

> [!danger] `cp` quietly removes the `+x` bit and the owner
> A plain `cp` creates the file with **your** identity and **your** `umask`, so a copied setuid binary loses its `s` bit and a copied script may lose `+x`. Use `cp -p` (or `-a`) when the copy must behave like the original — this is the #1 reason a "copied" systemd unit or script stops running. See [[25 - Linux Permissions - chmod, chown, stat and Special Bits]].

## 3. `mv` — move or rename

```text
mv [OPTION]... [-T] SOURCE DEST
mv [OPTION]... SOURCE... DIRECTORY
mv [OPTION]... -t DIRECTORY SOURCE...
```

```bash
mv notes.txt notes-2026.txt        # rename in place
mv notes.txt archive/              # move into a directory
mv archive/ old-archive            # rename a directory — instant, same inode
mv -v *.log /mnt/backup/logs/      # move many, and say so
```

| Option | Meaning | Note |
| ------ | ------- | ---- |
| `-i` | ask before overwriting | last one wins in `-i -f` |
| `-f` | force: overwrite without asking | **`-f` wins over `-i`** |
| `-n` | never overwrite an existing file | **`-n` wins over everything** |
| `-v` | print `renamed 'a' -> 'b'` | real output below |
| `-t DIR` | target directory first | `mv -t /tmp a b c` |
| `-u` | only if newer / missing | incremental moves |
| `-T` | treat destination as a file, not a directory | `mv -T dir1 dir2` fails if `dir2` exists and is non-empty |

> [!example] Real output — `mv -v` and `mv -i`
> ```bash
> ls > list.txt
> mv -v list.txt report.txt
> # renamed 'list.txt' -> 'report.txt'
>
> echo other > report.txt
> printf 'n\n' | mv -i sample.txt report.txt
> # mv: overwrite 'report.txt'?
> ls sample.txt report.txt        # both still there
> sample.txt  report.txt
> ```

> [!warning] `mv` is *not* a backup, and `mv dir/* target/` hides dotfiles
> - `mv important.txt /tmp/` is a delete from the user's point of view; if the move crosses filesystems and the disk fills, `mv` leaves a **partial** file behind.
> - Glob expansion skips **dotfiles**: `mv src/* dst/` moves `a.txt` but not `.env` / `.gitignore`. Use `mv src/. dst/` or `rsync -a src/ dst/` when hidden files matter.

## 4. `rm` — remove

On its own `rm` is the safest of the three to *understand* and the most dangerous to *use*:

| Option | Meaning |
| ------ | ------- |
| *(none)* | remove **files**; refuses directories |
| `-i` | ask for **every** file (including inside directories!) |
| `-f` | **force**: ignore missing files, never prompt, ignore `-i` |
| `-r` / `-R` | recursive — descend into directories |
| `-d` | remove **empty** directories (like `rmdir`) |
| `-v` | print `removed 'x'` for each item |
| `--one-file-system` | with `-r`: do not cross into mounted filesystems |

```bash
rm report.bak               # one file
rm a.txt b.txt *.log        # several files / a glob
rm -r old-project/          # the whole tree
rm -rf build/               # the whole tree, no questions
rmdir empty-dir             # only if empty (fails otherwise — a safety feature)
```

> [!danger] `rm` has no basket, no undo, and no "are you sure" by default
> The three lines that destroy a career are `rm -rf /`, `rm -rf *` run in the wrong directory, and `rm -rf $DIR/*` where `$DIR` was empty. The complete defence list — `-i`, `-I`, aliases, `trash-put`, `chattr +i` and the "move instead of delete" habit — is the whole next chapter: [[06 - rm, -i and -f - How Never to Delete by Accident]].

## 5. The safety kit in one table

| You want | Command | Why |
| -------- | ------- | --- |
| default protection for your user | `alias rm='rm -i'`, `alias cp='cp -i'`, `alias mv='mv -i'` | one keystroke between you and a mistake |
| protection **inside scripts** | `rm -I` or an interactive-only alias with a function guard | see chapter 06 |
| recoverable delete | `trash-put file` | the file goes to `~/.local/share/Trash` |
| archive instead of delete | `mv old/ ~/trash/2026-11-27-old/` | the habit that saves you |
| a protected file | `sudo chattr +i file` | even `rm -f` fails |

> [!success] Recap
> `cp` duplicates (new inode), `mv` renames (same inode, atomic on one filesystem), `rm` unlinks (and does not shred). `cp`'s silent overwrite and `rm`'s silence about directories are the two real dangers; `-i`, `-n`, `-p`/`-a` and a `trash` habit neutralise both.

---

**Prev:** [[04 - proc - meminfo and cpuinfo]] · **Index:** [[00 - Index]] · **Next:** [[06 - rm, -i and -f - How Never to Delete by Accident]]

#linux/files/copy-move-delete
