---
title: Hello World
chapter: 12
section: Language Foundations
tags:
  - golang
  - go
  - hello-world
  - basics
created: 2026-11-15
---

> [!abstract] Chapter 12 — Language Foundations
> The smallest complete Go program, built the way the source material does it: **create a folder**, **`go mod init`**, **write `main.go`**, **format**, **run**.

# 12 — Hello World

## The steps

> [!example] Original walkthrough
> 1. **Create a folder** — e.g. `helloworld`.
> 2. **Command:** `go mod init helloworld`
> 3. It will create a file with a `.go` extension → **`main.go`**.
> 4. **Create the `main` function.**
> 5. **Auto-format** the file (`gofmt`, or VS Code format-on-save).
> 6. **`go build`** or **`go run .\main.go`**

## The code

```go
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}
```

> [!info] Every line explained
> | Line | Meaning |
> | ---- | ------- |
> | `package main` | This file belongs to the **`main` package** — the compiler knows it must produce an **executable** |
> | `import "fmt"` | Import the **format** package from the standard library |
> | `func main()` | The **entry point**; Go looks for exactly this name |
> | `fmt.Println` | Prints its arguments followed by a **newline** |

## Run it

```bash
go run main.go       # compile + execute in one step
# Hello, World!

go build -o helloworld .
./helloworld         # Windows: .\helloworld.exe
# Hello, World!
```

## The project it lives in

```text
helloworld/
├── go.mod        ← created by `go mod init helloworld`
└── main.go       ← the code above
```

> [!info] `go.mod`
> ```text
> module helloworld
>
> go 1.23
> ```
> The **module path** (`helloworld`) becomes the **import prefix** for your own packages, e.g. `import "helloworld/utils"`.

> [!warning] Two things go wrong first
> 1. **`package main` but no `func main()`** → `runtime.main_main·f: function main is undeclared in the main package`.
> 2. **Running a file in a folder without `go.mod`** outside `GOPATH` → `go: cannot find main module`. Run `go mod init` first.

> [!tip] Keyboard shortcut
> In VS Code press **`Ctrl+F5`** (Run Without Debugging) with the Go extension installed — it compiles to a temp file and runs, exactly like `go run`.

## From Hello World to a service

```go
package main

import (
    "fmt"
    "net/http"
)

func main() {
    http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
        fmt.Fprintln(w, "Hello, World!")
    })
    http.ListenAndServe(":8080", nil)
}
```

> [!success] Same program, bigger surface
> No framework, no config file, no dependency — `net/http` is in the standard library. That is why Go is popular for small services and CLI tools: the gap between *"Hello, World!"* and *"runnable service"* is about **five lines**.

---

**Prev:** [[11 - Software Design Principles]] · **Index:** [[00 - Index]] · **Next:** [[13 - fmt Package and Strings]]

#go/foundations/hello-world
