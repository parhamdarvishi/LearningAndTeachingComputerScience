---
title: dos2unix - CRLF, BOM and Line Endings
chapter: 17
section: Text Processing
tags:
  - linux
  - dos2unix
  - line-endings
  - files
created: 2026-11-27
---

> [!abstract] Chapter 17 — Text Processing
> Windows ends a line with **CR LF** (`\r\n`); Unix ends it with **LF** (`\n`). A script written on Windows and run on Linux therefore looks fine in an editor and fails at run time with `/bin/bash^M: bad interpreter` or `$'\r': command not found`. `dos2unix` fixes it correctly (inode, permissions, timestamps, binary detection included), and this chapter also covers **BOM**, **`file`**, and **`.gitattributes`** so it never happens again.

# 17 — line endings, `dos2unix`, `unix2dos`

## 1. What is actually in the file

```text
Unix (LF)          "line1\n"            ── 0x0A
Windows (CRLF)     "line1\r\n"          ── 0x0D 0x0A
old Mac (CR)       "line1\r"            ── 0x0D
UTF-8 with BOM     EF BB BF + content   ── invisible; breaks shebangs too
```

```bash
file script.sh
# script.sh: Bourne-Again shell script, ASCII text executable, with CRLF line terminators
#                                                                  ^^^^^^^^^^^^^^^^^^^ the whole problem
cat -A script.sh | head -2
# #!/bin/bash^M$                  ← ^M = \r, $ = end of line
# echo hi^M$
```

| Symptom | Cause | Fix |
| ------- | ----- | --- |
| `/bin/bash^M: bad interpreter: No such file or directory` | CRLF after `#!/bin/bash` | `dos2unix script.sh` |
| `$'\r': command not found` | a CR before every newline | `dos2unix file` |
| one long line in `grep`/`awk` output | the file uses CR only | `dos2unix` |
| `"yes\r" != "yes"` in a shell test | `.env`/`.ini` written on Windows | `dos2unix .env` |
| garbled first line in `source` | UTF-8 **BOM** | `sed -i '1s/^\xEF\xBB\xBF//' f` |

> [!info] Why an editor "looks fine"
> Most editors hide `\r` and normalise line endings when *displaying*. `vim` shows `^M` but only tells you the truth with `:set ff?` (`fileformat=dos`); VS Code shows it in the status bar (`CRLF`). The file is broken the whole time — only the interpreter sees it.

## 2. `dos2unix` — the proper tool

```bash
sudo apt install dos2unix
dos2unix script.sh                 # CRLF → LF, in place
dos2unix -n win.txt unix.txt       # write a NEW file, keep the original
dos2unix -k script.sh              # keep the original timestamp
dos2unix -b script.sh              # keep the BOM (removed by default)
dos2unix -ih *.conf                # HEADER mode: convert only if a Windows header exists
unix2dos script.sh                 # the reverse, for files going back to Windows
```

| Flag | Meaning |
| ---- | ------- |
| `-n in out` | new file instead of in-place |
| `-k` | keep the file's mtime (important for build systems) |
| `-b` / `--keep-bom` | keep the UTF-8 BOM |
| `-m` | keep the CR of a CRLF that is "real" content (rarely needed) |
| `-ih` / `-im` | *info* modes: convert only if the CRLF/BOM header is detected |
| `-f` | force conversion even if the file looks binary |
| `-o` | always convert (skip the "already Unix" check) |

> [!warning] `dos2unix` refuses "binary" files — on purpose
> If the file contains `NUL` bytes, `dos2unix` prints `Skipping binary file` and exits **0**. Forcing it with `-f` on a real binary (`.png`, `.zip`, `.so`) corrupts it. Run `file` first, and only use `-f` when you know the file is text.
> For a whole tree:
> ```bash
> find . -type f \( -name '*.sh' -o -name '*.conf' -o -name '*.env' \) -exec dos2unix -k {} +
> find . -type f -name '*.cs' -exec dos2unix -k --info=h {} +     # only those that need it
> ```

## 3. The no-install alternatives (and what each one costs)

| Method | Command | Keeps mode? | Keeps mtime? | Keeps inode? |
| ------ | ------- | ----------- | ------------ | ------------ |
| `dos2unix` | `dos2unix f` | ✅ | ✅ (`-k`) | ✅ |
| `tr` | `tr -d '\r' < f > f.tmp && mv f.tmp f` | ✅ (`mv`) | ❌ | ❌ (new inode) |
| `sed` | `sed -i 's/\r$//' f` | ✅ | ❌ | ❌ |
| `sed` + backup | `sed -i.bak 's/\r$//' f` | ✅ | ❌ | ❌ |
| `perl` | `perl -pi -e 's/\r\n/\n/g' f` | ✅ | ❌ | ❌ |
| editor | `vim f` → `:set ff=unix` → `:wq` | ✅ | ❌ | ❌ |

```bash
# verified: the sed one-liner, with before and after
printf 'line1\r\nline2\r\n' > dos.txt
file dos.txt                      # ASCII text, with CRLF line terminators
sed -i 's/\r$//' dos.txt
file dos.txt                      # ASCII text                      ← fixed
```

> [!danger] Never `sed -i` a file you did not back up
> All of these rewrite the file. On a config a service is reading right now, write to a temp file and `mv` it into place (atomic rename), then reload the service — exactly what `dos2unix -n` gives you.

## 4. BOM, `file`, and the shebang

A UTF-8 BOM (`EF BB BF`) in front of `#!/bin/bash` makes the kernel look for an interpreter called `\xEF\xBB\xBF#!/bin/bash` → `bad interpreter`. It also breaks `source`, `cron`, and strict JSON parsers.

```bash
file --mime f                        # text/plain; charset=utf-8
head -c3 f | xxd                     # efbb bf   → BOM present
sed -i '1s/^\xEF\xBB\xBF//' f        # remove it (GNU sed)
```

> [!tip] Fix the root cause, not the file
> Every line-ending bug you fix by hand comes back next week. Stop it at the source:
> 1. **`.gitattributes`** in the repository:
>    ```text
>    * text=auto
>    *.sh  text eol=lf
>    *.bat text eol=crlf
>    ```
>    Git then stores LF and checks out LF for shell scripts, whichever OS the author is on.
> 2. **Editor defaults** — VS Code `files.eol = "\n"`, Notepad++ *Edit → EOL Conversion → Unix*, or an `.editorconfig` with `end_of_line = lf`.
> 3. **A CI check** so a broken script never reaches production: `if grep -lI $'\r' ./*.sh; then exit 1; fi`.

> [!success] Recap
> CRLF is `\r\n`, LF is `\n`, and a stray `\r` breaks interpreters, `.env` values and string comparisons. Fix it with **`dos2unix`** (`-n`, `-k`, `-b`, `-ih`), fall back to `tr`/`sed` for one-offs, watch for **BOM** and `NUL`, and prevent the whole class of bugs with `.gitattributes` and an `eol` editor setting.

---

**Prev:** [[16 - sed - Stream Editing and Streams]] · **Index:** [[00 - Index]] · **Next:** [[18 - grep and Regular Expressions]]

#linux/text/line-endings

