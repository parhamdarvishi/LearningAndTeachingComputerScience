---
title: Cheat Sheet and Gotchas
chapter: 6
section: Reference
tags:
  - regex
  - cheatsheet
  - gotchas
created: 2026-12-16
---

> [!abstract] Chapter 06 — Reference
> One page to look at mid-task: the token table, the **same task in three languages side by side**, and the **gotchas** that bite everyone. Use this as the quick lookup after you have read chapters 01–05.

# 06 — Cheat Sheet and Gotchas

## 1. Tokens in one table

| Token | Meaning | Token | Meaning |
| ----- | ------- | ----- | ------- |
| `.` | any char (not `\n`) | `\b` | word boundary |
| `\d` `\D` | digit / non-digit | `\B` | non-boundary |
| `\w` `\W` | word char / not word | `^` `$` | start / end |
| `\s` `\S` | whitespace / not | `\|` | alternation |
| `[abc]` | class | `( … )` | capture group |
| `[^abc]` | negated class | `(?: … )` | non-capturing group |
| `[a-z]` | range | `(?= … )` | lookahead |
| `*` | 0 or more (greedy) | `(?! … )` | negative lookahead |
| `+` | 1 or more (greedy) | `(?<= … )` | lookbehind |
| `?` | 0 or 1 | `(?<! … )` | negative lookbehind |
| `*?` `+?` | lazy versions | `(?<name> … )` | named group (.NET, Go) |
| `{n}` `{n,}` `{n,m}` | counts | `(?P<name> … )` | named group (Python, Go) |

## 2. The same five tasks in C#, Python and Go

### (a) find all matches

```csharp
foreach (Match m in Regex.Matches(text, @"[\w.+-]+@[\w-]+(?:\.[\w-]+)+"))
    Console.WriteLine(m.Value);
```
```python
for m in re.finditer(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", text):
    print(m.group())
```
```go
re := regexp.MustCompile(`[\w.+-]+@[\w-]+(?:\.[\w-]+)+`)
for _, s := range re.FindAllString(text, -1) { fmt.Println(s) }
```

### (b) first match with named groups

```csharp
var m = Regex.Match("2026-12-16", @"(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})");
Console.WriteLine($"{m.Groups["y"].Value}/{m.Groups["m"].Value}/{m.Groups["d"].Value}");
```
```python
m = re.search(r"(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})", "2026-12-16")
print(m.group("y"), m.group("m"), m.group("d"))
```
```go
re := regexp.MustCompile(`(?P<y>\d{4})-(?P<m>\d{2})-(?P<d>\d{2})`)
m := re.FindStringSubmatch("2026-12-16")     // m[1], m[2], m[3]
```

### (c) replace with a backreference

| Language | Code |
| -------- | ---- |
| C# | `Regex.Replace(s, @"(\w)(\d)", "$2$1")` |
| Python | `re.sub(r"(\w)(\d)", r"\2\1", s)` |
| Go | `regexp.MustCompile("(\\w)(\\d)").ReplaceAllString(s, "${2}${1}")` |

### (d) validate the whole string

| Language | Code |
| -------- | ---- |
| C# | `Regex.IsMatch(s, @"^\d{4}-\d{2}-\d{2}$")` |
| Python | `re.fullmatch(r"\d{4}-\d{2}-\d{2}", s) is not None` |
| Go | `regexp.MustCompile("^\\d{4}-\\d{2}-\\d{2}$").MatchString(s)` |

> [!info] Full match is the pattern with `^…$`
> Explicit `^…$` is portable — and in .NET `$` also matches **before a trailing newline**! Use `\z` (`\Z` in Python) or `\z` in Go when you mean *absolutely the end*, or use `re.fullmatch` in Python.

## 3. The same task, side by side: “11-digit mobile number”

| Step | C# | Python | Go |
| ---- | -- | ------ | -- |
| compile | `var r = new Regex(@"^09\d{9}$");` | `r = re.compile(r"^09\d{9}$")` | `r := regexp.MustCompile("^09\\d{9}$")` |
| test | `r.IsMatch(s)` | `bool(r.match(s))` | `r.MatchString(s)` |
| static once | `Regex.IsMatch(s, @"^09\d{9}$")` | `re.fullmatch(r"09\d{9}", s)` | `regexp.MustCompile("^09\\d{9}$").MatchString(s)` |

## 4. Gotchas — the list that saves your afternoon

| # | Gotcha | Fix |
| - | ------ | --- |
| 1 | `.` does not match `\n` | enable *dotall* (`RegexOptions.Singleline` / `re.S` / `(?s)`) |
| 2 | `^`/`$` only anchor the whole string | enable *multiline* (`RegexOptions.Multiline` / `re.M` / `(?m)`) |
| 3 | Greedy `.*` eats the whole line | use `.*?` or `[^"]+` |
| 4 | `re.match` ≠ `re.search` | `match` is anchored at the start — use `search` to find anywhere |
| 5 | `\1` in a Python replacement that is followed by a digit | use `\g<1>` / `\g<name>` |
| 6 | Forgot `r"…"` in Python | `\d` in a normal string becomes a control character |
| 7 | Searching for a literal with `.` `+` `[` `$` | escape it or use `Regex.Escape` / `re.escape` / `regexp.QuoteMeta` |
| 8 | Go: lookahead / lookbehind / backreference silently impossible | RE2 has none — split into two patterns |
| 9 | Python `\d` / `\w` are Unicode, not ASCII | `re.ASCII` or `[0-9]` |
| 10 | .NET `$` matches before a trailing `\n` | `\z` for the true end |
| 11 | `foreach (var x in Regex.Matches(...))` is `object` | type the loop variable as `Match` |
| 12 | A pattern compiled inside a loop | hoist `Regex` / `re.compile` to a field |
| 13 | A user-supplied pattern without a timeout | .NET: `TimeSpan` timeout; Python: `regex` module; Go: not needed |
| 14 | Nested quantifiers `^(a+)+$` on untrusted input | **ReDoS** — simplify the pattern, add a timeout, limit input size |
| 15 | Using regex on HTML / JSON / XML | use a parser |

> [!danger] Catastrophic backtracking in one example
> `^(a+)+$` against `"aaaaaaaaaaaaaaaaaaaaaaaaaaaaa!"` (30 a's + `!`) takes **seconds to hours** on a backtracking engine: the number of ways to split 30 a's grows exponentially. .NET can time out (`TimeSpan`), Python **cannot** (stdlib `re`), Go cannot be affected (RE2).
> ```csharp
> var re = new Regex(@"^(a+)+$", RegexOptions.None, TimeSpan.FromMilliseconds(500));
> try { re.IsMatch(input); } catch (RegexMatchTimeoutException) { /* reject */ }
> ```

## 5. When a regex is enough — and when it is not

| Use regex | Do not use regex |
| --------- | ---------------- |
| Validation of **shape** (phone, IP-ish, date-ish) | RFC-complete e-mail, URL, HTML |
| Log **extraction** (`\d+\.\d+\.\d+\.\d+`) | parsing JSON / XML / CSV |
| Search & **replace** in text / code | writing a full tokenizer |
| Lexing a tiny DSL | security-sensitive parsing |

> [!success] Recap
> Metacharacters are the vocabulary; quantifiers and flags are the grammar; groups are the memory; **lookaround** is the lookaround; and the **flavour** decides which of them exist. In C# regex is `System.Text.RegularExpressions` with a timeout; in Python it is `re` with raw strings; in Go it is `regexp` (RE2) with fewer features and a linear-time guarantee. Check every pattern in **[regex101.com](https://regex101.com/)** with the right flavour selected, and save the share link next to the code.

---

**Prev:** [[05 - Regex101 - The Online Debugger]] · **Index:** [[00 - Index]]

