---
title: less, head and tail
chapter: 13
section: Reading Output
tags:
  - linux
  - less
  - tail
  - head
  - logs
created: 2026-11-27
---

> [!abstract] Chapter 13 — Reading Output
> Three readers for files and streams, and the one rule that decides which to use: **`head` for the beginning, `tail` for the end (and for anything *live*), `less` for the middle** — and `cat` almost never, because it scrolls past faster than you can read. `less` is also the pager behind `man`, `git log` and `journalctl`, so the keys you learn here are the same keys you use all day.

# 13 — `head`, `tail`, `less`

## 1. `head` — the first lines

```bash
head file.txt                 # first 10 lines
head -n 1 data.csv            # the header row
head -n -3 file.txt           # everything EXCEPT the last 3 lines (GNU)
head -c 512 disk.img | xxd    # the first 512 bytes (MBR)
head -n 5 *.log               # per file, with ==> file <== banners
```

| Option | Meaning |
| ------ | ------- |
| `-n N` | the first `N` lines (`-n 5`) |
| `-n -N` | all but the last `N` lines |
| `-c N` | the first `N` bytes |
| `-c -N` | all but the last `N` bytes |
| `-q` / `-v` | never / always print the `==> file <==` banners |

> [!tip] The `head` + `tail` combination that selects a window
> `head -n 50 f | tail -n 10` → **lines 41–50**. It is the classic "look at lines 41–50 of a 2 GB file" without loading it, and it works on streams. For a real range on a file, `sed -n '41,50p' f` ([[16 - sed - Stream Editing and Streams]]) is cleaner.

## 2. `tail` — the end, and the live stream

```bash
tail file.txt                 # last 10 lines
tail -n 100 app.log           # last 100 lines ← the first command on any incident
tail -f app.log               # FOLLOW: print new lines as they arrive
tail -F app.log               # follow, and survive logrotate (reopens by name)
tail -n +2 data.csv           # from the 2nd line to the end (skip the header)
tail -c 1M app.log            # the last megabyte — perfect for a line-less "recent tail"
```

| Option | Meaning | Use it |
| ------ | ------- | ------ |
| `-n N` | the last `N` lines | after a deploy |
| `-n +N` | **from line N** to the end | skipping headers |
| `-c N` | the last `N` bytes | huge single-line JSON |
| `-f` | follow (keep the fd open) | live logs |
| `-F` | `--follow=name --retry` | **the one to use on servers** |
| `-s N` | re-read every `N` s (with `-f`) | low-noise polling |

> [!danger] `tail -f` vs `tail -F` — this is the difference between "works" and "stops working at 00:00"
> `-f` follows the **file descriptor**. When `logrotate` renames `app.log` → `app.log.1` and the service writes to a *new* `app.log`, `tail -f` keeps showing the **old, rotated** file forever — and you conclude "the app stopped logging".
> `-F` (= `--follow=name --retry`) follows the **name** and re-opens it after rotation. On any long-lived session, use `-F`.

> [!example] The incident one-liner
> ```bash
> tail -n 200 -F /var/log/nginx/error.log
> # ==>
> # 2026/11/27 13:04:11 [error] 812#812: *441 connect() failed (111: Connection refused) …
> # 2026/11/27 13:04:11 [error] 812#812: *442 upstream timed out (110: …) …
> ```
> Then *filter* it instead of scrolling: `tail -F app.log | grep -i --line-buffered 'error\|timeout'` — `--line-buffered` matters, otherwise `grep` buffers and you see nothing for minutes ([[18 - grep and Regular Expressions]]).

> [!info] When `tail -f` shows nothing, but the app "is logging"
> Logs may be going to **systemd's journal** rather than a file. `journalctl -u myservice -f -n 100` is the `tail -F` of systemd, with `--since '10 min ago'`, `-p err` and JSON output for machines. On containers: `docker logs -f --tail 100 <container>`.

## 3. `less` — the middle, and everything else

```bash
less app.log                  # open a file
ps aux | less -S              # read a wide stream WITHOUT wrapping (-S = chop long lines)
journalctl -xe | less +G      # +G = jump to the end immediately
less +F app.log               # FOLLOW inside less (like tail -f), Ctrl-C to scroll back
```

### The keys that matter

| Key | Action |
| --- | ------ |
| `Space` / `b` | page down / page up |
| `↓ ↑` / `j k` | line down / up |
| `/pattern` `Enter` | search **forward** |
| `?pattern` `Enter` | search **backward** |
| `n` / `N` | next / previous match |
| `g` / `G` | top / bottom |
| `F` | **follow** (like `tail -f`); `Ctrl-C` to stop following |
| `-S` then `Enter` | toggle line-chop for wide output |
| `&pattern` | show only matching lines (a built-in `grep`) |
| `m` + `x` | set a mark; `'x` returns to it |
| `:e file` | open another file |
| `v` | open the file in `$EDITOR` |
| `q` | quit |

> [!tip] `less` is more than a viewer
> - `less +F` is *the* professional way to follow a log: you get tail-like behaviour **plus** the ability to press `Ctrl-C` and scroll back into history, then `F` again to resume.
> - `&ERROR` filters the current file to matching lines, inside the pager — no second terminal, no re-running the command.
> - `less -R` renders ANSI colours (`ls --color | less -R`, `docker compose logs | less -R`); without `-R` you see `ESC[32m` garbage.

> [!warning] `cat` is not a reader
> `cat big.log` floods the terminal; in a **slow SSH session** it can take minutes to paint and leaves you scrolling with no way to search. `cat file` is correct for exactly three jobs: (1) small files you are sure about, (2) feeding a pipe (`cat a b | …`, and even there `< a < b` or `sort a b` is better), (3) concatenating binary chunks. For reading: `less`, `head`, `tail`.
> `cat` of a **device** (`cat /dev/urandom`) or of a **named pipe** never ends — `Ctrl-C` is your friend.

## 4. Choosing the right reader

| You want | Command |
| -------- | ------- |
| the first lines / the header | `head -n 20 f` |
| the last lines (after a deploy) | `tail -n 100 f` |
| a live log | `tail -F f` — or `less +F f` |
| to search inside a big file | `less f`, then `/word` |
| lines 100–150 | `sed -n '100,150p' f` |
| only the matching lines, live | `tail -F f \| grep --line-buffered -i err` |
| a stream from a command | `cmd \| less -S` |
| systemd logs | `journalctl -u svc -f` / `-p err --since today` |
| to know *how much* there is | `wc -l f` ([[03 - watch and wc]]) |

> [!example] A file with no newlines at all
> Minified JSON and some CSVs are one enormous line, so `tail -n 5` prints everything. Read by bytes and pretty-print instead:
> ```bash
> tail -c 2000 app.json | jq .          # last 2 KB, formatted
> head -c 200 app.json; echo            # peek at the start
> fold -w 120 app.json | less           # wrap for reading without changing the file
> ```

> [!success] Recap
> `head` = start (`-n`, `-c`), `tail` = end and **live** (`-n +N`, `-f`, and **`-F` on servers**), `less` = everything else (search with `/`, follow with `F`, filter with `&`, chop with `-S`). `cat` is for concatenation, not for reading — and systemd logs need `journalctl`, not `tail`.

---

**Prev:** [[12 - Verbose Mode - -v Everywhere, watch and pv]] · **Index:** [[00 - Index]] · **Next:** [[14 - find - Searching and Acting on Files]]

#linux/files/reading

