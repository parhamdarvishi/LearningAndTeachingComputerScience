---
title: Long-lived vs Short-lived HttpClient
chapter: 4
section: Lifetime and DNS
tags:
  - http-client
  - lifetime
  - socket-exhaustion
  - connection-pooling
  - dns
created: 2026-11-15
---

> [!abstract] Chapter 04 — Lifetime and DNS
> **Long-lived** vs **short-lived** describes how long an `HttpClient` instance lives and how it is managed. The choice affects **performance**, **resource usage** and **reliability** of every outbound call — and it is a genuine trade-off, not a matter of taste.

# 04 — Long-lived vs Short-lived HttpClient

> [!quote] From the source
> *"refer to the lifespan of the HttpClient instance and how it's managed in your application. This distinction is important because it affects performance, resource usage, and reliability of your HTTP calls."*

## Side by side

| | 🔴 Short-lived | 🟢 Long-lived |
| --- | --- | --- |
| **Definition** | A **new `HttpClient` instance per request / per operation**, disposed immediately after | One instance (or one pooled handler) **reused** across many requests, for the whole app lifetime |
| **Typical code** | `using var client = new HttpClient();` | `static readonly HttpClient`, a singleton, or `IHttpClientFactory` |
| **Wins on** | Isolation — no shared mutable state | Connections, ports, TLS handshakes, throughput |
| **Loses on** | Sockets, ports, TLS cost, memory churn | DNS changes (stale IP), shared mutable state (`DefaultRequestHeaders`) |

## Short-lived HttpClient

> [!danger] Definition and problem
> **Definition:** create a new `HttpClient` for every request or operation, and dispose it immediately after.
>
> **Problem:** this can lead to **socket exhaustion**, because **each `HttpClient` instance creates new underlying HTTP connections** that may not close immediately due to TCP **`TIME_WAIT`** states.
>
> **Result:** degraded performance and runtime errors under high load — the sockets run out long before the CPU does.

> [!info] Why `using` does not save you
> Disposing an `HttpClient` closes *logical* connections, but the operating system keeps the socket in `TIME_WAIT` for a while — the port is **not** reusable yet. Creating hundreds of clients per second on a busy server therefore burns hundreds of ports per second. The detail is in [[05 - Port Exhaustion]].

## Long-lived HttpClient

> [!success] Definition and benefits
> **Definition:** reuse the same `HttpClient` instance for multiple requests throughout the lifetime of the application (or a long period).
>
> **Benefits:**
> - avoids **socket exhaustion**;
> - **reuses underlying TCP connections** (connection pooling);
> - improves **performance for multiple requests** — a new TLS handshake is expensive, a pooled keep-alive connection is nearly free.

> [!warning] Potential issues
> - **DNS changes are not picked up** unless the client is recreated periodically — the pooled connection keeps pointing at the old IP.
> - Some settings on `HttpClient` (headers, timeout) **need careful management**, because `DefaultRequestHeaders` and `BaseAddress` become **global mutable state**: concurrent calls that mutate them race.

> [!info] The lifecycle picture
> ```text
>   SHORT-LIVED                          LONG-LIVED (or pooled)
>   ────────────                          ──────────────────────
>   request 1 → new HttpClient → socket       HttpClient (once)
>   request 2 → new HttpClient → socket            │
>   request 3 → new HttpClient → socket            ├─ socket ─┐
>                  ✘ ports in TIME_WAIT            ├─ socket ─┼─ reused pool
>                  ✘ new TLS handshake             └─ socket ─┘
>                                                  ✔ few connections, many requests
>                                                  ✔ TLS handshake once per connection
> ```

## Where `IHttpClientFactory` lands

> [!important] The factory is *both*
> The clients returned by `IHttpClientFactory` are **short-lived** (create, use, dispose — it costs nothing), while the **handlers and their connection pools are long-lived** (2 minutes by default). You get the pooling benefit of a long-lived client and the isolation of a short-lived one.

| Piece | Lifetime | Why |
| ----- | -------- | --- |
| `HttpClient` from `CreateClient` | **short** — per operation | cheap wrapper, no mutable shared state |
| `HttpMessageHandler` | **long** — `HandlerLifetime`, default 2 min | owns the socket pool, refreshes DNS on rotation |
| `IHttpClientFactory` itself | **singleton** | holds the handler cache |

> [!example] Long-lived *and* DNS-aware without the factory
> ```csharp
> public static class ApiClient
> {
>     private static readonly HttpClient Shared = new(new SocketsHttpHandler
>     {
>         PooledConnectionLifetime = TimeSpan.FromMinutes(5),   // ← refreshes DNS
>         PooledConnectionIdleTimeout = TimeSpan.FromMinutes(2)
>     })
>     {
>         BaseAddress = new Uri("https://api.restful-api.dev"),
>         Timeout = TimeSpan.FromSeconds(30)
>     };
>
>     public static Task<List<Product>?> GetProductsAsync(CancellationToken ct)
>         => Shared.GetFromJsonAsync<List<Product>>("objects", ct);
> }
> ```
> `PooledConnectionLifetime` is what turns a long-lived client from *"fast but DNS-blind"* into *"fast and correct"*: the pool is drained and rebuilt after that interval.

> [!tip] Rule of thumb
> - **Server / long-running app** → one long-lived, pooled handler (factory or `static` + `PooledConnectionLifetime`). Never `new HttpClient()` per call.
> - **Short-lived process** (CLI, function with a single call) → a `using var client` is fine; there is nothing to exhaust.

---

**Prev:** [[03 - Typed HttpClient]] · **Index:** [[00 - Index]] · **Next:** [[05 - Port Exhaustion]]

#http-client/lifetime
