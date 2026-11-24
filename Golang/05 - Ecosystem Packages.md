---
title: Ecosystem Packages
chapter: 5
section: Tooling and Environment
tags:
  - golang
  - go
  - packages
  - ecosystem
created: 2026-11-15
---

> [!abstract] Chapter 05 — Tooling and Environment
> The Go standard library covers a lot, but four areas almost always pull in a third-party package: **CLI / TUI**, **web**, **database access (ORM)** and **logging**. This is the short list you will meet in nearly every Go codebase.

# 05 — Ecosystem Packages

## Building CLI and TUI

| Package | Kind | Notes |
| ------- | ---- | ----- |
| **Cobra** | CLI | The de-facto standard: commands, sub-commands, flags, shell completion. Used by Kubernetes, Hugo, GitHub CLI |
| **urfave/cli** | CLI | Lighter alternative, quick single-binary apps |
| **Bubble Tea** | TUI | Elm-architecture terminal UI: forms, lists, spinners |

```go
// Cobra — the shape of a command
var rootCmd = &cobra.Command{
    Use:   "mycli",
    Short: "My CLI tool",
    Run: func(cmd *cobra.Command, args []string) {
        fmt.Println("hello from the cli")
    },
}

func main() { rootCmd.Execute() }
```

## Web development

| Package | Kind | Notes |
| ------- | ---- | ----- |
| **`net/http`** | Standard library | The baseline — `http.HandleFunc`, `http.Server`, `http.Client`. Everything else wraps this |
| **Gin** | Framework | Fast, very popular, minimalist router with middleware |
| **Echo** | Framework | Clean API, strong middleware ecosystem, good docs |
| **Fiber** | Framework | Built on **fasthttp**, Express-like feel |
| **Beego** | Framework | Batteries included: ORM, MVC, admin UI |

```go
// net/http — zero dependencies
http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
    w.Write([]byte("ok"))
})
http.ListenAndServe(":8080", nil)
```

> [!tip] Start with `net/http`
> Go's standard library already ships a production-grade HTTP server. Learn `net/http` first; reach for **Gin** or **Echo** only when routing groups, binding and validation would otherwise be written by hand.

## ORM and database access

| Package | Kind | Notes |
| ------- | ---- | ----- |
| **`pgx`** | Driver | The high-performance PostgreSQL driver (also a toolkit: pooling, `CopyFrom`, types) |
| **GORM** | ORM | Full ORM: models, migrations, associations, hooks, soft delete |

> [!info] Driver vs ORM
> `pgx` is raw and explicit — you write SQL. `GORM` maps structs to tables. Many Go teams use `database/sql` + `sqlc` or `pgx` and avoid the ORM entirely for performance-critical paths.

## Logging

| Package | Notes |
| ------- | ----- |
| **zerolog** | Zero-allocation, structured JSON logging; extremely fast |
| **zap** (Uber) | Structured, typed, high performance; the most widely used in production |

```go
// zap — structured logging
logger, _ := zap.NewProduction()
defer logger.Sync()
logger.Info("request served",
    zap.String("path", r.URL.Path),
    zap.Int("status", 200),
)
```

> [!warning] `log` is fine for tools, not for services
> The standard `log` package writes plain text to `stderr`. For services you want **structured** logs (JSON key/value), so log aggregators can index fields — that is what `zap` and `zerolog` provide. `log/slog` (Go 1.21+) is the new standard-library answer.

## Real-time communication

| Package | Notes |
| ------- | ----- |
| **Melody** | Minimal WebSocket framework: broadcast rooms, `OnConnect` / `OnDisconnect` hooks |
| **Centrifugo** | Scalable real-time messaging server (WebSocket, SSE, HTTP-streaming) with channels and presence |

> [!example] Which one do I need?
> - One process, simple socket handling → **Melody**.
> - Many users, horizontally scaled, presence and channels → **Centrifugo** as a separate server, with Go only publishing messages.

---

**Prev:** [[04 - Code Editors and Extensions]] · **Index:** [[00 - Index]] · **Next:** [[06 - Interpreted vs Compiled]]

#go/tooling/ecosystem
