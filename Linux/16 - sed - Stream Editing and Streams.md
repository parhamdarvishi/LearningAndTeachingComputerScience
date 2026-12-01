---
title: sed - Stream Editing and Streams
chapter: 16
section: Text Processing
tags:
  - linux
  - sed
  - regex
  - text
created: 2026-11-27
---

> [!abstract] Chapter 16 — Text Processing
> `sed` = **stream editor**: it reads input line by line, applies a *script* to each line, and writes the result. It can print, delete, insert, append, replace with regex capture groups, and — with `-i` — edit files in place. Nine out of ten `sed` uses at work are `sed -i 's/old/new/g' file` (or its safer cousin `sed -i.bak`), but it is the **stream** part that makes it special: it never loads the whole file, so it works on 50 GB logs and inside pipes.

# 16 — `sed`

## 1. The syntax of a command

```text
sed [options] 'script' file(s)
              └─ [address]command[flags]

sed -n  '10,20p'      file        # print lines 10..20   (-n = do not print by default)
sed     '3d'          file        # delete line 3
sed -i  's/old/new/g' file        # replace ALL "old" with "new", in place
```

| Part | Examples | Meaning |
| ---- | -------- | ------- |
| **address** | *(none)*, `3`, `1,5`, `$`, `/re/`, `10,+5` | which lines the command applies to |
| **command** | `s///`, `p`, `d`, `i`, `a`, `c`, `y///` | what to do |
| **flags** | `g`, `2`, `I`, `p`, `w file` | how the `s` command behaves |

| Command | Effect |
| ------- | ------ |
| `s/re/rep/[g]` | substitute |
| `p` | print (with `-n`) |
| `d` | delete the line |
| `i\text` / `a\text` | insert **before** / append **after** the matching line |
| `c\text` | **change** the whole matching line to `text` |
| `y/abc/xyz/` | translate characters (`tr` inside `sed`) |
| `q` | quit after this line |
| `=` | print the line number |

## 2. Options that people actually use

| Option | Meaning | Note |
| ------ | ------- | ---- |
| `-i` | edit **in place** | ⚠️ no backup |
| `-i.bak` | edit in place, keep `file.bak` | ✅ the version to memorise |
| `-n` | suppress the automatic print | needed with `p` |
| `-E` / `-r` | **extended** regex (`+ ? | ( )`) | BSD/macOS `sed` needs `-E` |
| `-e 'script'` | several scripts | `-e 's/a/b/' -e 's/c/d/'` |
| `-s` | treat files separately (for `$`) | GNU |
| `-z` | NUL-separated records | pairs with `find -print0` |
| `-u` | no buffering | real-time output in pipelines |

> [!danger] `-i` has no undo and no confirmation
> - `sed -i` rewrites the file through a temporary file; if the **disk is full** in the middle, you can end with a truncated file.
> - On **macOS/BSD** `sed -i 's/a/b/' f` needs an extension argument: `sed -i '' 's/a/b/' f`. A script written on Linux will "work" there — and create a file called `f` **plus** a backup called `s/a/b/`. That is the classic cross-platform footgun.
> - Always `sed -i.bak` (Linux) / `sed -i '' …` (macOS) until the script is proven, and test on a copy first:
> ```bash
> cp nginx.conf nginx.conf.bak
> sed -i.bak2 's/worker_connections 768;/worker_connections 4096;/' nginx.conf
> diff nginx.conf.bak nginx.conf        # review the change
> ```

## 3. The `s` command in depth

```text
s/regexp/replacement/flags
```

| Example | Result |
| ------- | ------ |
| `s/foo/bar/` | first `foo` **per line** |
| `s/foo/bar/g` | every `foo` on every line |
| `s/foo/bar/2` | only the 2nd occurrence per line |
| `s/foo/bar/I` (GNU) | case-insensitive |
| `s#/a/b#/x/y#` | use another delimiter when the pattern contains `/` |
| `s/^/  /` | indent every line (prefix) |
| ``s/[[:space:]]*$//`` | strip trailing whitespace |
| `s/^#//` | uncomment a line |
| `s/^\s*//` | remove leading whitespace (GNU `\s`) |

### Capture groups and back-references

```bash
# swap "last, first" → "first last"
sed -E 's/^([A-Za-z]+), ([A-Za-z]+)$/\2 \1/' names.txt
#       ^ group 1        ^ group 2      \2 \1 = reversed

# wrap every IP in quotes
sed -E 's/([0-9]{1,3}\.){3}[0-9]{1,3}/"&"/g' hosts.txt
#           ^ 1-3 digits and a dot, repeated 3×, then the last octet; & = the whole match

# keep only the field between two markers
echo 'key=value;other=1' | sed -E 's/.*key=([^;]*).*/\1/'      # value
```

| Symbol | Meaning in the replacement |
| ------ | -------------------------- |
| `&` | the **whole** match |
| `\1` … `\9` | capture groups (in `-E` mode: `\1` too) |
| `\n` | a real newline (GNU) |
| `\\` | a literal backslash |

> [!warning] Line-based, not file-based
> `sed` sees **one line at a time**; `\n` in a *pattern* only works with GNU extensions or `-z`. Multi-line structures (JSON, XML, YAML blocks) are where `sed` starts to fight you — use `perl -0pe`, `yq`, `jq` or `python` there. `sed` is the right tool for *line-oriented* text: configs, CSVs, logs, `.env` files.

## 4. Addresses — doing it to *some* lines

| Address | Means | Command |
| ------- | ----- | ------- |
| `5` | line 5 | `sed -n '5p' f` |
| `5,10` | lines 5–10 | `sed -n '5,10p' f` |
| `10,+5` | 10 and the next 5 | `sed -n '10,+5p' f` |
| `$` | the last line | `sed -n '$p' f` |
| `/re/` | lines matching | `sed -n '/ERROR/p' f` |
| `/re/,/re2/` | from a match to another | `sed -n '/BEGIN/,/END/p' f` |
| `/re/!` | lines **not** matching | `sed '/^#/!d' f` |
| `1~3` | every 3rd line from 1 (GNU) | `sed -n '1~3p' f` |

```bash
sed -n '1,10p' nginx.conf                       # head -10, the sed way
sed -n '/server {/,/}/p' nginx.conf             # one block
sed '/^$/d' file                                # delete blank lines
sed -e '/^#/d' -e '/^$/d' config.conf           # strip comments and blanks (preview)
sed '1i\# generated by bootstrap' file          # insert a header line
sed '$a\end of file' file                       # append a footer
sed '3,5d' file                                 # delete a range
sed -n '/ERROR/,+3p' app.log                    # an error and the 3 lines after it
```

> [!tip] The two `sed` idioms that solve most real work
> ```bash
> # 1. comment out one line
> sed -i.bak 's/^\(PermitRootLogin.*\)/#\1/' /etc/ssh/sshd_config
>
> # 2. change a key=value and nothing else
> sed -i.bak -E 's/^(MaxAuthTries[[:space:]]+).*/\13/' /etc/ssh/sshd_config
> ```
> `^\(…\)` anchors the match to the start of the line, so `PermitRootLogin` inside a comment is not touched. **Anchor your patterns** — an unanchored `s/http/https/` also rewrites `https://` into `httpss://`.

## 5. `sed` vs `tr` vs `awk` vs `grep`

| I want to… | Tool |
| ---------- | ---- |
| change characters (case, `\r`, punctuation) | `tr` ([[15 - tr - Translating and Deleting Characters]]) |
| replace a **word** on matching lines | `sed 's/word/repl/g'` |
| replace inside files, in place | `sed -i.bak` |
| **select** lines (keep matching) | `grep` ([[18 - grep and Regular Expressions]]) |
| select **and compute** columns/sums | `awk` |
| parse JSON / YAML | `jq` / `yq` |
| multi-line blocks | `perl -0pe` / a real language |

> [!example] A real edit, start to finish
> ```bash
> cp app.env app.env.bak
> sed -i -E 's/^(DATABASE_URL=).*/\1postgres:\/\/db:5432\/app/' app.env
> grep -n 'DATABASE_URL' app.env
> # 12:DATABASE_URL=postgres://db:5432/app
> diff app.env.bak app.env            # exactly one line changed
> ```
> Three habits: **backup**, **anchor**, **diff**. With those, `sed -i` stops being scary.

> [!warning] `sed` on a symlink or a hard link
> `sed -i` replaces the file (new inode) — so it **breaks hard links** and turns a symlink into a regular file. If the path is a link, edit the target or use `sed … > tmp && cat tmp > file` (which preserves the inode).

> [!success] Recap
> `sed [addr]command` on one line at a time: `s///g` for words, `-i.bak` to write back, `-n` + `p` for ranges, `-E` for `( )` and `+`, `&` and `\1` for reuse, `/re/,/re2/` for blocks. Back up, anchor, and diff.

---

**Prev:** [[15 - tr - Translating and Deleting Characters]] · **Index:** [[00 - Index]] · **Next:** [[17 - dos2unix - CRLF, BOM and Line Endings]]

#linux/text/sed

