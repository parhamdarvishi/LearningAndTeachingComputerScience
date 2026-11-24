---
title: Interpreted vs Compiled
chapter: 6
section: Tooling and Environment
tags:
  - golang
  - go
  - compiler
  - performance
created: 2026-11-15
---

> [!abstract] Chapter 06 — Tooling and Environment
> Go is a **compiled** language. Understanding what that means — and how it differs from an **interpreted** language like Python or JavaScript — explains Go's **speed**, its **build step**, and why you ship a single binary instead of source code.

# 06 — Interpreted vs Compiled

## How code is executed

### Compiled languages

> [!quote] Compiled language
> - Before execution, the **entire source code** is converted to **machine code (binary)** by a **compiler**.
> - The final file then runs **without needing the compiler**.
> - Examples: **C, C++, Rust, Go**

### Interpreted languages

> [!quote] Interpreted language
> - The code is **read and executed line by line** by an **interpreter**.
> - No executable file has to be produced beforehand.
> - Examples: **Python, JavaScript, PHP, Ruby**

```text
COMPILED                                INTERPRETED
source.go ─► compiler ─► binary ─► CPU   source.py ─► interpreter ─► CPU
              (once, up front)                    (line by line, every run)
```

## Comparison — the five axes

### 1. Execution speed

| | Verdict |
| -- | ------- |
| **Compiler** | ✅ **Very fast** — the program was converted to machine code once and runs **directly on the CPU** |
| **Interpreter** | ❌ **Slower** — at run time the interpreter must **analyse and execute** the code line by line |

### 2. Development and debugging time

| | Verdict |
| -- | ------- |
| **Compiled** | Debugging is **slower**: every change requires the whole program to be **compiled** again (Go's fast compiler softens this a lot) |
| **Interpreted** | The code runs and you **see the error immediately** — no build step |

### 3. Portability

| | Verdict |
| -- | ------- |
| **Compiled** | The binary is built for **one OS / CPU architecture**. A program compiled on Windows **will not run** on Linux |
| **Interpreted** | More portable: as long as the **interpreter** exists on the machine, the code runs |

> [!info] Go fixes this with `GOOS` / `GOARCH`
> Cross-compilation is one command: `GOOS=linux GOARCH=arm64 go build`. You get a Linux/ARM binary from a Windows machine — something C toolchains need a whole setup for.

### 4. Security and distribution

| | Verdict |
| -- | ------- |
| **Compiler** | Source code is usually **not** distributed (only the executable) → **more secure**, harder to decompile |
| **Interpreter** | Source code is shipped (e.g. **JS, Python**) → **less secure**, easier to reverse engineer |

### 5. Deployment footprint

| | Verdict |
| -- | ------- |
| **Compiled (Go)** | **One static binary**, no runtime, no VM → perfect for containers and scratch images |
| **Interpreted** | Needs the interpreter / runtime installed on the target machine |

## The two models side by side

> [!example] Compiled pipeline
> ```text
> C, C++, Go, Fortran, Pascal
>         │
>         ▼
>    ┌──────────────┐
>    │  "Compiling" │
>    └──────────────┘
>         │
>         ▼
>   Ready to Run!   ← single executable
> ```

> [!example] Interpreted pipeline
> ```text
> Python, PHP, Ruby, JavaScript
>         │
>         ▼
>    ┌───────────────┐
>    │ "Interpreting"│  (every single run)
>    └───────────────┘
>         │
>         ▼
>    Ready to Run!
> ```

> [!warning] "Compiled" ≠ "no errors at run time"
> The compiler catches **type errors** and **undefined identifiers**, but not `nil` dereferences, out-of-range indexes or deadlocks. That is what `go vet`, the race detector (`-race`) and tests are for.

> [!tip] Go is a hybrid in practice
> `go run` feels like an interpreted language (one command, no separate build step), but under the hood it **compiles to a binary first** and then executes it. You get the safety of a compiler with the ergonomics of a script.

> [!quote] Image sources
> Diagrams reproduced from the source material, originally from **quora.com**.

---

**Prev:** [[05 - Ecosystem Packages]] · **Index:** [[00 - Index]] · **Next:** [[07 - Workspace, GOROOT and GOPATH]]

#go/tooling/compilation
