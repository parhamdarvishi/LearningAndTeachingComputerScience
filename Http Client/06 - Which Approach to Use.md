---
title: Which Approach to Use
chapter: 6
section: Lifetime and DNS
tags:
  - http-client
  - static-httpclient
  - pooledconnectionlifetime
  - ihttpclientfactory
  - typed-client
created: 2026-11-15
---

> [!abstract] Chapter 06 — Lifetime and DNS
> The decision slide. **`static` + `PooledConnectionLifetime`** solves both port exhaustion *and* DNS changes; **`IHttpClientFactory`** centralises configuration but returns **short-lived** clients; a **typed client** gives you the factory's configurability *and* a real abstraction.

# 06 — Which Approach to Use

> [!quote] From the source
> - Use a **`static`** or instance with a singleton **`HttpClient` + `PooledConnectionLifetime`** configured, since this solves both port exhaustion and tracking DNS changes.
> - Use **`IHttpClientFactory`** if you want to move the configuration to one place, but remember that **clients are meant to be short-lived**.
> - Use a **typed client** if you want the **`IHttpClientFactory`** configurability. *(the trailing `pS` in the original note is OCR noise)*

## The three options, compared

| | `static` + `PooledConnectionLifetime` | `IHttpClientFactory` (named) | Typed client |
| --- | --- | --- | --- |
| **Registration** | none — a `static readonly` field | `AddHttpClient("name", …)` | `AddHttpClient<TService>(…)` |
| **Solves port exhaustion** | ✅ | ✅ (pooled handler) | ✅ (pooled handler) |
| **Picks up DNS changes** | ✅ via `PooledConnectionLifetime` | ✅ via `HandlerLifetime` (default 2 min) | ✅ via `HandlerLifetime` |
| **Configuration in one place** | ❌ (inside the class) | ✅ | ✅ |
| **Testable / fakeable** | ❌ hard to substitute | ✅ (`IHttpClientFactory`) | ✅ best — fake `TService` |
| **Resilience pipeline** | manual (Polly around the call) | `.AddPolicyHandler(…)` | `.AddStandardResilienceHandler()` |
| **Cost / ceremony** | lowest | medium | medium |
| **Best for** | a single, global, hot client | several callers of one API by name | **an integration you own** |

## Option 1 — `static` + `PooledConnectionLifetime`

```csharp
public static class ApiClient
{
    private static readonly HttpClient Shared = new(new SocketsHttpHandler
    {
        PooledConnectionLifetime = TimeSpan.FromMinutes(5),      // DNS refresh
        AutomaticDecompression = DecompressionMethods.All,
        EnableMultipleHttp2Connections = true,
        MaxConnectionsPerServer = 100
    })
    {
        Timeout = TimeSpan.FromSeconds(30)
    };
}
```

> [!success] Why this is the cheapest correct answer
> One connection pool for the whole process → **no port exhaustion**. `PooledConnectionLifetime` forces the pool to be rebuilt periodically → **DNS is re-resolved**. No DI wiring, no factory, no magic strings.

> [!warning] What you give up
> The class is hard to unit-test (no seam for a fake), the configuration is buried in code rather than `Program.cs`, and every consumer shares one `Timeout` and one set of default headers. `DefaultRequestHeaders` must be treated as **read-only** once the client is in use.

## Option 2 — `IHttpClientFactory` (named)

```csharp
builder.Services.AddHttpClient("restful", (sp, client) =>
{
    client.BaseAddress = new Uri("https://api.restful-api.dev");
    client.Timeout = TimeSpan.FromSeconds(10);
});
```

> [!important] "Clients are meant to be short-lived"
> Weigh this as **"the HttpClient object you get back — not the pool behind it"**. Call `CreateClient` per operation, use it, let it go. The handler under it lives for `HandlerLifetime` (2 minutes by default) and is shared by every client with that name. See [[02 - Named HttpClient]] and [[04 - Long-lived vs Short-lived HttpClient]].

## Option 3 — typed client

```csharp
builder.Services
    .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
    .AddStandardResilienceHandler();   // retry · timeout · circuit breaker · total timeout
```

> [!success] The recommended default
> You keep everything the factory offers — pooling, `HandlerLifetime`, named handlers, `AddStandardResilienceHandler` — and the business code depends on `ProductService` instead of `IHttpClientFactory`. See [[03 - Typed HttpClient]].

## Decision flow

```text
  Do you call ONE API from many places in one service?
          │
          ├── yes ──► does the class need to be unit-tested / faked?
          │                ├── yes ──► TYPED CLIENT  (AddHttpClient<TService>)
          │                └── no  ──► NAMED CLIENT  (AddHttpClient("name"))
          │
          └── no  ──► one global, hot client, no DI available?
                           └── STATIC + PooledConnectionLifetime
```

> [!danger] Never these
> - `new HttpClient()` per request → port exhaustion ([[05 - Port Exhaustion]]).
> - A single `HttpClient` **without** `PooledConnectionLifetime` in a cloud environment → stale DNS, calls to a dead instance.
> - A `static HttpClient` whose `DefaultRequestHeaders` or `BaseAddress` are mutated per request → data races.

---

**Prev:** [[05 - Port Exhaustion]] · **Index:** [[00 - Index]] · **Next:** [[07 - Correlation in HTTP Requests]]

#http-client/lifetime
