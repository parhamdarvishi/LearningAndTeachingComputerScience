---
title: watch and wc
chapter: 3
section: Orientation
tags:
  - linux
  - watch
  - wc
  - monitoring
created: 2026-11-27
---

> [!abstract] Chapter 03 — Orientation
> Two commands that answer "**what is happening right now**" and "**how much of it is there**". `watch` re-runs a command every 2 seconds and shows the diff on screen — the fastest way to see a file grow, a queue drain or a server fall over. `wc` counts **lines, words and bytes** of a file *or of a stream* — which is the reason `wc -l` sits at the end of half the pipelines you will ever write.

# 03 — watch and wc

## 1. `watch` — run it again, and again

```text
watch [options] COMMAND
```

`watch` runs `COMMAND` **through `sh -c`**, every 2 seconds by default, and paints the output full-screen with a header:

```text
Every 2.0s: date +%T -d "next year"                ubuntu: Fri Nov 27 13:03:35 2026
```

| Option | What it does | Example |
| ------ | ------------ | ------- |
| `-n <sec>` | interval (fractions allowed) | `watch -n0.5 'df -h /'` |
| `-d` | **highlight the differences** from the previous run | `watch -d 'lsblk'` |
| `-d=cumulative` | never clear a highlight | `watch -d=cumulative …` |
| `-t` | no header (clean screen) | `watch -t 'date'` |
| `-g` | **quit when the output changes** ("gear") | `until-free` loops |
| `-e` | freeze on error, stop if the command fails | `watch -e 'curl -sf…'` |
| `-x` | run the command **without** `sh -c` (no pipes or globs — but no quoting hell) | `watch -x date` |
| `-p` | precise timing (align to the interval) | benchmarking |

> [!warning] Always quote the command
> `watch` passes the command to `sh -c`, so `watch ls -l` works by accident, but `watch df -h | grep sda` makes **your shell** pipe `watch`'s screen output into `grep` — you get garbage. Put the whole pipeline in single quotes:
> ```bash
> watch 'df -h | grep sda'          # ✅ the pipeline is re-run by watch
> watch "ps -eo %cpu,cmd --sort=-%cpu | head -6"   # ✅ double quotes = your shell fills in variables first
> ```
> Single quotes = literal (variables stay for `watch` to expand). Double quotes = your shell expands variables now. Pick deliberately.

> [!example] The five `watch` one-liners worth memorising
> ```bash
> watch -n1 'ls -l app.log'                       # is the log growing?
> watch -d 'free -m'                              # memory pressure, highlighted
> watch -n5 'docker ps --format "{{.Names}}\t{{.Status}}"'   # container flapping
> watch -n2 'ss -tn state established | wc -l'    # live connection count
> watch -g 'test -f /tmp/job.done'                # EXITS the moment the file appears
> ```
> `watch -g` is the primitive behind "wait until the deploy finished" scripts: it stops the moment the output changes, so the next line of your script runs exactly then.

> [!tip] `watch` is not a logger
> Its purpose is *human eyes on a screen*, not history. For history use `sar`, `vmstat 1`, `top -b -n1 > snapshot.txt` in a loop, or a real metrics system. Closing the terminal stops `watch`.

## 2. `wc` — count lines, words, bytes

```text
wc [OPTION]... [FILE]...
      11       37      213  poem.txt
     lines    words   bytes  file
```

| Option | Counts |
| ------ | ------ |
| *(none)* | lines, **words**, bytes/characters |
| `-l` | **lines** (newline characters — not "rows", see below) |
| `-w` | words (runs of non-whitespace) |
| `-c` | bytes |
| `-m` | characters (differs from `-c` for UTF-8: `é` is 2 bytes, 1 char) |
| `-L` | length of the longest line |

```bash
wc -l access.log                 # 120394 access.log
wc -l *.log                      # per file + a `total` line
wc -l < access.log               # 120394          ← the NUMBER ONLY, no filename
tail -n +2 data.csv | wc -l      # rows without the header
ps -e --no-headers | wc -l       # how many processes
find . -type f -name '*.go' -print0 | xargs -0 wc -l | tail -1
```

> [!danger] `wc -l` counts newlines, not lines
> A file whose last line has **no trailing newline** counts as one less. And `wc -l somefile` prints `120394 somefile`, so in a script use the redirect form — `$(wc -l < file)` — otherwise your arithmetic gets a filename glued to the number:
> ```bash
> n=$(wc -l < access.log)         # 120394    ✅
> n=$(wc -l access.log)           # "120394 access.log"  → $(( n + 1 )) explodes
> ```

> [!info] Why `wc -l` appears at the end of pipelines
> Because `wc` reads **stdin** when no file is given, it is the natural terminator of any pipeline: `grep … | wc -l`, `sort -u … | wc -l`, `find … | wc -l`. It is also cheap — a single pass, constant memory — which is why it survives on files far larger than RAM.
> The count is only as honest as the pipeline: `find … | wc -l` counts *paths*, and a filename containing a newline breaks it. Use `-print0 | tr -cd '\0' | wc -c` when filenames are untrusted (see [[14 - find - Searching and Acting on Files]]).

> [!example] `watch` + `wc` together — the classic log-growth monitor
> ```bash
> watch -n1 'wc -l access.log'
> # Every 1.0s: wc -l access.log
> #   120394 access.log
> #   120512 access.log       ← grew by 118 lines in a second
> ```
> Combine with `tail` ([[13 - less, head and tail]]) to see *what* is arriving:
> ```bash
> watch -n1 'tail -n 3 access.log'
> ```

> [!success] Recap
> `watch` = *re-run and show the diff* (`-n`, `-d`, `-g`, `-t`); always quote the command it should run. `wc` = *count* (`-l` lines, `-w` words, `-c` bytes, `-m` chars); use `wc -l < file` in scripts, and remember it counts newlines, not rows.

---

**Prev:** [[02 - man and the Help System]] · **Index:** [[00 - Index]] · **Next:** [[04 - proc - meminfo and cpuinfo]]

#linux/monitoring/watch
