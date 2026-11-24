---
title: Go Characteristics
chapter: 9
section: Language Foundations
tags:
  - golang
  - go
  - features
  - fundamentals
created: 2026-11-15
---

> [!abstract] Chapter 09 — Language Foundations
> Fourteen properties define Go. Together they explain why Go feels **small**, why it **starts fast**, why it **scales across cores**, and why it needs **no framework** to build a web service.

# 09 — Go Characteristics

## The list

### 1. Go is a compiled language

> [!info] Compiled, standalone binary
> - Source code is compiled into a **fast, standalone binary**.
> - **No VM** — the binary runs **directly on the OS**.

### 2. Go is type-safe

- Prevents operations that **mix incompatible types**.
- **Strong static type system**.

### 3. Go is statically typed

- Types are checked at **compile time**, not at run time.

```go
var n int = 5
var s string = "five"
// n + s        // compile error — not a run-time surprise
```

### 4. Go has garbage collection

- **Automatic memory management** with a **low-latency** garbage collector.
- You never call `free`, but you can still escape to `runtime.GC()` / `GOGC` tuning when it matters.

### 5. Go is built for concurrency

- **Goroutines** and **channels** for lightweight, high-performance concurrency.
- A goroutine starts at ~2 KB of stack — you can run hundreds of thousands of them.

### 6. Go is cross-platform

- Compiles for **Linux, Windows, macOS, ARM**, and more using **`GOOS`** and **`GOARCH`**.

```bash
GOOS=linux   GOARCH=amd64 go build -o app-linux
GOOS=windows GOARCH=arm64 go build -o app.exe
GOOS=js      GOARCH=wasm  go build -o app.wasm
```

### 7. Go is simple and minimalistic

- **Small language specification**; easy to read and learn.
- **No inheritance**, no generics *(until Go 1.18)*, no unnecessary complexity.

### 8. Go has a rich standard library

- Strong built-in packages for **networking, web servers, cryptography, I/O, testing**, and more.

### 9. Go is fast

- Performance **close to C**.
- Reason: **compiled static binaries**, **efficient memory management**, **goroutines**.

### 10. Go supports automatic dependency management

- With **`go mod`** it handles **modules, versioning** and **reproducible builds**.

### 11. Minimised set of keywords, built-in functions and syntax

- Roughly **25 keywords**. One loop keyword (`for`), one way to format code.

### 12. Go has built-in tooling

> [!example] The tools ship with the language
> - `go build` — compile
> - `go test` — tests and benchmarks
> - `go fmt` — formatter (no arguments, no style debates)
> - `go vet` — static analysis
> - `go run` — compile + execute
>
> See [[08 - Go Toolchain Commands]] for the full list.

### 13. Go provides good support for parallelism

- **Goroutines multiplex onto OS threads** efficiently (M:N scheduling).

### 14. Go encourages composition over inheritance

- **No traditional OOP inheritance**; uses **interfaces** and **struct embedding**.

### 15. Go produces standalone binaries

- The compiled output contains **everything needed to run the program** — **no external dependencies**.

## Summary table

| # | Characteristic | Consequence for you |
| :-: | -------------- | ------------------- |
| 1 | Compiled | Fast startup, no VM, one binary |
| 2 | Type-safe | Errors at compile time |
| 3 | Statically typed | Types checked early |
| 4 | Garbage collected | No manual memory control, low pause |
| 5 | Concurrency built in | Goroutines + channels |
| 6 | Cross-platform | `GOOS` / `GOARCH` one-liners |
| 7 | Simple | Small spec, easy to review |
| 8 | Rich stdlib | HTTP, crypto, testing for free |
| 9 | Fast | Close to C performance |
| 10 | Dependency management | `go.mod` / `go.sum` |
| 11 | Minimal keywords | Little syntax to memorise |
| 12 | Built-in tooling | Toolchain replaces IDE plugins |
| 13 | Parallelism | Efficient core utilisation |
| 14 | Composition over inheritance | Interfaces + embedding |
| 15 | Standalone binaries | Tiny container images |

> [!tip] The design philosophy in one line
> **Less is more**: fewer keywords, one formatter, one way to test, one way to build. The trade-off is deliberate — Go gives up expressive shortcuts in exchange for code that a new team member can read on day one.

---

**Prev:** [[08 - Go Toolchain Commands]] · **Index:** [[00 - Index]] · **Next:** [[10 - Programming Paradigms]]

#go/foundations/features
