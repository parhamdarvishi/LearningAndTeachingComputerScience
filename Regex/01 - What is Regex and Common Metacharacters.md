---
title: What is Regex and Common Metacharacters
chapter: 1
section: Foundations
tags:
  - regex
  - foundations
  - metacharacters
created: 2026-12-16
---

> [!abstract] Chapter 01 — Foundations
> A **regular expression (regex)** is a small language for describing a **set of strings**. You write a *pattern*, the regex engine walks your text, and it answers: “does this part match?”. This note is the **foundation**: what regex actually is, the engines that run it, and the **metacharacters** you will use 95 % of the time.

# 01 — What is Regex and Common Metacharacters

## 1. What regex is — and is not

| Regex **is** | Regex **is not** |
| ------------ | ---------------- |
| A **pattern** describing a set of strings (`\d{3}` = any three digits) | A parser — it does not understand HTML, JSON or C# |
| Fast, linear-ish scanning when used well | A free performance win — bad patterns backtrack |
| Available in **every** language: C# `System.Text.RegularExpressions`, Python `re`, Go `regexp` | Portable byte-for-byte — dialects differ (`\d`, lookaround, named groups) |

> [!info] The mental model
> A regex is **compiled once** and then **run many times**. In C# that is `new Regex(pattern)`; in Python `re.compile(pattern)`; in Go `regexp.MustCompile(pattern)`. Compile at startup, not inside a loop.

## 2. The two things you need to separate: *what* and *how much*

A regex has **atoms** (what character may appear) and **quantifiers** (how many times).

```text
c[ao]ts?\d+
- [ao]  : exactly one of a or o
- t     : literal t
- s?    : optional letter s
- \d+   : one or more digits
```

That one pattern matches `cat`, `cats1`, `cot`, `cots2026`, … and nothing else.

## 3. The metacharacter cheat sheet

| Meta | Meaning | Example | Matches |
| ---- | ------- | ------- | ------- |
| `.` | **any** character except newline (by default) | `a.c` | `abc`, `a1c`, `a c` |
| `\d` / `\D` | digit / non-digit | `\d{4}` | `2026` |
| `\w` / `\W` | word char `[A-Za-z0-9_]` / the opposite | `\w+` | `hello_1` |
| `\s` / `\S` | whitespace / non-whitespace | `\s+` | spaces, tabs |
| `\b` / `\B` | word **boundary** / not a boundary | `\bcat\b` | `cat`, not `category` |
| `^` / `$` | start / end of string (or line with `m`) | `^[ \t]*$` | a blank line |
| `[abc]` | **class** — one of these | `[aeiou]` | `a` |
| `[^abc]` | negated class | `[^0-9]+` | `abc` |
| `[a-z]` | range inside a class | `[A-Za-z0-9]` | one alphanumeric |
| `\` | **escape** the next character | `\.` | a literal dot |
| `\|` | **alternation** — left or right | `cat\|dog` | `cat`, `dog` |
| `( )` | **group** (and capture) | `(ab)+` | `abab` |
| `(?: )` | **non-capturing** group | `(?:ab)+` | `abab`, no capture |
| `*` `+` `?` | 0+ / 1+ / 0 or 1 | `\d+` | `123` |
| `{n}` `{n,}` `{n,m}` | exact / at least / between | `\d{2,4}` | `12`, `1234` |

> [!warning] A dot is not “anything”
> By default `.` does **not** match `\n`. Enable the *singleline / dotall* flag (`s` in most engines, `RegexOptions.Singleline` in C#, `re.S` in Python, `(?s)` in Go) and it does. Conversely, `^` and `$` only anchor the whole string until you enable *multiline* (`m`).

## 4. Greedy vs lazy — the first real bug

Quantifiers are **greedy**: `+` takes as much as it can and then gives characters back only as far as needed.

```text
text:    <a><b>
<.*>     ->  <a><b>      (greedy: ate everything)
<.*?>    ->  <a>         (lazy:   stops at the first close)
```

Add `?` after a quantifier (`*?`, `+?`, `??`, `{n,m}?`) to make it **lazy** — “as little as possible”.

> [!tip] Rule of thumb
> Use **lazy** quantifiers when the pattern is delimited by something (`".*?"`, `<.*?>`), and **greedy** when you want the *last* occurrence. If neither feels right, you probably need `[^"]+` (a negated class) instead — it is faster and more predictable.

## 5. Anchors, boundaries and the “escaped literal” trap

```text
^12\.34$       matches exactly "12.34" — note the \.
\bcat\b        "cat" as a whole word; not "category", not "concat"
^\s*#         a comment line in a config file (leading whitespace + #)
```

> [!danger] Searching for a literal that contains regex characters
> `1.2.3`, `a+b`, `[INFO]`, `C++`, `$100` are **not** literals to a regex engine. Either escape them (`1\.2\.3`) or use the engine’s **quote/escape** helper: `Regex.Escape` in C#, `re.escape` in Python, `regexp.QuoteMeta` in Go.

## 6. Capturing groups in one minute

Parentheses do two jobs: **group** and **remember**.

```text
(\d{4})-(\d{2})-(\d{2})      on 2026-12-16
 group 1 = 2026,  group 2 = 12,  group 3 = 16
```

Named groups make code readable — C# `(?<year>\d{4})`, Python `(?P<year>\d{4})`, Go `(?P<year>\d{4})`.

> [!example] Same three patterns, three languages
> ```csharp
> // C#
> var date = new Regex(@"(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})");
> var m = date.Match("2026-12-16");
> Console.WriteLine($"{m.Groups["y"].Value} {m.Groups["m"].Value} {m.Groups["d"].Value}");
> ```
> ```python
> # Python
> import re
> m = re.search(r"(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})", "2026-12-16")
> print(m.group("y"), m.group("m"), m.group("d"))
> ```
> ```go
> // Go
> re := regexp.MustCompile(`(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})`)
> m := re.FindStringSubmatch("2026-12-16")
> // m[1] = "2026", m[2] = "12", m[3] = "16"
> ```

## 7. Flags you must know

| Flag | C# | Python | Go | Effect |
| ---- | -- | ------ | -- | ------ |
| case-insensitive | `RegexOptions.IgnoreCase` | `re.I` | `(?i)` | `error` = `ERROR` |
| multiline (`^`/`$` per line) | `RegexOptions.Multiline` | `re.M` | `(?m)` | `^error` finds any line |
| dotall (`.` matches `\n`) | `RegexOptions.Singleline` | `re.S` | `(?s)` | `.` spans lines |
| ignore whitespace & comments | `RegexOptions.IgnorePatternWhitespace` | `re.X` | `(?x)` | readable multi-line patterns |

> [!tip] A readable regex is a maintainable regex
> The `x` flag lets you split a long pattern across lines with comments. Compile it once with that flag instead of debugging a 200-character single-line pattern.

---

**Index:** [[00 - Index]] · **Next:** [[02 - Regex in CSharp - Regex Class]]
