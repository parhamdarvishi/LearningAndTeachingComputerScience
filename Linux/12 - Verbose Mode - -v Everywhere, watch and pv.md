---
title: Verbose Mode - -v Everywhere, watch and pv
chapter: 12
section: Streams, Redirection and Feedback
tags:
  - linux
  - verbose
  - debugging
  - pv
  - progress
created: 2026-11-27
---

> [!abstract] Chapter 12 — Streams, Redirection and Feedback
> **`-v` means "tell me what you are doing".** Almost every GNU tool honours it (`cp -v`, `rm -v`, `mv -v`, `tar -v`, `chmod -v`, `useradd -v`…), many accept `-vv`/`-vvv` for more, and the ones that do not were built to be quiet on purpose (`grep -q`, `tar -x`). This chapter is the flag-by-flag reference, the **where do verbose messages go** question (it is `stderr`), and the tools that give you *progress* rather than *names*: `pv`, `watch`, `--progress`.

# 12 — `-v`, verbose mode

## 1. What `-v` actually prints

| Command | `-v` prints | Goes to |
| ------- | ----------- | ------- |
| `cp -v a.txt b.txt` | `'a.txt' -> 'b.txt'` | **stdout** (GNU) |
| `mv -v a.txt c.txt` | `renamed 'a.txt' -> 'c.txt'` | **stdout** |
| `rm -v x` | `removed 'x'` | **stdout** |
| `mkdir -v d` | `mkdir: created directory 'd'` | **stderr** |
| `rmdir -v d` | `rmdir: removing directory, 'd'` | **stderr** |
| `chmod -v 644 f` | `mode of 'f' changed from 0666 (rw-rw-rw-) to 0644 (rw-r--r--)` | **stdout** |
| `chown -v u f` | `changed ownership of 'f' from root:root to u:u` | **stdout** |
| `tar -cvf a.tar dir/` | every path added | **stderr** |
| `tar -xvf a.tar` | every path extracted | **stderr** |
| `ln -v` | `'t' -> 'x'` | **stdout** |
| `gzip -v` / `-kv` | `app.log:  66.8% -- replaced with app.log.gz` | **stderr** |
| `useradd -v` / `usermod -v` | a summary of what changed | **stdout** |
| `install -v` | each file installed | **stdout** |
| `rsync -v` / `-vv` | file list / an itemised log | **stdout** |
| `ssh -v` / `-vvv` | negotiation details | **stderr** |
| `curl -v` | request + response headers, TLS handshake | **stderr** |
| `grep -v` | ⚠️ **something else entirely** — `-v` = *invert match* | — |

> [!danger] `grep -v` is not "verbose"
> In `grep`, `-v` means **"select non-matching lines"**. `grep -v ERROR app.log` prints every line *without* `ERROR`. There is no verbose mode for `grep`; use `grep --line-buffered -H -n` when you want context, and never add `-v` "for more detail".
> Same class of trap: `-f`/`-i`/`-n`/`-r` mean **different things in different programs** — always check `man <cmd>` (chapter 02) instead of assuming.

## 2. Where do the messages go? (stdout vs stderr)

This matters because of chapter 11:

```bash
cp -v *.txt /backup/ > copied.log            # names → log    (GNU: stdout)
cp -v *.txt /backup/ 2> copied.log           # nothing in the log for mkdir/rmdir-style tools
tar -cvf a.tar dir/ > a.log                  # ⚠️ EMPTY — tar writes the list to stderr
tar -cvf a.tar dir/ 2> a.log                 # ✅ the file list
dpkg -L pkg > pkg-files.txt; find / -type f 2>/dev/null > all.txt
```

| Safest habit | Command |
| ------------ | ------- |
| capture **everything** a command says | `cmd > out.log 2>&1` |
| record what was deleted | `rm -v files 2>&1 \| tee deleted.log` |
| keep the list *and* the result clean | `tar -cvf a.tar d/ 2> tar.log` |

> [!tip] The verbose + dry-run pair
> Verbose tells you what happened; **dry-run** tells you what *would* happen. Prefer dry-run *first* on anything destructive:
> ```bash
> rsync -avn src/ dst/      # -n  = dry run, -v = show the plan
> apt install -s pkg        # -s  = simulate
> mv -v --dry-run?          # ⚠️ coreutils `mv` has no --dry-run — use `rsync -avn` or `echo mv …`
> ```
> In scripts, `set -x` (xtrace) is the shell's own `-v`: it echoes every command *after* expansion to stderr — the single best debugging switch in bash.
> ```bash
> bash -x deploy.sh          # or  set -x  inside the script
> ```

## 3. `-v` vs `-q` vs the exit code

| Need | Flag | Example |
| ---- | ---- | ------- |
| silence (scripts, cron) | `-q`, `-s`, `--quiet` | `curl -sS …`, `apt-get -qq update` |
| the normal answer | *(no flag)* | `grep pattern file` |
| a per-item trace | `-v` | `cp -v`, `rm -v` |
| a protocol trace | `-vv`, `-vvv` | `ssh -vvv user@host` |
| the truth for machines | **exit code** | `if grep -q x f; then …` |

> [!warning] Verbose is not verification
> `rm -rv build/ | wc -l` looks like proof of what was deleted — but the list is printed *as* `rm` walks the tree, and a failure mid-way leaves a partial list. The exit status (`$?`) and the **absence of the directory afterwards** are the proof. Verbose output is for humans and logs; exit codes are for logic.

## 4. When there is no `-v`: progress tools

Copying 4 GB with no output is the worst user experience in the shell. Three ways to fix it:

### `--progress` (built in)

```bash
rsync -a --info=progress2 big/ /backup/big/     # one moving percentage line
cp --version >/dev/null 2>&1                    # GNU cp has no progress…
dd if=disk.img of=/dev/sdb bs=4M status=progress  # …but dd does
curl -# -O https://example.com/big.iso          # curl's own bar
wget --progress=bar:force:noscroll -O big.iso URL
```

### `pv` — pipe viewer

`pv` sits **between** the pipes from chapter 11 and draws a transfer bar on stderr, so it never pollutes the data on stdout:

```bash
sudo apt install pv
pv big.iso > /dev/null                          # how fast can the disk read?
tar cf - project/ | pv | gzip > project.tgz     # see the bytes flow through
pv -s "$(stat -c %s big.iso)" big.iso > /dev/null   # known total → percentage + ETA
dd if=disk.img | pv | dd of=/dev/sdb bs=4M      # a copy with a real progress bar
```

| `pv` flag | Effect |
| --------- | ------ |
| `-s SIZE` | total size → % and ETA |
| `-l` | count **lines** instead of bytes |
| `-t` / `-e` / `-r` | elapsed time / ETA / rate |
| `-b` | bytes counter (the default) |
| `-N name` | label, when several `pv`s run at once |

### `watch` — poll something that has no progress bar

```bash
watch -n1 'du -sh /backup/big'                 # how much has landed
watch -n1 'ls -l backup.tar'                   # is the file still growing?
```

> [!example] The three-line answer to "is it still working?"
> ```bash
> pid=$(pgrep -n rsync); watch -n1 "ps -o etime,%cpu,cmd -p $pid"
> watch -n1 'du -sh /backup/big'
> tail -f /var/log/syslog | grep -i 'io error'   # ← the only thing that matters
> ```
> `tail -f` ([[13 - less, head and tail]]) is the fourth tool: **verbose forever**, streaming new lines as they appear.

## 5. Making `-v` the default for yourself

```bash
# ~/.bashrc — verbose by default, but only in the interactive shell
alias cp='cp -iv'      # ask + tell
alias mv='mv -iv'
alias rm='rm -iv'      # (still only a speed bump — see chapter 06)

# for scripts, be explicit instead of relying on aliases:
set -x                 # trace every command
set -euo pipefail      # fail fast, no empty variables, honest pipelines
```

> [!success] Recap
> `-v` = "tell me what you did", usually on **stdout**, sometimes **stderr** (`tar`, `mkdir`, `gzip`), more detail with `-vv`/`-vvv`, and **never** on `grep` (there it inverts the match). Pair it with `-n`/`-s` dry runs, check `$?` instead of the log, and when a command has no verbose mode at all, use `pv`, `--progress`, `watch` or `tail -f`.

---

**Prev:** [[11 - Input Output Streams and Redirection]] · **Index:** [[00 - Index]] · **Next:** [[13 - less, head and tail]]

#linux/shell/verbose

