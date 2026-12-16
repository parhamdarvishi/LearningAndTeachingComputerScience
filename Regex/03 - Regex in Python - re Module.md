---
title: Regex in Python — re Module
chapter: 3
section: Languages
tags:
  - regex
  - python
created: 2026-12-16
---

> [!abstract] Chapter 03 — Languages
> Python’s regex lives in the standard **`re`** module. The idioms are a bit different from .NET: you get **raw strings** (`r"…"`), module-level functions that use an internal cache, `re.compile` for hot paths, **`match` vs `search`**, and the subtle difference between `re.match` (anchored at the start) and `re.search` (anywhere).

# 03 — Regex in Python

## 1. Raw strings — always

```python
import re

pattern = r"\d+"          # ✓ raw string: the backslash reaches the regex engine
pattern = "\\d+"          # same thing, but harder to read
```

> [!warning] `"\d"` in a normal string
> In non-raw strings Python interprets escapes first: `"\n"` is a newline, `"\b"` is backspace. `r"\b"` is the regex word boundary you wanted. Use `r"…"` for **every** pattern.

## 2. The function map

| Function | Returns | Behaviour |
| -------- | ------- | --------- |
| `re.search(p, s)` | `Match` or `None` | first match **anywhere** |
| `re.match(p, s)` | `Match` or `None` | match **at the start** (like `^p`) |
| `re.fullmatch(p, s)` | `Match` or `None` | the **whole** string must match |
| `re.findall(p, s)` | list of `str` / tuples | all non-overlapping matches |
| `re.finditer(p, s)` | iterator of `Match` | all matches with positions |
| `re.sub(p, repl, s)` | `str` | replace |
| `re.split(p, s)` | list | split on matches |
| `re.compile(p, flags)` | `Pattern` | compiled object — reuse it |

```python
text = "Contact: parham@example.com, orders@shop.org"

re.search(r"[\w.+-]+@[\w.-]+", text).group()      # 'parham@example.com'
re.match(r"Contact", text).group()                # 'Contact'
re.fullmatch(r"\d{4}-\d{2}-\d{2}", "2026-12-16")  # Match (whole string)
re.findall(r"\d+", "a1 b22 c333")                 # ['1', '22', '333']
re.sub(r"\d+", "#", "a1 b22")                     # 'a# b#'
re.split(r"\s*,\s*", "a, b ,c")                   # ['a', 'b', 'c']
```

> [!info] `match()` is anchored, `search()` is not
> That is the single most common surprise. `re.match(r"\d", "abc1")` is `None`; `re.search(r"\d", "abc1")` is a `Match`. If you meant “starts with”, use `re.match` or `^`.

## 3. Match objects — group, groups, groupdict, start

```python
m = re.search(r"(?P<user>\w+)@(?P<host>[\w.]+)", "parham@example.com")
m.group()        # 'parham@example.com'   (default: group 0)
m.group("user")  # 'parham'
m.group(1)       # 'parham'  — positional form
m.groups()       # ('parham', 'example.com')
m.groupdict()    # {'user': 'parham', 'host': 'example.com'}
m.start(), m.end(), m.span()   # 0 18 (0, 18)
```

Named groups in Python are **`(?P<name>…)`** (the “P” is for Python); .NET and Go use `(?<name>…)`.

```python
for m in re.finditer(r"[\w.+-]+@[\w.-]+", text):
    print(m.start(), m.group())
```

> [!tip] `findall` and groups
> When the pattern has **one** group, `findall` returns that group; with **two or more** it returns tuples:
> `re.findall(r"(\w)(\d+)", "a1 b22")` → `[('a', '1'), ('b', '22')]`
> When you want the whole match *and* the groups, use `finditer`.

## 4. Flags — the short ones

| Flag | Short | Effect |
| ---- | ----- | ------ |
| `re.IGNORECASE` | `re.I` | case-insensitive |
| `re.MULTILINE` | `re.M` | `^`/`$` per line |
| `re.DOTALL` | `re.S` | `.` matches `\n` |
| `re.VERBOSE` | `re.X` | ignore whitespace + `#` comments |
| `re.ASCII` | `re.A` | `\w`, `\d`, `\s` ASCII-only (otherwise Unicode by default) |

```python
re.search(r"^error", "Line1\nERROR here", re.I | re.M)   # Match
re.search(r"^a.b$", "a\nb", re.S)                        # Match
```

> [!warning] Python 3 is Unicode by default
> `\d` matches Arabic-Indic digits, `\w` matches Persian letters, `\s` matches more than `[ \t\n]`. If you process ASCII data and want ASCII classes, pass `re.ASCII` (`re.A`) or use explicit classes `[0-9]`, `[A-Za-z0-9_]`.

## 5. compile — and why you should

```python
EMAIL = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", re.I)

EMAIL.search(text)
EMAIL.findall(text)
EMAIL.sub("…", text)
```

> [!info] The cache
> `re.search(r"…", s)` caches the last 512 patterns internally, so the module-level functions are fine for scripts. For **library code and loops**, `re.compile` makes the intent explicit and avoids the cache lookup.

## 6. Replace with groups and functions

```python
# positional backreference \1 … \9 and named \g<name>
re.sub(r"(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})", r"\g<d>/\g<m>/\g<y>", "2026-12-16")
# → '16/12/2026'

re.sub(r"(\w)(\d)", r"\2\1", "a1")        # '1a'

# a function gets the Match and returns the replacement
re.sub(r"\d+", lambda m: str(int(m.group()) * 2), "a1 b22")   # 'a2 b44'
```

> [!warning] `\1` in the replacement works too — but `\g<1>` is unambiguous
> `\1` is read as a backreference; `\g<1>` (or `\g<name>`) survives when the next character is a digit. Use `\g<…>` whenever the group is followed by text.

## 7. Lookaround, conditional-free and the “no possessive” detail

```python
# lookahead: 4..8 chars, at least one digit
pwd = re.compile(r"^(?=.*\d)[A-Za-z\d]{4,8}$")
bool(pwd.match("abcd1"))     # True
bool(pwd.match("abcdef"))    # False

# lookbehind: fixed width only
re.search(r"(?<=@)\w+", "parham@example.com").group()   # 'example.com'

# negative lookahead: a word not followed by "ing"
re.findall(r"\b\w+\b(?!ing)", "do doing read reading")
```

> [!info] Python has no atomic groups / possessive quantifiers
> `(?>…)` and `*+` (as well as variable-width lookbehind and `timeout=`) are **not** in the stdlib `re`. They live in the third-party `regex` module: `pip install regex` then `import regex as re` — a drop-in superset. Use it when you must defend against catastrophic backtracking.

## 8. Where regex is the wrong tool

- **HTML/JSON/XML** — use `html.parser`, `BeautifulSoup`, `json.loads`, `xml.etree.ElementTree`.
- **Parsing numbers, paths, dates** — `datetime.strptime`, `pathlib`, `int()` are safer.
- **Catastrophic backtracking** — Python has **no timeout** on `re`. A pattern like `^(a+)+$` on `"aaaa…a!"` **hangs the interpreter** (the GIL makes it worse). Use `re` only with careful patterns, or `regex` with `timeout=`.

> [!success] Recap
> `re` gives you `search`/`match`/`fullmatch`, `findall`/`finditer`, `sub`/`split`, `compile`, named groups `(?P<name>…)`, lookaround and flags. Remember: raw strings, `match` is anchored, Unicode by default, and no built-in timeout.

---

**Prev:** [[02 - Regex in CSharp - Regex Class]] · **Index:** [[00 - Index]] · **Next:** [[04 - Regex in Go - regexp Package]]

