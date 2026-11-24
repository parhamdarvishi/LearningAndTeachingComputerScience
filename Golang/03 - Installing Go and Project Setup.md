---
title: Installing Go and Project Setup
chapter: 3
section: Introduction to Go
tags:
  - golang
  - go
  - install
  - setup
created: 2026-11-15
---

> [!abstract] Chapter 03 — Introduction to Go
> Install the **Go SDK** from the official site, verify it with `go version`, then create your **first module** with `go mod init`. That is the entire setup — no virtual machine, no runtime installer, no framework.

# 03 — Installing Go and Project Setup

## 1. Install the SDK

> [!quote] Download
> - [https://go.dev/](https://go.dev/) — the official home page
> - [https://go.dev/doc/install](https://go.dev/doc/install) — the installation guide (Windows, Linux, macOS)

```bash
# Verify the installation
go version
# go version go1.23.x windows/amd64
```

## 2. Setup per operating system

| OS | How to install |
| -- | -------------- |
| **Windows** | MSI installer from the official site → `C:\Program Files\Go` |
| **Linux** | Download the tarball and extract to `/usr/local/go`, or use the package manager |
| **macOS** | PKG installer, or `brew install go` |

> [!tip] Setup in Linux (manual)
> ```bash
> wget https://go.dev/dl/go1.23.x.linux-amd64.tar.gz
> sudo rm -rf /usr/local/go && sudo tar -C /usr/local -xzf go1.23.x.linux-amd64.tar.gz
> export PATH=$PATH:/usr/local/go/bin      # add to ~/.profile
> go version
> ```

> [!tip] Setup in Windows
> 1. Run the **MSI** installer and accept the default path.
> 2. The installer adds `C:\Program Files\Go\bin` to `PATH`.
> 3. Open a **new** terminal and run `go version`.
> 4. Optionally set `GOPATH` (default `%USERPROFILE%\go`).

## 3. Install an IDE

> [!info] Editor
> Any editor works, but **VS Code + the Go extension** (or **GoLand**) gives you format-on-save, debugging and `gopls` autocompletion. Details in [[04 - Code Editors and Extensions]].

## 4. Articles — installation and first project

> [!quote] Further reading
> - [How to set up a Go development environment (Medium)](https://medium.com/codex/how-to-set-up-a-go-development-environment-67b4b002182e)
> - [Getting started with Go and the web — Hello World (dev.to)](https://dev.to/markmunyaka/getting-started-with-go-and-the-web-hello-world-nal)
> - [Hello, World! (learn-golang.org)](https://www.learn-golang.org/en/Hello%2C_World%21)

## 5. Create a project — the five steps

> [!example] Step by step
> 1. **Create a folder** — e.g. `helloworld`.
> 2. **Initialise the module:**
>    ```bash
>    go mod init helloworld
>    ```
> 3. Go creates a file with a `.go` extension → **`main.go`**.
> 4. **Create the `main` function** inside it.
> 5. **Format & run:**
>    ```bash
>    gofmt -w main.go     # or save in VS Code with format-on-save
>    go run main.go
>    # or
>    go build . && ./helloworld
>    ```

```text
helloworld/
├── go.mod          ← module name + Go version + dependencies
└── main.go         ← package main + func main()
```

> [!warning] `go mod init` is required
> Outside `GOPATH`, a folder without a `go.mod` cannot resolve imports. Always start with `go mod init <module-name>` — the module name is usually the repository path, e.g. `github.com/you/helloworld`.

## 6. Build vs run

| Command | What it does | When to use |
| ------- | ------------ | ----------- |
| `go run .` | Compiles to a temp dir and executes | Development / quick feedback |
| `go build .` | Produces a **binary** in the current folder | Shipping / benchmarking startup |
| `go install` | Compiles and puts the binary in `$GOPATH/bin` | Installing your CLI tools |

> [!success] You are ready
> If `go run main.go` prints a line, the SDK, the module and the editor are all configured. Move on to [[12 - Hello World]] for the code itself.

---

**Prev:** [[02 - Why Learn Go]] · **Index:** [[00 - Index]] · **Next:** [[04 - Code Editors and Extensions]]

#go/introduction/setup
