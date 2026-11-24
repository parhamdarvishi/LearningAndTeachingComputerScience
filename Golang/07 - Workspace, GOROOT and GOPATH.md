---
title: Workspace, GOROOT and GOPATH
chapter: 7
section: Tooling and Environment
tags:
  - golang
  - go
  - gopath
  - goroot
  - modules
created: 2026-11-15
---

> [!abstract] Chapter 07 — Tooling and Environment
> Two environment variables explain where Go looks for things: **`GOROOT`** (where the SDK is installed) and **`GOPATH`** (where your downloads, binaries and caches live). Since **Go modules** (1.11) you rarely touch `GOPATH` by hand — but you still need to know what it is.

# 07 — Workspace, GOROOT and GOPATH

## What a workspace is

> [!quote] From the source
> A **workspace** is the folder used for a project — each project is expected to live inside its own workspace. After installation you can inspect this with **`go env`**.

```bash
go env GOROOT GOPATH GOBIN GOMODCACHE
```

## Classic workspace layout (`GOPATH`)

> [!example] The three directories
> | Folder | Contents |
> | ------ | -------- |
> | **`src`** | Source files — **project code** and shared libraries |
> | **`pkg`** | Non-executable files and shared libraries (compiled packages, module cache) |
> | **`bin`** | Executables installed with **`go install`** |

```text
$GOPATH/
├── src/                     ← project code + third-party source (old style)
│   └── github.com/you/app/
├── pkg/                     ← compiled archives / module cache
│   └── mod/                 ← downloaded modules (GOMODCACHE)
└── bin/                     ← `go install` output, e.g. mycli.exe
```

> [!warning] The `src` layout is legacy
> Before modules, **all** code had to live in `$GOPATH/src/github.com/...`. With `go mod`, a project can live **anywhere** and its dependencies are declared in `go.mod`. Keep `bin` on your `PATH` — that part still matters.

## GOROOT vs GOPATH

> [!info] The one-sentence difference
> **`GOROOT`** tells Go *where the Go SDK itself is installed*; **`GOPATH`** is the location Go uses for *your downloaded/installed Go packages and tools*.

| Variable | Meaning | Typical value |
| -------- | ------- | ------------- |
| **`GOROOT`** | Where the Go SDK is installed | `C:\Program Files\Go` (Windows), `/usr/local/go` (Linux/macOS) |
| **`GOPATH`** | Your workspace for downloads and installed tools | `C:\Users\<you>\go`, `~/go` |
| **`GOBIN`** | Where `go install` puts binaries (defaults to `$GOPATH/bin`) | empty → `$GOPATH/bin` |
| **`GOMODCACHE`** | Where module versions are cached | `$GOPATH/pkg/mod` |

> [!quote] From the source
> - **GOROOT and GOPATH are two different environment variables**, and with modern Go modules you usually don't need to manage `GOPATH` manually.
> - **GOROOT** tells Go *where the Go SDK itself is installed*. For example: `C:\Users\Asus\go`-style paths are `GOPATH`, while the SDK lives in `GOROOT`.
> - Go knows that `fmt` is part of the **standard library inside `GOROOT`**.
> - **GOPATH** is the location Go uses for **your downloaded/installed Go packages and tools**.

```text
C:\
├── Program Files\Go\        ← GOROOT  (the SDK: bin/, src/, pkg/)
│   └── src\fmt\             ← the standard library source
└── Users\you\go\            ← GOPATH  (default on Windows)
    ├── pkg\mod\             ← downloaded modules
    └── bin\                 ← installed executables
```

> [!tip] You almost never set GOROOT
> The installer sets it. Setting `GOROOT` by hand is a common cause of broken toolchains. If you need to override something, override **`GOPATH`** or **`GOBIN`**, not `GOROOT`.

## Module mode vs GOPATH mode

| | GOPATH mode (legacy) | Module mode (today) |
| -- | -------------------- | ------------------- |
| Project location | must be inside `$GOPATH/src` | anywhere on disk |
| Dependencies | `go get` into `$GOPATH/src` | `go.mod` + `go.sum`, cached in `GOMODCACHE` |
| Versions | one version per workspace (reproducibility problems) | per module, reproducible |
| Enable with | `GO111MODULE=off` | default since Go 1.16 |

> [!success] The practical takeaway
> Create a folder anywhere → `go mod init module/name` → write code → `go build`. `GOROOT` and `GOPATH` become invisible implementation details unless you are debugging tooling or publishing CLIs with `go install`.

---

**Prev:** [[06 - Interpreted vs Compiled]] · **Index:** [[00 - Index]] · **Next:** [[08 - Go Toolchain Commands]]

#go/tooling/environment
