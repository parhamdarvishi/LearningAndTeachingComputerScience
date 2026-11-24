---
title: Concurrency, Standard Library and HTTP
chapter: 20
section: Runtime and the Standard Library
tags:
  - golang
  - go
  - concurrency
  - stdlib
  - http
created: 2026-11-15
---

> [!abstract] Chapter 20 — Runtime and the Standard Library
> Concurrency in Go is the ability of functions to **run independently**, created with the `go` keyword. The **standard library** gives you HTTP, logging and networking without a single dependency — and HTTP itself is worth understanding before you use any framework.

# 20 — Concurrency, Standard Library and HTTP

## Concurrency

> [!quote] From the source
> Concurrency in Go is the ability for functions to run **independent of each other**. When a function is **created as a goroutine**, it is treated as an **independent unit of work** that gets **scheduled** and then executed on an **available logical processor**.

```go
func main() {
    var wg sync.WaitGroup
    for i := 0; i < 3; i++ {
        wg.Add(1)
        go func(n int) {          // goroutine — ~2 KB stack, scheduled by the Go runtime
            defer wg.Done()
            fmt.Println("worker", n)
        }(i)
    }
    wg.Wait()                     // concurrency is not parallelism — synchronise explicitly
}
```

| Goroutine | OS thread |
| --------- | --------- |
| Created by `go f()` | Created by the OS |
| ~2 KB growing stack | ~1–8 MB fixed stack |
| Multiplexed (M:N) onto threads | Scheduled by the kernel |
| Thousands / millions per process | Hundreds to a few thousand |

> [!warning] Concurrency is not parallelism
> Goroutines let work **overlap**; only multiple cores make it **simultaneous**. Always synchronise (`sync.WaitGroup`, channels) before `main` returns, and run **`go test -race`** in CI.

## The standard library

> [!quote] From the source — guarantees
> - They will **always exist** for each **minor release** of the language.
> - They will honour the **backward-compatibility promise**.
> - They are part of the **dev, build and release process** for Go.
> - They are **maintained and reviewed** by Go contributors.
> - They are **tested and benchmarked** with each new release.

> [!note] Where to find it
> - Source: **`$GOROOT/src`** (the standard library is part of the Go installation).
> - The standard library is **precompiled** as part of your Go distribution package. These precompiled files are called **archive files** — files with an **`.a`** extension.

```text
$GOROOT/src/          ← readable standard-library source
  fmt/  net/http/  io/  os/  strings/  time/  sync/  encoding/json/ …
$GOROOT/pkg/          ← precompiled archives (*.a) used by the build cache
```

## Logger

> [!quote] From the source
> Your programs have bugs, even if they haven't shown themselves yet — that is the nature of software development. **Logging** is a way to **find those bugs and learn more** about how your program is functioning. Logs can be your **eyes and ears**, providing code **tracing, profiling and analytics**. With this in mind, the standard library provides a **`log`** package that can be used with some basic configuration. You can also create **custom loggers** to implement your own specific logging needs.
>
> **Note:** `stdout` for output and `stderr` for errors.

```go
log.SetFlags(log.LstdFlags | log.Lshortfile)
log.Printf("starting server on :%d", 8080)
log.Fatalf("cannot listen: %v", err)   // logs and os.Exit(1) — deferred functions DO NOT run

// standard-library structured logging (Go 1.21+)
slog.Info("request served", "path", r.URL.Path, "status", 200)
```

> [!warning] `log.Fatal` skips `defer`
> `log.Fatal*` and `os.Exit` terminate immediately — deferred `Close()` calls never execute. Return the error up to `main()` instead and let `main` decide.

## HTTP

> [!quote] From the source
> The **HyperText Transfer Protocol (HTTP)** is a network protocol for exchanging data between **clients** and **servers**.

> [!quote] Main use of HTTP (source, translated)
> - It is the **foundation of the web**.
> - Every time you visit a website (for example `google.com`), your **browser sends an HTTP request** to the server.
> - The server returns responses such as **HTML pages, images** or **files**.

### Characteristics of HTTP

> [!info] Three properties
> - **It is stateless** — after sending a request and receiving the response, neither client nor server retains any information about the exchanged request.
> - **It is connectionless** — the connection is open between client and server; once the client has received the response, the connection is closed. It is not permanent.
> - **It is independent of the media** — the server can transmit any media as long as client and server "agree" on exchanging the content. (This is what headers are for: JSON, images, XML.)

> [!quote] Overview (from the source)
> HTTP is a **protocol** for fetching resources such as HTML documents. It is the foundation of any data exchange on the Web and it is a **client-server protocol**, which means requests are initiated by the recipient, usually the web browser. A complete document is typically constructed from resources such as text content, layout instructions, images, videos and scripts. Clients and servers communicate by exchanging **individual messages** (as opposed to a stream of data). The messages sent by the client are called **requests** and the messages sent by the server as an answer are called **responses**.

```text
CLIENT                                                   SERVER
  │                                                        │
  │   Verb + URI + Parameters + Headers                    │
  │ ──────────────────────────────────────────────────────►│
  │                                                        │
  │   Status Code + payload (optional) + Headers           │
  │ ◄──────────────────────────────────────────────────────│
  │                                                        │
(Browser or another application)
```

### Anatomy of a URI

```text
  https://user:pass@api.example.com:443/v1/users?page=2#results
  ╰─┬─╯   ╰───┬───╯ ╰──────┬──────╯╰┬╯╰────┬───╯╰──┬──╯╰──┬──╯
  scheme  userinfo       host     port   path   query  fragment
         ╰──────────── authority ──────╯
```

| Term | Meaning |
| ---- | ------- |
| **URI** | Identifier of a resource (can be relative) |
| **URL** | A URI that also says **where** to find it (`scheme://host/path`) |
| **Verb / method** | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| **Status code** | `200`, `404`, `500`, … |
| **Header** | Metadata: `Content-Type`, `Authorization`, … |

### A server with the standard library

```go
mux := http.NewServeMux()
mux.HandleFunc("GET /users/{id}", func(w http.ResponseWriter, r *http.Request) {
    id := r.PathValue("id")
    w.Header().Set("Content-Type", "application/json")
    fmt.Fprintf(w, `{"id":%q}`, id)
})

srv := &http.Server{
    Addr:              ":8080",
    Handler:           mux,
    ReadHeaderTimeout: 5 * time.Second,   // never ship a server without timeouts
}
log.Fatal(srv.ListenAndServe())
```

> [!tip] Always set timeouts
> The zero-value `http.Server` has **no timeouts** — a single slow client can hold a connection forever (Slowloris). Set `ReadHeaderTimeout`, `ReadTimeout`, `WriteTimeout` and `IdleTimeout`.

> [!example] Model binding to JSON
> ```go
> type User struct {
>     ID   string `json:"id"`
>     Name string `json:"name"`
> }
>
> json.NewDecoder(r.Body).Decode(&user)
> json.NewEncoder(w).Encode(user)
> ```
> The struct tags control the wire format — details in [[24 - Data Structures - Arrays, Slices and Maps]].

---

**Prev:** [[19 - Interfaces, Embedding and defer]] · **Index:** [[00 - Index]] · **Next:** [[21 - Built-in Functions and nil]]

#go/runtime/concurrency
