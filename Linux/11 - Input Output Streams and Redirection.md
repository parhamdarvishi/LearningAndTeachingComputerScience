---
title: Input Output Streams and Redirection
chapter: 11
section: Streams, Redirection and Feedback
tags:
  - linux
  - streams
  - redirection
  - pipe
  - bash
created: 2026-11-27
---

> [!abstract] Chapter 11 — Streams, Redirection and Feedback
> Every process starts life with **three open files**: `0` stdin, `1` stdout, `2` stderr. `>` and `>>` are not "print to file" — they are `dup2()` calls that **repoint a file descriptor** before the program even starts. Once that model is in place, `> file 2>&1`, `&>`, `2>/dev/null`, `|`, `tee` and `exec 3<file` stop being syntax to memorise and become obvious.

# 11 — file descriptors `0`, `1`, `2`, and where they point

## 1. The three standard streams

```text
        ┌─────────────────────────── process ───────────────────────────┐
 fd 0   │  stdin   ← keyboard / pipe / file                             │
 fd 1   │  stdout  → terminal / pipe / file        (results)            │
 fd 2   │  stderr  → terminal / pipe / file        (errors, logs)       │
        └───────────────────────────────────────────────────────────────┘
```

| fd | Name | Default | Typical content |
| -: | ---- | ------- | --------------- |
| `0` | **stdin** | the terminal's keyboard | what `read`, `cat`, `grep` consume |
| `1` | **stdout** | the terminal (screen) | **the result** — what you want to keep |
| `2` | **stderr** | the terminal (screen) | **diagnostics** — errors, warnings, progress |
| `3`+ | anything you open | closed | `exec 3<file` — for loops that must not eat stdin |

> [!info] Why stdout and stderr are separate at all
> So that the *result* can be captured while the *noise* stays visible. `mysqldump db > db.sql` writes SQL to the file and `mysqldump: Got error: 1045…` to your screen — the file is never polluted with error text. Programs that write everything to stdout (there are many) break this contract, and that is why `2>&1` exists.

```bash
ls -l /proc/self/fd          # 0 -> /dev/pts/0  1 -> /dev/pts/0  2 -> /dev/pts/0
echo out; echo err >&2        # both land on the terminal, because both ARE the terminal
```

## 2. Output redirection: `>`, `>>`, `2>`, `&>`

| Syntax | Meaning | Effect on an existing file |
| ------ | ------- | -------------------------- |
| `cmd > f` | fd 1 → `f` | **truncates** it first (even if `cmd` then fails!) |
| `cmd >> f` | fd 1 → `f`, append | keeps the old content |
| `cmd 2> f` | fd 2 → `f` | truncates |
| `cmd 2>> f` | fd 2 → `f`, append | keeps the old content |
| `cmd &> f` | fd 1 **and** 2 → `f` (bash) | truncates both |
| `cmd > f 2>&1` | fd 1 → `f`, **then** fd 2 → *wherever 1 points* | the portable form |
| `cmd 2>&1 > f` | ⚠️ fd 2 → old stdout (screen), **then** fd 1 → `f` | the classic mistake |
| `cmd > /dev/null 2>&1` | discard everything | silence |
| `cmd 2> /dev/null` | keep stdout, drop errors | `find / -name x 2>/dev/null` |

> [!danger] Order matters — `2>&1 > file` is not `> file 2>&1`
> Redirections are applied **left to right, by the shell**, before the command runs.
> - `cmd > file 2>&1` → 1 becomes `file`; then 2 is made a copy of 1 → **2 also goes to `file`**. ✅
> - `cmd 2>&1 > file` → 2 becomes a copy of the **current** 1 (the terminal); then 1 becomes `file` → **errors stay on screen**, output goes to the file. The opposite of the intent.
> ```text
> $ ls app.log nope.txt > both.txt 2>&1 ; cat both.txt
> ls: cannot access 'nope.txt': No such file or directory
> app.log
> ```

> [!warning] `>` truncates *before* the command runs
> `sort big.txt > big.txt` empties the file before `sort` can read it — you get an empty file. Same for `grep x log > log`. Write to a temp file and move it:
> ```bash
> sort big.txt > big.txt.tmp && mv big.txt.tmp big.txt
> ```
> This is also why `>` on a *running* service's log (instead of `logrotate`) leaves the daemon writing into a deleted inode and **the disk space never comes back** — use `truncate -s 0 file` (or `: > file`) for that.

## 3. Input redirection: `<`, `<<`, `<<<`, `|`

| Syntax | Meaning | Example |
| ------ | ------- | ------- |
| `cmd < f` | fd 0 → `f` | `wc -l < access.log` |
| `cmd <<EOF … EOF` | a **here-document**: several lines as stdin | config generation |
| `cmd <<< "text"` | a **here-string**: one line as stdin | `bc <<< "2^10"` |
| `cmd1 \| cmd2` | stdout of 1 → **stdin of 2** | `grep ERROR app.log \| wc -l` |

```bash
# here-document: write a file without echo/sed quoting hell
# (quote the EOF → no variable expansion inside)
sudo tee /etc/apt/apt.conf.d/95proxy >/dev/null <<'EOF'
Acquire::http::Proxy "http://127.0.0.1:3128";
Acquire::https::Proxy "http://127.0.0.1:3128";
EOF

bc <<< "2^10"          # 1024
```

> [!info] `|` connects **stdout only**
> In `grep x log | wc -l`, `grep`'s errors still go to the terminal — usually what you want. To pipe *both*, merge first: `cmd 2>&1 | less`. The bash shorthand `cmd |& less` means exactly `2>&1 |`.

## 4. `tee` — see it **and** keep it

`|` takes output away from the screen. `tee` splits it: one copy to stdout (the screen or the next pipe), one copy into a file.

```bash
apt update 2>&1 | tee /var/log/apt-update.log      # watch + record
./deploy.sh 2>&1 | tee -a deploy.log               # append
./long.sh 2>&1 | tee out.log | tail -n 5           # keep the file, watch the tail
```

| Option | Meaning |
| ------ | ------- |
| `-a` | **append** instead of truncate |
| `-i` | ignore `SIGINT` (so `Ctrl-C` still reaches the pipeline cleanly) |
| `-p` | diagnose write errors to a pipe |

> [!tip] `tee` + `sudo` — the one-liner you need once a week
> `sudo echo "x" > /etc/f` fails because **the shell**, running as you, performs the redirection — not `sudo`. Use `tee`:
> ```bash
> echo "x" | sudo tee /etc/f                 # write (and echo back)
> echo "x" | sudo tee -a /etc/f > /dev/null  # append, quietly
> ```

## 5. Pipes, `xargs`, and the exit status of a pipeline

```bash
ps -eo pid,%cpu,comm --sort=-%cpu | head -5      # sort → head
find . -name '*.tmp' -print0 | xargs -0 rm -f    # null-safe bulk action
cat urls.txt | xargs -n1 -P8 curl -O             # 8 parallel downloads
```

| Gotcha | Why | Fix |
| ------ | --- | --- |
| `find … \| rm` deletes nothing useful | `rm` reads **arguments**, not stdin | `xargs` or `find -delete` |
| a pipeline's `$?` is the **last** command | `false \| true` → `0` | `set -o pipefail` |
| `echo`/`cat` piping a filename breaks on spaces | word splitting | `-print0` + `xargs -0`, and `--` |
| exit `141` / `SIGPIPE` when the reader exits | `head` closed the pipe | harmless — or make the producer `head`-aware |

> [!example] fd 3 — keeping your terminal's stdin inside a loop
> ```bash
> while read -r line <&3; do
>     ssh "$line" 'uptime'          # ssh eats stdin — but not fd 3
> done 3< hosts.txt
> ```
> Without `3<`, the first `ssh` swallows the rest of `hosts.txt` and the loop runs exactly once. This is the single most useful "advanced" fd trick in day-to-day automation.

> [!success] Recap
> `0` reads, `1` reports, `2` complains. `>` truncates now, `>>` appends, `2>&1` must come **after** the `>`, `&>` is bash-only shorthand, `tee` keeps a copy. Pipes carry stdout; `pipefail` and `-print0` make them honest; `exec 3<` (or `3< file`) protects stdin inside loops.

---

**Prev:** [[10 - SSHTunnel and Sanctioned Software]] · **Index:** [[00 - Index]] · **Next:** [[12 - Verbose Mode - -v Everywhere, watch and pv]]

#linux/shell/streams

