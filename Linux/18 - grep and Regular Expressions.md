---
title: grep and Regular Expressions
chapter: 18
section: Text Processing
tags:
  - linux
  - grep
  - regex
  - search
created: 2026-11-27
---

> [!abstract] Chapter 18 — Text Processing
> `grep` prints the **lines that match a pattern** — and its whole personality is encoded in its exit status: `0` = found, `1` = not found, `2` = error. That is what makes `if grep -q …` a correct test and `grep … | wc -l` a correct count. This chapter covers the flag map (`-i -r -n -w -v -c -l -o -A -B -C -E -F`), the BRE/ERE/POSIX-class regex dialect, and the newer `ripgrep` for code.

# 18 — `grep` and regular expressions

## 1. The flags you use every day

| Flag | Meaning | Example |
| ---- | ------- | ------- |
| `-i` | case-insensitive | `grep -i error app.log` |
| `-v` | **invert**: lines that do **not** match | `grep -v '^#' config` |
| `-n` | show line numbers | `grep -n ERROR app.log` |
| `-c` | count matching **lines** | `grep -c ' 500 ' access.log` |
| `-l` / `-L` | names of files with / without a match | `grep -rl 'TODO' .` |
| `-r` / `-R` | recurse directories (`-R` follows symlinks) | `grep -rn 'connString' src/` |
| `-w` | whole **word** only | `grep -w 'cat' f` (not `category`) |
| `-x` | whole **line** | `grep -x 'yes' f` |
| `-o` | print only the match | `grep -o '[0-9]\+' f` |
| `-q` | quiet — exit status only | `if grep -q x f; then …` |
| `-F` | fixed string, **no regex** | `grep -F 'a.b' f` |
| `-E` | **ERE** (`+ ? | ( )`) | `grep -E 'err(or|ors)' f` |
| `-P` | **PCRE** (GNU grep) — `\d`, `\s`, lookahead | `grep -P '\d{3}-\d{4}' f` |
| `-A n` / `-B n` / `-C n` | context **after / before / both** | `grep -C 3 -n ERROR app.log` |
| `-m n` | stop after `n` matches | `grep -m1 'version' f` |
| `--include` / `--exclude` / `--exclude-dir` | filter files while recursing | `--include='*.cs' --exclude-dir=bin` |
| `--color=auto` | highlight matches | the default alias on Ubuntu |
| `-a` | treat binary as text | `grep -a password dump.bin` |
| `-z` | NUL-separated records | `find -print0 \| grep -z` |

> [!warning] `grep`'s exit code is not `wc -l`
> ```text
> $ grep -r 'noet' .                 # no match anywhere
> $ echo $?
> 1                                  ← "not found"
> $ grep -r 'x' /root 2>/dev/null    # cannot read /root
> $ echo $?
> 2                                  ← "an error happened", ALSO non-zero
> ```
> In a script, `grep -q` + `if` is fine; `grep -r` over unreadable directories returns `2` and looks like a failure even when the pattern is simply absent. Send errors to `/dev/null` (chapter 11) and check `-q` explicitly.

## 2. The regex dialect that `grep` speaks

| Concept | BRE (default) | ERE (`-E`) | Example |
| ------- | ------------- | ---------- | ------- |
| one-or-more | `\+` | `+` | `grep -E 'ab+'` |
| zero-or-one | `\?` | `?` | `colou?r` |
| alternation | `\|` | `\|` … real `|` | `grep -E 'cat|dog'` |
| group | `\( \)` | `( )` | `grep -E '(ab)+'` |
| any char | `.` | `.` | `a.c` |
| anchors | `^` `$` | same | `^#` (a comment line) |
| class | `[abc]`, `[^abc]`, `[a-z]` | same | `[0-9]` |
| **POSIX class** | ``[[:digit:]]`` | same | ``[[:alpha:]]`` |
| back-reference | `\1` | `\1` | `\(a\)\1` → `aa` |
| escape a dot | `\.` | `\.` | `1\.2` (not `1x2`) |

```bash
grep -E '^(GET|POST) .* 5[0-9][0-9] ' access.log     # 5xx requests
grep -E '^[0-9]{1,3}(\.[0-9]{1,3}){3}$' hosts.txt    # IPv4-ish
grep -P '\b\d{11}\b' customers.txt                   # 11-digit number (GNU -P)
grep -n -B1 -A2 'OutOfMemory' app.log                # the crash with its context
grep -rn --include='*.yml' --exclude-dir=.git 'image:' .
```

> [!tip] `-F` for literals, `-E` for logic, `-P` only when you must
> Searching for a *string* that contains regex characters (`1.2.3`, `a+b`, `[INFO]`) is the #1 source of "grep found nothing". Use `grep -F '1.2.3'` (fixed strings) or escape it. `-P` gives you `\d`, `\s`, `\b`, lookaheads — but it is a GNU extension and **absent from BusyBox, Alpine and macOS by default**, so scripts that must run anywhere should stay in `-E`.

## 3. Real recipes

```bash
# 1. a live log, filtered (the incident workhorse)
tail -F app.log | grep --line-buffered -i -E 'error|fail|timeout|exception'

# 2. how many 5xx did we serve in the last hour?
grep -c ' 50[0-9] ' access.log

# 3. which files mention the old connection string?
grep -rln --exclude-dir={.git,bin,obj,node_modules} 'Server=old-db' .

# 4. a config with comments removed (and blank lines)
grep -vE '^\s*(#|$)' /etc/ssh/sshd_config

# 5. only the matched part: every IPv4 in the file
grep -oE '([0-9]{1,3}\.){3}[0-9]{1,3}' access.log | sort | uniq -c | sort -rn | head

# 6. whole words only, case-insensitive, with numbers
grep -win 'root' /etc/passwd

# 7. search inside a binary / a dump
grep -a -o -E '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+' dump.bin | sort -u

# 8. files that ended up with Windows CRLF
grep -rlI $'\r' . --include='*.sh'
```

| I want | Command |
| ------ | ------- |
| count occurrences of a word | `grep -o -w word f \| wc -l` |
| show what is around a match | `grep -C 3 pattern f` |
| find files, not lines | `grep -rl pattern .` |
| exclude build/output dirs | `--exclude-dir={bin,obj,.git,node_modules}` |
| search only certain types | `--include='*.{cs,ts}'` |
| use `\|` as OR without `-E` | `grep 'a\|b' f` (BRE) |
| literal search | `grep -F 'string with . * [ ]'` |

> [!info] `grep` vs `sed` vs `awk` vs `find`
> `grep` **selects**; `sed` **transforms**; `awk` **selects and computes** (fields, sums, `$1`, `$NF`); `find` selects **paths** by metadata. Most one-liners are two of these piped together:
> ```bash
> grep ' 500 ' access.log | awk '{print $1}' | sort | uniq -c | sort -rn | head
> #        select                 field 1      count     rank       top talkers
> ```

> [!tip] `ripgrep` (`rg`) — the same idea, 10× faster for code
> ```bash
> sudo apt install ripgrep
> rg -n 'connString' --type cs          # respects .gitignore, skips bin/obj
> rg -i 'todo|fixme' -g '!*.min.js'
> rg -w 'UserId' --stats
> ```
> `rg` is not a `grep` replacement for pipes on *stdin* in every case, but for "search this repository" it is the right default: faster, VCS-aware, sane defaults (`-n`, `--color`, hidden-file skipping). Keep `grep` for scripts and portability, use `rg` for exploration.

> [!success] Recap
> `grep` = select lines, exit `0/1/2`. Memorise `-i -v -n -c -l -r -w -o -q -A/-B/-C`, use `-F` for literals, `-E` for logic, `-P` only when GNU. Filter live logs with `--line-buffered`, count with `-c`, find files with `-rl`, and reach for `rg` when the target is a codebase.

---

**Prev:** [[17 - dos2unix - CRLF, BOM and Line Endings]] · **Index:** [[00 - Index]] · **Next:** [[19 - vi and vim]]

#linux/text/grep

