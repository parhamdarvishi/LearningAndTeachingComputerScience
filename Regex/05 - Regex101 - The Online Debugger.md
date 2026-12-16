---
title: Regex101 — The Online Debugger
chapter: 5
section: Tools
tags:
  - regex
  - tools
  - regex101
  - debugging
created: 2026-12-16
---

> [!abstract] Chapter 05 — Tools
> **[regex101.com](https://regex101.com/)** is the workbench: type a pattern, paste a text, and see **every token explained**, **every capture group highlighted**, **why a match failed**, and **the pattern colours as you move the cursor**. It also speaks the exact dialect of your language — `PCRE2`, `JavaScript`, `Python`, `Golang`, `.NET (C#)`, `Java`, `Rust`, `POSIX ERE/BRE`. Learn it once, and debugging regex stops being guesswork.

# 05 — regex101.com

## 1. The screen layout

```text
+---------------------------------------------------------------+
|  /  pattern  / flags        Flavor: [ Python ]                |  <- the bar at the top
+------------------------------+--------------------------------+
|  TEST STRING                 |  EXPLANATION                   |
|  paste your text here        |  every token, one line each    |
|  -- matches highlighted --   |  - REGULAR EXPRESSION          |
|  [Substitution] [Extraction] |  - MATCH INFORMATION (groups)  |
|  [Unit Tests] [Regex Tools]  |  - QUICK REFERENCE (tokens)    |
+------------------------------+--------------------------------+
```

| Panel | What it is for |
| ----- | -------------- |
| **Test String** | Your input text. Matches are highlighted; **green** = full match, **blue/orange** = capture groups |
| **Explanation** | A token-by-token breakdown of your pattern with the exact *match* position and capture list |
| **Match Information** | The list of **every match** with `0..n` groups, names, start/end, length |
| **Quick Reference** | A cheat sheet of the token syntax — the panel you keep open while you learn |
| **Regex Tools** | Substitution, Extraction, **Unit Tests**, debugger, converter, code generator, benchmark |
| **Library** | Community patterns — a *starting point*, never a blind copy |
| **Flavor selector** | Pick the engine, and the assistant will only accept its syntax |

## 2. Pick the right flavor — first thing

| Your code | Flavor in regex101 |
| --------- | ------------------ |
| C# / .NET | **.NET (C#)** |
| Python | **Python** |
| Go | **Golang** |
| Java | **Java** |
| Rust | **Rust** |
| PHP / nginx / most CLI tools | **PCRE2 (PHP)** |
| `grep -E` / `sed -E` (Linux) | **POSIX ERE** |
| `grep` / `sed` (basic) | **POSIX BRE** |
| JavaScript / TypeScript | **JavaScript** |

> [!warning] A pattern that works in one flavor can break in another
> Go (`Golang`) rejects lookahead `(?=…)`; Python rejects variable-width lookbehind; `.NET` accepts `(?<name>…)`, Python needs `(?P<name>…)`. **Always switch the flavor to your language** before you copy the pattern back into the code.

> [!tip] Why the flavor matters even for a “simple” pattern
> `\d` is Unicode-aware in Python, ASCII-only in Go, and `\w` differs again. What matches locally on regex101 inside the wrong flavor may **not** match in production.

## 3. The Explanation panel — read your pattern back

Type `(?P<user>\w+)@(?P<host>[\w.]+)` and the Explanation panel shows the pattern **token by token**:

| Token | Explanation |
| ----- | ----------- |
| `(?P<user>` | named capture group `user` |
| `\w+` | one or more word characters |
| `)` | end of group |
| `@` | literal `@` |
| `(?P<host>[\w.]+)` | named group `host`: one or more letters/digits/dots |

Click a token in the pattern and the test string scrolls to its match — the fastest way to answer *“which part of the pattern is eating my text?”*.

> [!example] Colours are the debugging tool
> - **green underline** = the full match
> - **blue / orange** = the captures, one colour per group
> - **red** = a token that did not match at the current attempt
> - **yellow** = a quantifier is backtracking
>
> Turn on **“Highlight Match”** and **“Colour Code”** in the settings (cog icon, top right) — debugging happens on the highlighter, not in the explanation text.

## 4. Match Information and the group tree

The **Match Information** panel lists each match like this:

```text
Match 1 — 9..27 parham@example.com
  Group 0:  9..27  parham@example.com
  Group 1:  9..15  parham           [user]
  Group 2: 16..27  example.com      [host]
```

That is the **same** data you get from `m.Groups["user"].Value` / `m.group("user")` / `m[1]` — it is the place to **verify the group numbering** before you hard-code `$1`, `\1` or `Groups[1]` in your code.

> [!tip] Copy as code — and then read it
> **Regex Tools → Code Generator** produces ready-to-paste C#, Python or Go code **with the right escaping and the right group syntax for the selected flavor**. Use it as a starting point, and change the pattern into a compiled/`static readonly` instance in your real code.

## 5. Substitution, Extraction and Unit Tests

| Tool | What it does | Why you care |
| ---- | ------------ | ------------ |
| **Substitution** | `s/…/…/flags` — shows the text after replacement | test `$1` / `${name}` / `\g<name>` before shipping |
| **Extraction** | the list of what your groups captured | check the group numbering for a log line |
| **Unit Tests** | name + input + expected match per test case | turns a regex into a **regression-tested** artifact — commit the share link |
| **Debugger** (PCRE2 only) | a step-by-step visual of the backtracking trace | the way to *understand* catastrophic backtracking |
| **Converter** | adapt a pattern + flags across flavors | moving a pattern from JavaScript to Python |

> [!example] Unit Tests — the habit that saves the most time
> 1. Paste **one** example per scenario: valid value, invalid value, edge case, the `null`/empty string.
> 2. Put the expected match (or `no match`) in each test.
> 3. Share the link — it lives in the PR description and future readers see *why* the pattern is written that way.

## 6. Save, share and the library

- **Save** stores the pattern in your account; **Share** creates a link to a permanent snapshot.
- The **Library** holds community patterns (email, URL, date, IPv4…) — read them, understand them, never paste them blindly: many are documented to be *wrong* for the strict RFC.
- In a team, the **regex101 share link is the specification**: a pattern in a PR without a link is an untested claim.

> [!danger] Do not paste secrets
> The test string you paste is stored on the server and visible in the shared link. Never put **real e-mail addresses, tokens, passwords, connection strings or production logs** in a saved/shared regex101 page.

## 7. A five-minute workflow

1. **Set the flavor** to your language (top bar).
2. Paste **one realistic example** into the *Test String*.
3. Write the pattern **piece by piece**; after every piece check the highlighter.
4. Open the **Explanation** when a token does not do what you expect.
5. Check the **Match Information** tree — *that* is your group numbering.
6. Test the replacement in **Substitution** with the exact `$1` / `${name}` / `\g<name>` / `${name}` syntax of your language.
7. Add the bad cases and the edge cases to **Unit Tests**.
8. **Share** the link and paste it in the code comment / PR next to the pattern.

> [!tip] Keep the Quick Reference open
> The **Quick Reference** panel is a token cheat sheet: `[abc]`, `[^abc]`, `\d`, `\s`, `\w`, `\b`, `(?:…)`, `{m,n}`, `^`, `$` … You learn regex faster by reading the list next to your pattern than by memorising it first.

> [!success] Recap
> regex101 is the **debugger + spec + regression test** for a pattern: flavour selector, live highlighter, token-by-token explanation, match tree, substitution preview, unit tests, code generator, and shareable links. Everything in the previous chapters can be checked there in seconds — and the habit of *always* linking the regex101 snapshot is what separates a regex that works today from one that still works next year.

---

**Prev:** [[04 - Regex in Go - regexp Package]] · **Index:** [[00 - Index]] · **Next:** [[06 - Cheat Sheet and Gotchas]]

#regex/tools/regex101


