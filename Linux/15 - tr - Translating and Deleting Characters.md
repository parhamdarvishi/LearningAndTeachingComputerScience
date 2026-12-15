---
title: tr - Translating and Deleting Characters
chapter: 15
section: Text Processing
tags:
  - linux
  - tr
  - text
  - transform
created: 2026-11-27
---

> [!abstract] Chapter 15 — Text Processing
> `tr` is the smallest text tool in the shell: **it reads characters from stdin, translates/deletes/squeezes them, and writes to stdout** — one character in, one character out. It knows nothing about words, lines or files, which is why it is the right tool for uppercase, CRLF removal, whitespace squeezing and `NUL` juggling, and the wrong tool for "replace this word" (that is `sed`, chapter 16).

# 15 — `tr`

## 1. The shape of the command

```text
tr [OPTION]... SET1 [SET2]
```

| Rule | Consequence |
| ---- | ----------- |
| reads **stdin only** | `tr 'a-z' 'A-Z' file` ✗ — use `< file` or `cat file \| tr …` |
| writes **stdout only** | there is no `-i`; save with redirection (chapter 11) |
| 1 char ↔ 1 char | cannot lengthen or shorten a **word** |
| `SET2` shorter than `SET1` | the last character of `SET2` is repeated |
| works on **bytes/chars**, not lines | line endings, delimiters, case |
| locale-aware | prefix `LC_ALL=C` for predictable ASCII behaviour |

> [!warning] The classic `tr` mistake
> ```bash
> tr 'a-z' 'A-Z' app.log              # ✗ waits on stdin — the file name is ignored
> tr 'a-z' 'A-Z' < app.log            # ✅
> echo "$x" | tr 'a-z' 'A-Z'          # ✅ a variable, via a pipe
> ```
> And **never redirect into the same file**: `tr -d '\r' < f > f` truncates `f` before `tr` reads it. Use a temp file (`tr -d '\r' < f > f.tmp && mv f.tmp f`) — or `dos2unix` (chapter 17), which handles that internally.

## 2. Character classes and ranges

| Class | Matches | Typical use |
| ----- | ------- | ----------- |
| `[:upper:]` / `[:lower:]` | letters | case conversion |
| `[:digit:]` | `0-9` | keep only digits |
| `[:alpha:]` | letters | strip punctuation |
| `[:alnum:]` | letters + digits | sanitise a filename |
| `[:space:]` | space, tab, newline, CR, FF, VT | squeeze whitespace |
| `[:blank:]` | space + tab only | tidy columns |
| `[:punct:]` | punctuation | remove punctuation |
| `[:cntrl:]` | control characters, incl. `\r`, `\0` | strip hidden bytes |

```bash
tr '[:lower:]' '[:upper:]' < names.txt        # lowercase → UPPERCASE
tr '[:upper:]' '[:lower:]' < NAMES.txt        # UPPERCASE → lowercase
echo 'abc123' | tr '[:digit:]' '#'             # abc###   (same length!)
echo 'abc123' | tr -d '[:digit:]'              # abc      (deletion shortens)
```

> [!info] Why `tr` wants `[:upper:]` and not `A-Z`
> On a UTF-8 locale with accented letters, `A-Z` is a *byte* range and mangles `é`, `ş`, `İ`. The bracketed class names are locale-aware. For pure ASCII pipelines, `LC_ALL=C tr 'a-z' 'A-Z'` is the fastest and most predictable form.

## 3. The four jobs `tr` does better than anything else

### 3.1 Uppercase / lowercase

```bash
tr 'a-z' 'A-Z' < file.txt                               # ASCII-only, fast
tr '[:lower:]' '[:upper:]' < file.txt                   # locale-aware
basename report-log.TXT | tr '[:upper:]' '[:lower:]'     # report-log.txt
```

### 3.2 Delete characters — `-d`

```bash
tr -d '\r' < dos.txt > unix.txt          # CRLF → LF (the manual dos2unix)
tr -d '[:space:]' < input.txt            # remove ALL whitespace (one long line)
tr -d '\000' < binary.txt > clean.txt    # NUL bytes from a broken export
echo '1,234,567' | tr -d ','             # 1234567
tr -d '[:punct:]' < words.txt            # letters, digits and spaces only
```

### 3.3 Squeeze repeats — `-s`

```bash
tr -s ' ' < columns.txt                 # collapse runs of spaces → one
tr -s '[:space:]' '\n' < text.txt        # every whitespace run → a single newline
echo 'a,,b,,,c' | tr -s ','             # a,b,c
tr -s '\n' < long.txt                   # collapse blank lines
```

### 3.4 Translate one-to-one

```bash
echo 'path/to/file' | tr '/' '_'         # path_to_file      (safe filenames)
echo 'a:b;c,d' | tr ':;,' '\t\t\t'       # tabs instead of separators
echo 'hello' | tr 'el' 'ip'              # hippo             ← e→i, l→p
echo 'hello' | tr 'a-y' 'b-z'            # ifmmp             (ROT-1)
tr 'A-Za-z' 'N-ZA-Mn-za-m' < f           # ROT13
```

> [!warning] `tr` replaces *characters*, not strings — the #1 confusion
> ```text
> $ echo 'hello' | tr 'el' 'ip'
> hippo              # e→i, l→p  (two independent character swaps)
> $ echo 'hello' | tr 'll' 'L'
> heLo               # SET2 is shorter → 'L' is repeated
> ```
> For **word** replacement (`sed 's/http/https/g'`) you need [[16 - sed - Stream Editing and Streams]]; `tr` cannot do it.

## 4. `tr` as the glue in pipelines

```bash
# NUL-separated → newline-separated
find . -name '*.log' -print0 | tr '\0' '\n'

# newline-separated → NUL-separated (the way to feed `xargs -0`)
find . -type f -print | tr '\n' '\0' | xargs -0 wc -l | tail -1

# count words without wc
echo 'a b   c' | tr -s '[:space:]' '\n' | grep -c .    # 3

# clean a CSV into a sorted list
tr -d '"' < data.csv | tr ',' '\n' | sort -u

# strip Windows line endings in place (safe temp-file pattern)
tr -d '\r' < config.ini > config.ini.tmp && mv config.ini.tmp config.ini
```

| Task | `tr` | Something else |
| ---- | ---- | -------------- |
| change case | ✅ | |
| delete `\r`, NUL, punctuation | ✅ | |
| squeeze repeated spaces | ✅ | |
| replace a **word** | ❌ | `sed 's/old/new/g'` |
| replace with a different length | ❌ | `sed` |
| edit a file in place | ❌ | `sed -i`, `dos2unix` |
| read from a file argument | ❌ | `< file` |

> [!success] Recap
> `tr SET1 SET2` maps characters one-to-one on **stdin → stdout**; `-d` deletes, `-s` squeezes, `[:class:]` beats `A-Z`. It is the best tool for case, CRLF, whitespace and NUL — and the wrong tool for anything that is not one character for one character.

---

**Prev:** [[14 - find - Searching and Acting on Files]] · **Index:** [[00 - Index]] · **Next:** [[16 - sed - Stream Editing and Streams]]

#linux/text/tr

