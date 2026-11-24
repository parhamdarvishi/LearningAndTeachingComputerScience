---
title: Go Toolchain Commands
chapter: 8
section: Tooling and Environment
tags:
  - golang
  - go
  - cli
  - toolchain
created: 2026-11-15
---

> [!abstract] Chapter 08 — Tooling and Environment
> In Go the **toolchain is the IDE**. Every command you need — build, test, format, vet, docs, dependencies — is a sub-command of `go`. Type `go help` and you get the entire list; this note explains what each one is for.

# 08 — Go Toolchain Commands

## The command list

> [!quote] `go help` — the commands are:
>
> | Command | Purpose |
> | ------- | ------- |
> | `go bug` | Start a **bug report** (opens the browser with environment info) |
> | `go build` | **Compile** packages and dependencies |
> | `go clean` | Remove object files and cached files |
> | `go doc` | Show **documentation** for a package or symbol |
> | `go env` | Print **Go environment** information |
> | `go fix` | Update packages to use **new APIs** |
> | `go fmt` | `gofmt` — **reformat** package sources |
> | `go generate` | Generate Go files by processing source |
> | `go get` | Add **dependencies** to the current module and install them |
> | `go install` | Compile and **install** packages and dependencies |
> | `go list` | List packages or modules |
> | `go mod` | **Module maintenance** (`init`, `tidy`, `download`, `why`, `vendor`) |
> | `go work` | **Workspace maintenance** (multi-module `go.work`) |
> | `go run` | Compile and **run** a Go program |
> | `go telemetry` | Manage **telemetry** data and settings |
> | `go test` | **Test** packages |
> | `go tool` | Run a specified Go tool (e.g. `go tool compile`, `pprof`) |
> | `go version` | Print **Go version** |
> | `go vet` | Report **likely mistakes** in packages |

## The ones you will type every day

```bash
go run .                    # compile + run the current module
go build -o app .           # produce a binary named "app"
go test ./... -race -v      # every package, race detector on, verbose output
go test -bench . -benchmem  # benchmarks with allocation stats
go fmt ./...                # reformat the whole tree
go vet ./...                # catch likely mistakes (printf args, lost cancel, etc.)
go mod tidy                 # add missing deps + remove unused ones
go mod why github.com/x/y   # explain why a dependency is in the graph
go doc fmt.Printf           # documentation without leaving the terminal
go list -m all              # the full module dependency graph
```

## Grouped by task

> [!example] Day-to-day workflow
> | Task | Command |
> | ---- | ------- |
> | Start a project | `go mod init module/name` |
> | Add a dependency | `go get github.com/gin-gonic/gin@latest` |
> | Clean up `go.mod` / `go.sum` | `go mod tidy` |
> | Build for another platform | `GOOS=linux GOARCH=amd64 go build` |
> | Run the app | `go run .` |
> | Install a CLI tool | `go install github.com/x/y@latest` |
> | Check formatting | `gofmt -l .` (lists files that need it) |

> [!example] Quality gate before a commit
> ```bash
> gofmt -l .          # must print nothing
> go vet ./...        # must print nothing
> go test ./... -race # must pass
> staticcheck ./...   # optional but recommended
> ```

> [!warning] `go get` no longer installs binaries
> In module mode `go get` only **edits `go.mod`**. To install a command by module path, use `go install package@version` — for example `go install golang.org/x/tools/gopls@latest`.

> [!tip] Every command has built-in help
> `go help build`, `go help testflag`, `go help modules`, `go help gopath` — the toolchain documents itself, and it is always the version-matched documentation.

---

**Prev:** [[07 - Workspace, GOROOT and GOPATH]] · **Index:** [[00 - Index]] · **Next:** [[09 - Go Characteristics]]

#go/tooling/commands
