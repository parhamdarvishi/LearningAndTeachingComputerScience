---
title: Regex in CSharp — Regex Class
chapter: 2
section: Languages
tags:
  - regex
  - csharp
  - dotnet
created: 2026-12-16
---

> [!abstract] Chapter 02 — Languages
> .NET puts regex in **`System.Text.RegularExpressions`**. The engine is **backtracking** and the API is the richest of the three: static helpers for one-liners, an instance `Regex` you compile once for hot paths, **named groups**, **lookbehind/lookahead**, and a **timeout** parameter. This note is the C# translation of every fundamental from the previous chapter.

# 02 — Regex in C#

## 1. The two entry points

| Way | Signature | Use it when |
| --- | --------- | ----------- |
| **Static** | `Regex.IsMatch(input, pattern)` · `Regex.Match` · `Regex.Matches` | the pattern is used once — the framework caches it internally |
| **Instance** | `new Regex(pattern, options)` → `.IsMatch()`, `.Match()`, `.Matches()`, `.Replace()`, `.Split()` | the pattern is used **in a loop** or is configured at runtime |

```csharp
using System.Text.RegularExpressions;
```

> [!tip] Prefer `@` verbatim strings
> `@"\d+"` is the same pattern as `"\\d+"` — verbatim strings keep backslashes readable. Only `"` is escaped, as `""`.

## 2. IsMatch / Match / Matches / Replace / Split

```csharp
var text = "parham@example.com, orders@shop.org, bad@@x.com";

Regex.IsMatch("abc123", @"\d+");                 // true
Regex.Match(text, @"[\w.+-]+@[\w-]+(?:\.\w+)?");  // first Match: Value, Index, Length
Regex.Matches(text, @"\w+@\w+").Count;            // all matches
Regex.Replace("a1b22", @"\d+", "#");             // "a#b#"
Regex.Split("a, b ,c", @"\s*,\s*");              // ["a", "b", "c"]
```

`Match` is a **value** — when nothing matched, `Success == false` and `Value == ""`.

```csharp
var m = Regex.Match("abc", @"\d+");
Console.WriteLine(m.Success);   // False
Console.WriteLine(m.Value);     // "" — never null
```

## 3. Groups, named groups and the `Groups` collection

```csharp
var re = new Regex(@"(?<user>\w+)@(?<host>[\w.]+)");
var m = re.Match("parham@example.com");
Console.WriteLine(m.Groups["user"].Value);   // parham
Console.WriteLine(m.Groups["host"].Value);   // example.com
Console.WriteLine(m.Groups[0].Value);         // whole match — group 0 is always the match
```

Iterating every match:

```csharp
foreach (Match x in Regex.Matches("a1 b22", @"(\w)(\d+)"))
    Console.WriteLine($"{x.Groups[1].Value}:{x.Groups[2].Value}");
// a:1
// b:22
```

> [!warning] `Regex.Matches` is not `IEnumerable<Match>` for `var` typing history
> `Regex.Matches` returns `MatchCollection`, which implements `IEnumerable` (non-generic). With `var` in older code you must loop with `foreach (Match x in …)` — writing `foreach (var x in …)` gives you `object`. Use the explicit `Match` type.

## 4. Replace with backreferences

```csharp
// swap date parts: 2026-12-16 → 16/12/2026
Regex.Replace("2026-12-16", @"(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})", "${d}/${m}/${y}");

// numbered form
Regex.Replace("a1", @"(\w)(\d)", "$2$1");     // "1a"
```

> [!info] `$1` vs `${1}`
> `$1` is a **group** reference. `${name}` is the braced form needed when the name runs into a letter (`${d}x` ≠ `$dx`). Use `$$` for a literal `$` in a replacement.

## 5. Options — the ones you will actually use

| Option | Effect |
| ------ | ------ |
| `RegexOptions.IgnoreCase` | case-insensitive (`(?i)`) |
| `RegexOptions.Multiline` | `^`/`$` match at every line (`(?m)`) |
| `RegexOptions.Singleline` | `.` matches `\n` (`(?s)`) |
| `RegexOptions.IgnorePatternWhitespace` | ignore spaces and `#` comments (`(?x)`) |
| `RegexOptions.Compiled` | compile IL for a long-lived instance (JIT cost paid once) |
| `RegexOptions.CultureInvariant` | matching does not depend on the current culture |
| `RegexOptions.ExplicitCapture` | only named groups capture — `( )` becomes `(?: )` |

```csharp
var safe = new Regex(@"\d+",
    RegexOptions.Compiled | RegexOptions.CultureInvariant,
    TimeSpan.FromSeconds(1));          // ← ReDoS guard
```

> [!tip] Always pass a timeout for user-supplied patterns
> `new Regex(pattern, RegexOptions.None, TimeSpan.FromSeconds(1))` throws `RegexMatchTimeoutException` instead of hanging a thread forever. Also use `[GeneratedRegex]` (source generator) when a pattern is known at compile time — it is faster than `RegexOptions.Compiled` and has no startup cost.

## 6. Groups by name, by index, and “did it match?”

```csharp
var m = new Regex(@"(\d{4})-(\d{2})-(\d{2})").Match("2026-12-16");
Console.WriteLine(m.Success);                 // True
Console.WriteLine(m.Groups[1].Value);         // 2026
Console.WriteLine(m.Groups.Count);            // 4 — group 0 + three captures

// A group that did not participate:
var opt = new Regex(@"(a)?b").Match("b");
Console.WriteLine(opt.Groups[1].Success);     // False
```

> [!example] Practical patterns that are safe by construction
> ```csharp
> // Email-ish (deliberately simple — RFC 5322 is a monster)
> var email = new Regex(@"^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$", RegexOptions.IgnoreCase);
> // 11-digit mobile number
> var mobile = new Regex(@"^09\d{9}$");
> // IPv4-ish with a range check per octet
> var ip = new Regex(@"^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$");
> ```

## 7. Where regex is the wrong tool

- **Structured formats** (HTML, JSON, XML, CSV with quotes) — use `JsonSerializer`, `XmlDocument`, a CSV library. Regex `.*` over HTML is a known anti-pattern.
- **Email in “RFC 5322 strict”** — validate the shape with regex, validate existence with a mail-verification step.
- **Repeated hot-path scans** — prefer `string.IndexOf`, `char.IsDigit`, `string.Split` and friends; they are linear and allocation-free.
- **Untrusted input + nested quantifiers** — `^(a+)+$` on a long string is a **ReDoS**; a timeout is your last line of defence.

> [!success] Recap
> `System.Text.RegularExpressions` gives you static helpers, a compiled-instance `Regex`, named groups, `Regex.Escape`, options flags, and a timeout. The pattern language is the standard **.NET backtracking dialect** — `\d`, `\b`, `(?=…)`, `(?<!…)`, `(?<name>…)` all work.

---

**Prev:** [[01 - What is Regex and Common Metacharacters]] · **Index:** [[00 - Index]] · **Next:** [[03 - Regex in Python - re Module]]
