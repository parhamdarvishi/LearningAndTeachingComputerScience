---
title: Named HttpClient
chapter: 2
section: Foundations
tags:
  - http-client
  - ihttpclientfactory
  - named-client
  - addhttpclient
created: 2026-11-15
---

> [!abstract] Chapter 02 — Foundations
> The first step out of `new HttpClient()`: register a client **once** with `AddHttpClient("name", …)` and ask `IHttpClientFactory.CreateClient("name")` for it inside your code.

# 02 — Named HttpClient

## The idea

> [!quote] Definition
> A **named client** is registered with `builder.Services.AddHttpClient("<name>", (serviceProvider, client) => { … })`. The configuration (base address, headers, timeout) is written **once** in `Program.cs`; any class that needs it injects `IHttpClientFactory` and calls `CreateClient("<name>")`.

The client returned by the factory is **cheap to create and safe to dispose** — it is a thin wrapper over a pooled `HttpMessageHandler` that the factory keeps alive and reuses.

## The source's sample

> [!example] Registration — `Program.cs`
> ```csharp
> builder.Services.AddHttpClient("restful", (serviceProvider, client) =>
> {
>     client.BaseAddress = new Uri("https://api.restful-api.dev");
> });
> ```

> [!example] Usage — the controller
> ```csharp
> public class ProductsController(IHttpClientFactory factory)
> {
>     [HttpGet]
>     public async Task<IActionResult> GetAsync(CancellationToken ct)
>     {
>         var client = factory.CreateClient("restful");
>         var products = await client.GetFromJsonAsync<List<Product>>("objects", ct);
>         return Ok(products);
>     }
> }
> ```
> *(Inside a real `ControllerBase` the `factory` parameter would come from the constructor, exactly like this primary constructor shows.)*

> [!warning] The OCR damage in the original
> The slide read `using var client = _factory.CreateClient("restful");` with a stray `{` and a `3` before `builder.Services…`, and the delegate was cut off after `Dr`. The block above is the **reconstructed, compilable** version; note that the client is **not** wrapped in `using` — disposing a factory-created client is allowed but pointless, the handler lives on.

## What the registration actually creates

> [!info] One handler pool per name
> ```text
>   IHttpClientFactory (singleton)
>        │
>        ├── name "restful"  ──►  HttpMessageHandler (#1)  ──► socket pool
>        │                          ▲
>        │                          └── HttpClient instances (short-lived, one per CreateClient call)
>        │
>        └── name "other"    ──►  HttpMessageHandler (#2)  ──► socket pool
> ```
> - `CreateClient(name)` returns a **new `HttpClient`** every time.
> - All of them, for the same name, **share one handler** (and therefore one connection pool).
> - The handler is rotated every `HandlerLifetime` (default **2 minutes**) → see [[04 - Long-lived vs Short-lived HttpClient]].

## Configuration options

| What you want | Where it goes |
| ------------- | ------------- |
| Base address | `client.BaseAddress = new Uri(…)` |
| Default headers (`User-Agent`, `Accept`) | `client.DefaultRequestHeaders.Add(…)` |
| Timeout per request | `client.Timeout = TimeSpan.FromSeconds(10)` |
| Read DI services (API keys, options) | the `serviceProvider` delegate parameter |
| Handler-level settings (compression, proxy) | `.ConfigurePrimaryHttpMessageHandler(…)` |
| Resilience (retry, breaker) | `.AddStandardResilienceHandler()` → [[10 - Circuit Breaker Pattern]] |

> [!example] A more complete named client
> ```csharp
> builder.Services
>     .AddHttpClient("restful", (sp, client) =>
>     {
>         client.BaseAddress = new Uri("https://api.restful-api.dev");
>         client.Timeout = TimeSpan.FromSeconds(10);
>         client.DefaultRequestHeaders.Accept.ParseAdd("application/json");
>         client.DefaultRequestHeaders.UserAgent.ParseAdd("MyApi/1.0");
>     })
>     .AddStandardResilienceHandler();   // retry · timeout · circuit breaker
> ```

## Pros and cons

| | Named client |
| --- | --- |
| ✅ | Configuration lives in **one place** |
| ✅ | No socket exhaustion — the handler is pooled |
| ✅ | Works fine with tests (`IHttpClientFactory` is easy to fake) |
| ❌ | The **name is a magic string** — nothing fails at compile time if you typo it at the lookup |
| ❌ | The consuming class still talks to `IHttpClientFactory` instead of a real abstraction |

> [!tip] The naming problem has a fix — two options
> 1. Expose the name as a `public const string RestfulClientName = "restful";` next to the registration.
> 2. **Register the client for a type** instead of a name — `AddHttpClient<ProductService>(…)` — which removes the string entirely. That is the topic of [[03 - Typed HttpClient]].

> [!important] `CreateClient` per request, still
> A named client is **short-lived by design**. Call `CreateClient` where you need it (or inject `IHttpClientFactory` as a singleton and call it per request) — never store the returned `HttpClient` in a field of a singleton.

---

**Prev:** [[01 - Direct HttpClient]] · **Index:** [[00 - Index]] · **Next:** [[03 - Typed HttpClient]]

#http-client/foundations
