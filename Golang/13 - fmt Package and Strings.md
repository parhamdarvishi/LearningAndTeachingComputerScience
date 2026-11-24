---
title: fmt Package and Strings
chapter: 13
section: Language Foundations
tags:
  - golang
  - go
  - fmt
  - strings
created: 2026-11-15
---

> [!abstract] Chapter 13 — Language Foundations
> `fmt` is the first package every Go program imports. It has **four families** — printing, building strings, writing to a writer and scanning input — plus **format verbs** that every Go developer memorises.

# 13 — fmt Package and Strings

## The four families

### 1. Print — write to the console

| Function | Behaviour |
| -------- | --------- |
| `fmt.Print(...)` | Normal printing, **no** newline |
| `fmt.Println(...)` | Printing **with a newline** |
| `fmt.Printf(format, ...)` | Printing **with a format string** |

```go
fmt.Print("Hello")            // Hello
fmt.Println("Hello")          // Hello
fmt.Printf("Hello, %s!\n", n) // Hello, Parham!
```

### 2. Sprint — return a string instead of printing

> [!quote] From the source
> **Sprint**: instead of printing something, they **return a String**.

| Function | Behaviour |
| -------- | --------- |
| `fmt.Sprint(...)` | Normal formatting, returns a `string` |
| `fmt.Sprintln(...)` | Formatting with a newline, returns a `string` |
| `fmt.Sprintf(format, ...)` | Formatted output, returns a `string` |

```go
s  := fmt.Sprint("a", "b")             // "ab"
sl := fmt.Sprintln("a", "b")           // "a b\n"
sf := fmt.Sprintf("%s-%d", "item", 7)  // "item-7"
```

### 3. Fprint — write to any `io.Writer`

> [!quote] From the source
> **Fprint** — when you want the output to go to a **Writer** instead of the console.

| Function | Behaviour |
| -------- | --------- |
| `fmt.Fprint(w, ...)` | Writes to `w` |
| `fmt.Fprintln(w, ...)` | Writes to `w` with a newline |
| `fmt.Fprintf(w, format, ...)` | Writes formatted output to `w` |

```go
// w can be os.Stdout, a *bytes.Buffer, an http.ResponseWriter, a file, a gzip.Writer…
fmt.Fprintf(os.Stderr, "error: %v\n", err)
```

> [!tip] The naming rule
> - **`S`** = **S**tring (returns a string)
> - **`F`** = **F**ile/writer (takes an `io.Writer` first)
> - **none** = standard output
>
> `Print` / `Println` / `Printf` × `S…` × `F…` = 9 functions that share one format engine.

### 4. Scan — read input

| Function | Behaviour |
| -------- | --------- |
| `fmt.Scan(&x)` | Reads **space-separated** values |
| `fmt.Scanln(&x, &y)` | Reads one **line**, stops at newline |
| `fmt.Scanf(format, &x)` | Reads according to a **format** |

```go
var name string
fmt.Print("What is your name? ")
fmt.Scanln(&name)
fmt.Println("Hello,", name)
```

> [!warning] `Scan` needs pointers
> Every argument must be a **pointer** (`&name`). Without the `&`, the scanned value is written nowhere and the variable stays at its zero value. This is the classic first-week bug — see [[15 - Variables and Zero Values]].

## Format verbs

> [!quote] Go format verbs
>
> | Verb | Meaning | Example output |
> | :--: | ------- | -------------- |
> | `%T` | **type** of the value | `main.User` |
> | `%d` | **integer** | `42` |
> | `%c` | **character** | `A` |
> | `%q` | **quoted** character / string | `"hello"` |
> | `%s` | **plain string** | `hello` |
> | `%t` | **true or false** | `true` |
> | `%f` | **floating number** | `3.140000` |
> | `%.2f` | floating number **up to 2 decimal places** | `3.14` |
> | `%v` | default format of any value | `{Parham 30}` |
> | `%+v` | struct with **field names** | `{Name:Parham Age:30}` |
> | `%p` | pointer address | `0xc0000140a0` |

```go
type User struct{ Name string; Age int }
u := User{Name: "Parham", Age: 30}

fmt.Printf("%T\n",  u)   // main.User
fmt.Printf("%v\n",  u)   // {Parham 30}
fmt.Printf("%+v\n", u)   // {Name:Parham Age:30}
fmt.Printf("%.2f\n", 3.14159) // 3.14
fmt.Printf("%q\n", "hi")      // "hi"
```

> [!tip] `%+v` is your debugger
> Nine times out of ten, `fmt.Printf("%+v\n", value)` tells you what is wrong faster than a breakpoint. For nested structs, `%#v` prints the Go syntax representation.

## Strings in Go

> [!quote] From the source
> A Go string **cannot be null/nil**. Its **zero value is an empty string**.

```go
var s string
fmt.Println(s == "")       // true
fmt.Println(len(s))        // 0
```

> [!info] Strings are immutable byte slices (in spirit)
> - A string is a **read-only** sequence of **bytes**, usually UTF-8.
> - `len(s)` gives **bytes**, not characters — use `utf8.RuneCountInString(s)` for characters.
> - `s[i]` gives a **byte** (`uint8`); iterating with `for i, r := range s` gives **runes**.

> [!example] Exercise — list of string methods
> Explore the `strings` and `strconv` packages, and note what each one does:
>
> | Method | Purpose |
> | ------ | ------- |
> | `strings.Contains(s, sub)` | Substring test |
> | `strings.HasPrefix / HasSuffix` | Prefix / suffix test |
> | `strings.ToUpper / ToLower` | Case conversion |
> | `strings.Split(s, ",")` | Split into a slice |
> | `strings.Join(parts, ",")` | Join a slice |
> | `strings.TrimSpace(s)` | Trim whitespace on both ends |
> | `strings.Replace / ReplaceAll` | Replace occurrences |
> | `strings.Builder` | Efficient repeated concatenation |
> | `strconv.Atoi`, `strconv.Itoa` | String ⇄ int (see [[16 - Types and Type Conversion]]) |

```go
var b strings.Builder          // never do s += x in a loop
for i := 0; i < 3; i++ {
    fmt.Fprintf(&b, "item%d ", i)
}
fmt.Println(b.String())        // "item0 item1 item2 "
```

---

**Prev:** [[12 - Hello World]] · **Index:** [[00 - Index]] · **Next:** [[14 - Packages and Modules]]

#go/foundations/fmt
