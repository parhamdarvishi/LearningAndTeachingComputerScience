---
title: Typed HttpClient
chapter: 3
section: Foundations
tags:
  - http-client
  - typed-client
  - addhttpclient
  - ihttpclientfactory
created: 2026-11-15
---

> [!abstract] Chapter 03 — Foundations
> The "**With HttpClient Type**" registration: instead of a magic string, you register the client **for a class** — `AddHttpClient<ProductService>(…)` — and that class receives an `HttpClient` through its constructor.

# 03 — Typed HttpClient

## The idea

> [!quote] Definition
> A **typed client** is a class that takes an `HttpClient` in its constructor and exposes domain-specific methods (`GetProductsAsync`, `CreateOrderAsync`, …). `AddHttpClient<TClient>(…)` registers `TClient` as a **transient** service whose `HttpClient` argument is already configured with the right base address.

Two things improve immediately:

- **No magic string** — the registration is keyed by a **type**, so a typo is a compile error.
- **No `IHttpClientFactory` in business code** — the consumer depends on `ProductService`, a real abstraction that is trivial to fake in tests.

## The source's sample

> [!example] Registration — `Program.cs`
> ```csharp
> builder.Services.AddHttpClient<ProductService>((serviceProvider, client) =>
> {
>     client.BaseAddress = new Uri("https://api.restful-api.dev");
> });
> ```

> [!example] The typed client
> ```csharp
> public class ProductService
> {
>     private readonly HttpClient _http;
>
>     public ProductService(HttpClient http) => _http = http;
>
>     public async Task<List<Product>?> GetProductsAsync(CancellationToken ct)
>         => await _http.GetFromJsonAsync<List<Product>>("objects", ct);
> }
> ```

> [!example] Consumption — nothing HTTP-shaped leaks out
> ```csharp
> public class ProductsController(ProductService products)
> {
>     [HttpGet]
>     public async Task<IActionResult> GetAll(CancellationToken ct)
>         => Ok(await products.GetProductsAsync(ct));
> }
> ```

> [!warning] The OCR damage in the original
> The picture text for this slide contained a duplicated `client.BaseAddress = new Uri("https://api.restful-api.dev");` above the registration and two stray glyphs (`ra)8`, `DH`). Both lines are removed above; the two-parameter overload and the `AddHttpClient<ProductService>` call are exactly what the slide meant.

## The overload nuance the slides does not explain

> [!important] `AddHttpClient<TClient>` has two different meanings
> | Overload | What is registered | Who gets the `HttpClient` |
> | -------- | ------------------ | ------------------------- |
> | `AddHttpClient<ProductService>(cfg)` | `ProductService` as a **typed client** (transient) | `ProductService` gets it in its **constructor** |
> | `AddHttpClient<IProducts, Products>(cfg)` | `IProducts → Products` as an **abstract typed client** | `Products` (and its base type) get it in the constructor |
>
> The single-parameter version is the one from the slide. If `ProductService` **also** has other constructor dependencies, list them after `HttpClient` — the container fills them in normally:
> ```csharp
> public ProductService(HttpClient http, ILogger<ProductService> logger, IOptions<ApiOptions> options) { … }
> ```

## Typed clients can get a name too

> [!tip] Reuse one configuration for several clients
> ```csharp
> var restful = new Uri("https://api.restful-api.dev");
>
> builder.Services.AddHttpClient("restful", c => c.BaseAddress = restful);
>
> builder.Services.AddHttpClient<ProductService>(c => c.BaseAddress = restful);
>
> builder.Services.AddHttpClient<IOrderService, OrderService>(c => c.BaseAddress = restful);
> ```
> A named client and a typed client **do not share** a handler pool — each registration above gets its own pool, even though the base address is the same value.

## Where it fits in the whole picture

| Approach | Socket-safe | Testable | Config in one place | Recommended for |
| -------- | :---------: | :------: | :----------------: | --------------- |
| `new HttpClient()` per call | ❌ | ❌ | ❌ | scripts only · [[01 - Direct HttpClient]] |
| Named client | ✅ | ✅ | ✅ | many callers of one API · [[02 - Named HttpClient]] |
| **Typed client** | ✅ | ✅ | ✅ | **the default choice for an integration** |
| `static` + `PooledConnectionLifetime` | ✅ | ⚠️ | ❌ | a single global client · [[05 - Port Exhaustion]] |

> [!tip] Add resilience here, not inside the class
> The registration is the right place for the handler pipeline:
> ```csharp
> builder.Services
>     .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler();   // retry + timeout + circuit breaker
> ```
> The class then stays a plain, testable wrapper around `HttpClient`.

---

**Prev:** [[02 - Named HttpClient]] · **Index:** [[00 - Index]] · **Next:** [[04 - Long-lived vs Short-lived HttpClient]]

#http-client/foundations
