---
title: Regex in Go — regexp Package
chapter: 4
section: Languages
tags:
  - regex
  - golang
  - go
created: 2026-12-16
---

> [!abstract] Chapter 04 — Languages
> Go’s **`regexp`** package is different by design: it implements **RE2**, a *linear-time* engine that **cannot backtrack** — and therefore has **no lookahead, no lookbehind, no backreferences**. In exchange you get guarantees: a match never takes exponential time, so regex on untrusted input is safe. This note is the Go translation of the fundamentals — plus the workarounds for the features RE2 lacks.

# 04 — Regex in Go

## 1. Compile once, at package level

```go
import "regexp"

var emailRe = regexp.MustCompile(`[\w.+-]+@[\w-]+(?:\.[\w-]+)+`)
```

| Constructor | Behaviour |
| ----------- | --------- |
| `regexp.MustCompile(pattern)` | panics on a bad pattern — for **package-level / startup** patterns |
| `regexp.Compile(pattern)` | returns `(*Regexp, error)` — for patterns from **user input / config** |

> [!tip] Raw strings are your friend
> `` `\d+` `` is a raw string literal in Go — no backslash escaping, no `\\d`. Use backticks for every pattern that does not contain a backtick itself.

## 2. The API map

| Method | Returns |
| ------ | ------- |
| `re.MatchString(s)` | `bool` |
| `re.FindString(s)` | first match, `""` if none |
| `re.FindStringSubmatch(s)` | `[]string` — full match + groups |
| `re.FindAllString(s, -1)` | `[]string` — all matches (`-1` = no limit) |
| `re.FindAllStringSubmatch(s, -1)` | `[][]string` — all matches with groups |
| `re.FindStringIndex(s)` / `FindAllStringIndex` | byte offsets `[start, end]` |
| `re.ReplaceAllString(s, repl)` | `string` |
| `re.ReplaceAllStringFunc(s, f)` | `string` — callback replacement |
| `re.Split(s, -1)` | `[]string` |
| `re.SubexpNames()` | group names (`""` for unnamed) |

```go
re := regexp.MustCompile(`(?P<user>\w+)@(?P<host>[\w.]+)`)
m := re.FindStringSubmatch("parham@example.com")   // ["parham@example.com", "parham", "example.com"]
```

> [!warning] No `Match` object
> There is no `Match` type. `FindStringSubmatch` returns a plain slice where index `0` is the whole match and `1..n` are the groups. For **named** groups, zip the names:
> ```go
> for i, name := range re.SubexpNames() {
>     if name != "" { fmt.Printf("%s=%s\n", name, m[i]) }
> }
> ```

## 3. What RE2 does **not** support

| Feature | Status in Go `regexp` | Workaround |
| ------- | --------------------- | ---------- |
| Lookahead `(?=…)` / `(?!…)` | ❌ | two patterns, or capture and check the next part |
| Lookbehind `(?<=…)` / `(?<!…)` | ❌ | capture the prefix and ignore it, or slice the string |
| Backreferences `\1` | ❌ | match both parts and compare in Go |
| Named groups `(?P<name>…)` | ✅ | — |
| Non-greedy `*?`, `+?` | ✅ | — |
| Inline flags `(?i)`, `(?m)`, `(?s)` | ✅ | — |
| Unicode classes `\p{L}` | ✅ | — |

```go
// ❌ does not compile in Go — RE2 has no lookahead
// regexp.MustCompile(`^(?=.*\d)[A-Za-z\d]{4,8}$`)

// ✅ two checks instead
pwdLen := regexp.MustCompile(`^[A-Za-z\d]{4,8}$`)
pwdDigit := regexp.MustCompile(`\d`)
ok := func(s string) bool { return pwdLen.MatchString(s) && pwdDigit.MatchString(s) }
```

> [!info] Why the limitation exists
> RE2 simulates the regex as a **finite automaton**: the matching time is **linear in the input size**, no matter how evil the pattern. Backtracking engines (.NET, Python, PCRE) can be faster on simple patterns but have worst-case **exponential** time — that is the *ReDoS* class of bugs. Go traded a few features for a hard guarantee. For a full comparison see **[[01 - What is Regex and Common Metacharacters]]**.

## 4. Inline flags and case-insensitivity

```go
ci := regexp.MustCompile(`(?i)error`)     // error, ERROR, Error
ml := regexp.MustCompile(`(?m)^error`)    // ^ = start of every line
re := regexp.MustCompile(`(?s)a.b`)       // . matches \n
```

> [!warning] Flags are part of the compiled pattern
> Unlike C#/Python, Go has **no options argument** to `Compile`. Every flag is written **inline**: `(?i)`, `(?m)`, `(?s)`, `(?U)` (swap greedy/lazy). A flag applies to the rest of the pattern, or to a group when written `(?i:…)`.

## 5. Replace — `${name}` is the syntax

```go
date := regexp.MustCompile(`(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})`)
fmt.Println(date.ReplaceAllString("2026-12-16", "${d}/${m}/${y}"))   // 16/12/2026

digits := regexp.MustCompile(`\d+`)
fmt.Println(digits.ReplaceAllString("abc123def456", "#"))            // abc#def#
fmt.Println(digits.ReplaceAllStringFunc("a1b22", func(s string) string {
    return "[" + s + "]"
}))                                                                   // a[1]b[22]
```

> [!info] `$1` and `${name}` both work
> `$1` is the numbered form; `${name}` is required when the name continues with letters. `$$` is a literal dollar. In Go you **cannot** use `\1` in a replacement — that would be a backreference, which RE2 lacks.

## 6. Split, quote literals, and byte offsets

```go
regexp.MustCompile(`\s*,\s*`).Split("a, b ,c", -1)   // ["a" "b" "c"]
regexp.QuoteMeta(`1.2.3+a`)                          // `1\.2\.3\+a` — for literal search
re.FindAllStringIndex(text, -1)                      // byte offsets, not rune offsets
```

> [!warning] Offsets are **byte** offsets
> `FindStringIndex` returns positions in **bytes**; for non-ASCII text (Persian, emoji) `s[start:end]` still works, but arithmetic on positions and `len()` is byte-based. Convert with `[]rune(s)` when you count characters.

> [!example] The `strings` package often beats regex
> ```go
> strings.Contains(s, "TODO")        // not regexp.MatchString(`TODO`, s)
> strings.Split(line, ",")           // simpler than regexp for plain splitting
> strings.HasPrefix(s, "http://")    // faster and clearer than `^http://`
> ```
> Use `regexp` for patterns that **need** pattern semantics — alternation, quantifiers, classes. Use `strings` for literal work.

## 7. Where regex is the wrong tool

- **HTML / JSON / XML / CSV** — `encoding/json`, `encoding/xml`, `encoding/csv`, `html/template`. Go’s stdlib has parsers; use them.
- **Validating a complex RFC** — regex is the first gate, not the validator.
- **`time.Parse` for dates** — `regexp` matches, `time.Parse("2006-01-02", s)` validates.

> [!success] Recap
> `regexp` = RE2: **linear-time, no lookahead, no backreferences**. Compile with `MustCompile` at package level, `Compile` for user input. Strings-as-slices for matches, `SubexpNames` for named groups, inline flags `(?i)(?m)(?s)`, `${name}` replacements. Because it cannot backtrack, you never need a timeout.

---

**Prev:** [[03 - Regex in Python - re Module]] · **Index:** [[00 - Index]] · **Next:** [[05 - Regex101 - The Online Debugger]]

