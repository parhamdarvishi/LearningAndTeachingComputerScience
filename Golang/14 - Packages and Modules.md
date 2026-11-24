---
title: Packages and Modules
chapter: 14
section: Language Foundations
tags:
  - golang
  - go
  - packages
  - modules
  - imports
created: 2026-11-15
---

> [!abstract] Chapter 14 — Language Foundations
> In Go, a **package** is a directory of `.go` files that forms one unit of compiled code and one namespace. A **module** is the project itself, identified by `go.mod`. This chapter covers naming, visibility, `main` vs library packages, imports and `init`.

# 14 — Packages and Modules

## What is a package?

> [!quote] From the source
> In Go (Golang), a **package** is a way to **organise and reuse code**. It is one of the core building blocks of the language.
>
> A **package** is a **directory** that contains one or more `.go` files and provides a **namespace** for related functionality. **Every Go file belongs to exactly one package** (declared at the top of the file using `package <name>`).

> [!quote] From the source (translated)
> A **package** is a set of Go files that together form one **unit of code**.

| Benefit | Meaning |
| ------- | ------- |
| **Code organisation** | Grouping related functionality |
| **Encapsulation** | Controlling what is **exported (public)** vs **unexported (private)** |
| **Reusability** | Allowing other packages to import and use your code |
| **Dependency management** | Enabling **modular** development |

> [!quote] From the source (translated)
> The idea is to separate **semantic units of functionality** into different packages. — *Go In Action*

```text
myapp/
├── go.mod                  module myapp
├── main.go                 package main      ← executable
├── internal/
│   └── store/
│       ├── store.go        package store     ← library
│       └── memory.go       package store
└── utils/
    └── strings.go          package utils     ← library
```

## Package naming conventions

> [!quote] From the source
> - Use the name of the **directory** containing the package.
> - Use **short, concise, lowercase** names, because they will be typed often while you develop.
> - A **unique** name is **not** required.

```go
package store     // short, lowercase, matches the folder
package StoreMgr  // capitalised, acronym — not idiomatic
package utils_pkg // underscores — not idiomatic
```

## Types of package

> [!example] Two kinds
> **1. `main` package**
> - Must contain a `main()` function.
> - Compiles into an **executable binary**.
>
> **2. Library (non-`main`) packages**
> - Provide **reusable code**.
> - Do **not** compile into executables by themselves.

> [!quote] The `main` package
> The package name `main` has **special meaning** in Go. It designates to the Go command that this package is **intended to be compiled into a binary executable**. All executable programs you build in Go must have a package called `main`.
>
> When the compiler encounters the `main` package it must also find a **function called `main()`**; otherwise no binary is created. `main()` is the **entry point**, so without it the program has no starting point. The name of the final binary is the name of the directory the `main` package is declared in.

> [!warning] One package per directory
> From the source (translated): *each folder has its own **package**, and all `.go` files inside that folder must declare the **same** package name.* You **cannot** have both `package main` and `package xxxx` in one folder — the build fails with *"found packages main and xxxx"*.

## Exported vs unexported

> [!quote] From the source
> In Go, visibility is determined by **capitalisation**:
> - Functions, types and variables starting with **capital letters** are *exported* (public).
> - Those starting with **lowercase letters** are *unexported* (private).

```go
func PublicFunc()  {}   // exported   — visible from other packages
func privateFunc() {}   // unexported — visible only inside this package

type User struct {
    Name  string   // exported field
    email string   // unexported field
}
```

> [!info] An unexported type can still escape
> As the source notes: a function can **return a value of an unexported type**, and that value is accessible by any calling function, even one declared in a **different package**. The caller cannot *name* the type, but it can use the value and its exported methods.

> [!tip] Related: `struct` fields follow the same rule
> From the source (translated): *inside a `struct`, if a field starts with a lowercase letter, the `export` rules still apply.* So `User.email` is invisible outside its package — this is how Go does encapsulation. See [[23 - OOP in Go vs CSharp]].

## Import

> [!example] Importing packages by module path
> ```go
> import "fmt"
> import "myapp/utils"
> ```
>
> Or grouped:
> ```go
> import (
>     "fmt"
>     "myapp/utils"
> )
> ```
>
> ```go
> import (
>     _ "github.com/lib/pq"     // blank import — side effects only (init / driver registration)
>     . "fmt"                   // dot import — discouraged, pollutes the namespace
>     l "myapp/logger"          // alias — useful when two packages share a name
> )
> ```

> [!info] Convention: package name == last element of the import path
> `import "math/rand"` → you use `rand.Intn`. `import "net/http"` → you use `http.Get`. The compiler does **not** require this, but `go vet` and every linter will complain when you break it.

## Remote imports and `go get`

> [!quote] From the source
> There is a huge trend towards sharing code via **distributed version control systems (DVCS)** such as GitHub, Launchpad and Bitbucket. Go tooling has **built-in support** for **fetching source code** from these sites.
>
> When you build a program with a remote import path, the tooling fetches the package from the DVCS and places it in the module cache at the location matching the URL. Fetching is done with **`go get`**, which is **recursive**: it walks the source tree and fetches every dependency it finds.

```go
import "github.com/spf13/viper"     // a URL in the import path
```

```bash
go get github.com/spf13/viper@latest   # add + download (edits go.mod / go.sum)
go get -u ./...                        # update dependencies of the current module
go mod tidy                            # remove unused, add missing
```

> [!info] What is a DVCS?
> **DVCS = Distributed Version Control System** — a type of version control system where **every developer has a complete copy of the repository, including its history**, on their own computer. **Git** is the most popular DVCS.

## What is a module?

> [!quote] From the source (translated)
> A **module** is the whole Go project, whose **identity and dependencies** are declared in the **`go.mod`** file.

```text
module github.com/you/myapp

go 1.23

require (
    github.com/gin-gonic/gin v1.10.0
    go.uber.org/zap v1.27.0
)
```

| File | Purpose |
| ---- | ------- |
| **`go.mod`** | Module path, Go version, direct dependencies |
| **`go.sum`** | Cryptographic checksums — guarantees reproducible builds |
| **`go.work`** | Optional multi-module workspace |

## `init`

> [!quote] From the source
> All the `init` functions discovered by the compiler are scheduled to be executed **prior** to the `main` function being executed.
>
> The `init` functions are great for **setting up packages**, **initialising variables**, or performing any other **bootstrapping** you may need before the program runs.

```go
package db

var conn *sql.DB

func init() {
    // runs before main(), exactly once per package, in dependency order
    conn = mustConnect()
}
```

> [!warning] `init` rules of thumb
> - Runs **once**, after package-level variables are initialised, **before `main()`**.
> - Runs in **dependency order** — a package's `init` runs after the `init` of everything it imports.
> - No arguments, no return value, and it **cannot be called** explicitly.
> - Prefer an explicit `New(...)` constructor when ordering or error handling matters; use `init` for driver registration and simple defaults.

> [!info] `init` and the blank identifier
> `init` is usually understood together with the blank identifier `_` — importing a package as `_ "driver"` runs its `init()` (e.g. `sql.Register`) **without** giving you a name to use.

---

**Prev:** [[13 - fmt Package and Strings]] · **Index:** [[00 - Index]] · **Next:** [[15 - Variables and Zero Values]]

#go/foundations/packages
