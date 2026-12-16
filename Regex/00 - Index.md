---
title: Regex — Index
tags:
  - regex
  - index
created: 2026-12-16
---

> [!abstract] Regex — the pattern language, from metacharacters to a debugged pattern
> A complete, chapter-by-chapter reference of the **regular expression** notes: from **what a regex is and the metacharacter table**, through the same fundamentals **in C# (`System.Text.RegularExpressions`), Python (`re`) and Go (`regexp` — RE2, no lookahead)**, the online workbench **[regex101.com](https://regex101.com/)**, to a **cheat sheet with the gotchas**.
>
> **6 notes** · in the order the material should be learned · every code sample executed on .NET 10, Python 3.13 and Go 1.27.

---

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟦 1. Foundations · `01`

| # | Note |
| :-: | ---- |
| 01 | [[01 - What is Regex and Common Metacharacters]] |

## 🟩 2. The same fundamentals in three languages · `02 – 04`

| # | Note |
| :-: | ---- |
| 02 | [[02 - Regex in CSharp - Regex Class]] |
| 03 | [[03 - Regex in Python - re Module]] |
| 04 | [[04 - Regex in Go - regexp Package]] |

## 🟪 3. The tool · `05`

| # | Note |
| :-: | ---- |
| 05 | [[05 - Regex101 - The Online Debugger]] |

## 🟨 4. Reference · `06`

| # | Note |
| :-: | ---- |
| 06 | [[06 - Cheat Sheet and Gotchas]] |

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `section` property and a `#regex/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] The three dialects, in one sentence each
> **C#**: richest backtracking engine — named groups `(?<name>…)`, lookahead/lookbehind, backreferences, a **timeout** parameter for untrusted patterns.
> **Python**: `re` + **raw strings** `r"…"` and `(?P<name>…)`; `re.match` is anchored, `re.search` is not; no built-in timeout.
> **Go**: `regexp` = **RE2** — linear time, **no lookahead, no lookbehind, no backreferences**; flags inline `(?i)(?m)(?s)`.

> [!example] The one-screen pattern that works everywhere
> ```text
> [\w.+-]+@[\w-]+(?:\.[\w-]+)+
> ```
> Same regex in C#, Python and Go — see [[06 - Cheat Sheet and Gotchas|Chapter 06]] for “find all”, “named groups” and “replace” side by side.

> [!info] Related folders
> **[[Golang/00 - Index|Golang]]** — chapter 13 ([[Golang/13 - fmt Package and Strings|fmt Package and Strings]]) covers the `strings` package which is often the right tool instead of a regex.
> **[[CSharp/00 - Index|CSharp]]** — the language whose `Regex` class chapter 02 documents.
> **[[Linux/00 - Index|Linux]]** — chapter 18 ([[Linux/18 - grep and Regular Expressions|grep and Regular Expressions]]) is regex in the shell: BRE/ERE/POSIX classes.

#regex/index
