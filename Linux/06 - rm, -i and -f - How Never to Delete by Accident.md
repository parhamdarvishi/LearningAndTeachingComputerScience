---
title: rm, -i and -f - How Never to Delete by Accident
chapter: 6
section: Files, Archives and the Tree
tags:
  - linux
  - rm
  - safety
  - alias
  - trash
created: 2026-11-27
---

> [!abstract] Chapter 06 — Files, Archives and the Tree
> `-i` asks, `-f` forces — and **`-rf` is a loaded gun with the safety off**. This chapter maps every combination (`-i`, `-I`, `-f`, `-v`, `-rf`), proves with real output that **`rm -i` does not save you inside a directory**, shows why `alias rm='rm -r -f'` is the worst idea in this folder (wanting an *alias so that moving a file prevents permanent deletion*), and then builds the real defence: a `trash-put` basket, `mv` instead of `rm`, `chattr +i` for files that must never die, and the "safe delete function" that works even when aliases are off.

# 06 — `-i`, `-f` and never deleting by accident

## 1. The flags, precisely

| Flag | Prompts? | On a missing file | On a directory | On a write-protected file |
| ---- | -------- | ----------------- | -------------- | ------------------------- |
| `rm file` | no | error, exit 1 | `cannot remove … Is a directory` | removed (with a prompt only if `-i`) |
| `rm -i file` | **yes** | error (prompt never shown) | refuses without `-r` | **prompts** |
| `rm -f file` | **never** | silent, exit 0 | refuses without `-r` | removed silently |
| `rm -r dir` | no | — | **whole tree removed** | removed |
| `rm -ri dir` | **every single entry** | — | asks per file *and* per directory | prompts |
| `rm -rf dir` | **never** | silent | whole tree, no questions | removed silently |
| `rm -I …` | once, if > 3 files | silent | refuses without `-r` | — |

> [!quote] The only sentence you need
> **`-f` overrides `-i`.** `rm -i -f x` behaves exactly like `rm -f x`: no prompt. So an alias of `rm -rf` cannot be made safe by *adding* `-i` — the order does not matter, `-f` wins (with GNU coreutils, the *last* `-i`/`-f` on the command line wins; `-rf` is a single word, so `-f` is inescapably last).

```bash
rm -i -f keep.txt      # identical to:  rm -f keep.txt   → no prompt, file gone
```

## 2. Proof that `-i` is not a seatbelt

> [!example] Two real runs (Ubuntu 24.04, GNU coreutils)
> ```bash
> # 1. A single file: the prompt appears and 'n' saves it
> touch keep.txt
> printf 'n\n' | rm -i keep.txt
> # rm: remove regular empty file 'keep.txt'?
> ls keep.txt
> keep.txt                       ← saved
>
> # 2. A directory: the prompt is drowned by a flood of lines — and the answer runs out
> mkdir -p logs/2026/11 && touch logs/2026/11/a.log logs/2026/11/b.log
> printf 'n\n' | rm -ri logs
> # rm: descend into directory 'logs'?   ← one 'n' for HUNDREDS of questions
> ls -d logs
> logs                           ← saved only because our 'n' matched the first question
> ```

> [!danger] The interactive trap in real life
> You type `rm -ri old-project/`, the terminal asks forty questions, a `y` for a subdirectory **deletes everything inside it** without another question, and if you hold `y` (or your keyboard repeats) you have answered all of them. Interactive mode is a **speed bump**, not a guard rail. `-I` is the flag people actually mean:
> ```bash
> rm -I *.log      # prompts exactly ONCE: "remove 37 arguments?" — then deletes them all
> ```

| Flag | Better for | Because |
| ---- | ---------- | ------- |
| `-i` | one or two files you named yourself | the prompt is about *that* file |
| `-I` | globs (`rm -I *.log`, `rm -rI build/`) | one confirmation, then bulk work |
| `-f` | **scripts only**, on paths you generated | never on a path a human typed |

> [!warning] `rm` never prompts about directories
> `rm dir` fails with *"Is a directory"* — the good news. The moment you add `-r`, that protection is gone. There is no "recursive but careful" mode; that is exactly why production runbooks use a two-step: `ls -R dir` first, `rm -r dir` second — in **two separate commands**, never joined with `&&` to a path you did not just look at.

## 3. Anatomy of the disasters

| Command | What actually happened |
| ------- | ---------------------- |
| `rm -rf /` | modern `rm` refuses (`--preserve-root` is the default) — but `rm -rf /*` is **not** protected and expands to `/bin /boot /etc …` |
| `rm -rf $DIR/` where `DIR` is empty | becomes `rm -rf /` (protected) or `rm -rf *` in the wrong cwd |
| `rm -rf "$DIR/"` where `DIR=/home/me/src ` (trailing space) | deletes `/home/me/src` **and** arms a path with a trailing space |
| `rm -rf ~/project /etc/nginx` (stray space) | two targets: the project *and* nginx config |
| `cd` failed, script continues | `rm -rf build/*` runs in `$HOME` |
| `find . -name '*.log' -delete` with a missing `-name` | deletes everything |

> [!danger] The quoted star
> `rm -rf '*'` deletes a file literally named `*` (if it exists) and nothing else — the single quotes stop glob expansion. `rm -rf *` deletes **everything in the current directory**. One pair of quotes is the difference between nothing and everything:
> ```text
> $ rm -rf '*'; ls
> f1  f2  ...        ← still there (the glob never expanded)
> ```

> [!example] The three defensive idioms that work in every script
> ```bash
> # 1. fail early, never run rm on an empty variable
> : "${BUILD_DIR:?refusing to delete an empty path}"
> rm -rf -- "$BUILD_DIR"
>
> # 2. work on a path you just proved
> [ -d "$BUILD_DIR" ] && [ -n "$(ls -A "$BUILD_DIR")" ] && rm -rf -- "$BUILD_DIR"
>
> # 3. dry run first — print what would be deleted
> find . -name '*.tmp' -print          # look at the list…
> find . -name '*.tmp' -delete         # …then delete
> ```
> The `--` in `rm -rf -- "$dir"` says *"end of options"*, so a directory called `-rf` or `--no-preserve-root` can never be read as a flag.

## 4. `alias rm='rm -r -f'` — and why the opposite is what you want

The request in the source notes is the reflex every admin has: *"alias `rm -r -f` so moves prevent permanent deletion"*. Two problems with it, then the correct version.

| Version | Effect |
| ------- | ------ |
| `alias rm='rm -r -f'` | ⛔ **the worst option in the file**: every `rm x` now recursively force-deletes, `rm *.bak` becomes `rm -rf *.bak`, and one typo in a directory eats it whole. It makes the tool *more* destructive and removes the prompts. |
| `alias rm='rm -i'` | ✅ Good for a user's interactive shell: every delete asks. Weakness: does **not** apply inside directories (`-r`) and does **not** apply in scripts. |
| `alias mv='mv -i'` + the habit *"move to a trash folder instead of deleting"* | ✅✅ The real answer to "moving prevents permanent deletion": you never delete, you **relocate**. Nothing to recover, nothing to regret. |

> [!example] The habit: move, do not delete
> ```bash
> # ~/.bashrc — an undo-able "delete"
> mkdir -p ~/trash
> del() { mv -v -- "$@" ~/trash/; }          # a FUNCTION, not an alias
> alias d='del'
> ```
> ```bash
> $ touch old-config.yml
> $ del old-config.yml
> renamed 'old-config.yml' -> '/home/parham/trash/old-config.yml'
> ```
> Restoring is `mv ~/trash/old-config.yml .` — no `extundelete`, no panic. Empty the folder once a month, deliberately: `ls ~/trash` then `rm -r ~/trash/*`.

> [!tip] `trash-put` is the packaged version of the same idea
> ```bash
> sudo apt install trash-cli
> trash-put report.txt        # → ~/.local/share/Trash/files/
> trash-list                  # what is in the basket
> trash-restore               # interactive restore
> trash-empty 30              # empty everything older than 30 days
> ```
> It follows the XDG Trash spec, so desktop file managers see the same basket. `gio trash file` does the same thing without extra packages on GNOME-based systems.

> [!warning] An alias is not a policy
> Aliases live in the **interactive** shell only (`.bashrc`), and non-interactive bash has `expand_aliases` **off**. A `deploy.sh` that calls `rm -rf $DIR` will never see your alias. If a protection must hold for scripts, use a **function exported with `export -f`**, a wrapper script on `PATH`, or `-I`/`--`/`${VAR:?}` inside the script itself — as in §3.

```bash
# prove it yourself
bash -c 'alias rm="rm -i"; shopt expand_aliases'   # → expand_aliases  off
bash -c 'rm(){ command rm -i "$@"; }; touch z.txt; printf "n\n" | rm z.txt; ls z.txt'
# rm: remove regular empty file 'z.txt'?   →  z.txt   (a FUNCTION survives)
```

## 5. The last line of defence: make the file undeletable

`chattr +i` sets the **immutable** attribute on the inode. Not even `root` can `rm`, `mv` or append into it until the flag is cleared — which is what makes it the right tool for `/etc/shadow`-class files, backup markers, and "the file you must never lose on a Friday night".

```bash
sudo chattr +i important.conf     # lock
lsattr important.conf             # ----i---------e------- important.conf
sudo rm -f important.conf         # rm: cannot remove 'important.conf': Operation not permitted
sudo chattr -i important.conf     # unlock
sudo rm important.conf            # now it works
```

> [!warning] It depends on the filesystem, and on being root
> `chattr` needs an **ext4 / xfs / btrfs** filesystem and `CAP_LINUX_IMMUTABLE`. It returns `Operation not supported` on tmpfs and vfat, and `Operation not permitted` on **WSL / Windows drives** (`/mnt/c`) or for a normal user. Use it on real Linux disks, as root, and verify with `lsattr` before trusting it.
> Related attributes: `+a` (append-only — logs can be written to, never truncated), `+A` (no atime updates), `+s` (secure delete where supported).

## 6. The decision table

| Situation | Use |
| --------- | --- |
| "I think this is junk" | `trash-put x` **or** `mv x ~/trash/` |
| "I am sure, it is one file I named" | `rm -i x` |
| "delete this glob, I checked it" | `rm -I *.log` |
| "delete this build directory" | `ls -R build/` → `rm -r build/` (two commands) |
| "inside a script" | `rm -rf -- "${DIR:?}"`, never `$DIR/*` |
| "this must never be deleted" | `chattr +i` |
| "recover what I just deleted" | stop writing, unmount, `testdisk` / `extundelete` — and next time use `trash-put` |

> [!success] Recap
> `-f` beats `-i`; `-i` is useless for directories (which is why `-I` exists); `-rf` is a deliberate act, not a default. An alias `rm='rm -r -f'` is the trap, an alias `rm='rm -i'` is a speed bump, and **move-to-trash plus `chattr +i` for the untouchable file** is the actual safety system. Every script gets `${VAR:?}`, `--`, and a `-print` dry run before `-delete`.

---

**Prev:** [[05 - cp, mv, rm - Moving Around Safely]] · **Index:** [[00 - Index]] · **Next:** [[07 - Recursive Copy and Verify - cp -r, diff -r, rsync]]

#linux/files/safety


