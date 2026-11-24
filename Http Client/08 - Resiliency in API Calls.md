---
title: Resiliency in API Calls
chapter: 8
section: Resiliency
tags:
  - http-client
  - resiliency
  - transient-failures
  - polly
  - timeout
created: 2026-11-15
---

> [!abstract] Chapter 08 — Resiliency
> **Resiliency** in .NET API calls means making the application **tolerant of transient failures**, while avoiding unnecessary retries or cascading failures.

# 08 — Resiliency in API Calls

> [!quote] From the source
> Building **resiliency in .NET API calls** generally means making your application more tolerant of transient failures (like network timeouts, dropped connections, throttling, or server hiccups) while avoiding unnecessary retries or cascading failures.

> [!info] Also in this chapter of the source: Refit
> The original material slips the **Refit** introduction in between the lifetime and resiliency topics. See the "Refit" section at the end of this note.

## Transient vs permanent failures

| Failure | Transient? | Correct reaction |
| ------- | :--------: | ---------------- |
| DNS hiccup, dropped connection, timeout | ✅ | retry (after a delay) |
| `HTTP 500`, `502`, `503`, `504` | ✅ (usually) | retry with backoff |
| `HTTP 408 Request Timeout`, `429 Too Many Requests` | ✅ | retry after the `Retry-After` delay |
| `HTTP 400`, `401`, `403`, `404`, `422` | ❌ | **do not retry** — fix the request |
| `HTTP 409 Conflict`, `412 Precondition Failed` | ❌ | do not retry blindly — reload, re-apply |
| Downstream is **completely down** | ❌ (retrying makes it worse) | **fail fast** — circuit breaker ([[10 - Circuit Breaker Pattern]]) |

> [!danger] Retrying a non-transient error multiplies it
> A `400` retried three times creates four bad calls and four log entries, and delays the real error by seconds. A service that is **already overloaded** and receives retries from every caller collapses — that is a **retry storm**, and it is the opposite of resiliency.

## The building blocks

| Pattern | Question it answers | Where |
| ------- | ------------------- | ----- |
| **Timeout** | *How long am I willing to wait?* | `HttpClient.Timeout` · `TotalRequestTimeout` |
| **Retry** | *Is it worth trying again?* | [[09 - Retry Policy]] |
| **Circuit breaker** | *Should I stop calling a broken dependency?* | [[10 - Circuit Breaker Pattern]] |
| **Fallback** | *What can I serve instead of an error?* | cached / default value |
| **Correlation** | *Which request is this log line about?* | [[07 - Correlation in HTTP Requests]] |

> [!tip] Order matters
> ```text
>   caller
>     │
>     ▼
>   [ total timeout ]        ← outer: caps everything below
>     │
>     ▼
>   [ retry ]                ← retries the whole attempt
>     │
>     ▼
>   [ circuit breaker ]      ← stops calling a failing dependency
>     │
>     ▼
>   [ attempt timeout ]      ← one try must not hang forever
>     │
>     ▼
>   HttpClient ──► network
> ```
> The circuit breaker sits **inside** the retry so that a retry loop cannot hammer a dependency the breaker has already declared dead.

## Implementing it in .NET

> [!success] `Microsoft.Extensions.Http.Resilience` — the modern default
> ```csharp
> builder.Services
>     .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler();   // retry · timeout · circuit breaker · total timeout
> ```
> The standard pipeline is a **sensible default**; in the next two notes it is tuned per box.

> [!info] `Polly` — the classic building block
> `Polly` composes policies (`retry`, `circuit-breaker`, `timeout`, `fallback`, `bulkhead`) and is registered on a client with `.AddPolicyHandler(…)` from `Microsoft.Extensions.Http.Polly`. It is what older codebases use, and it is still perfectly valid.

> [!note] Older sample, still seen in articles
> ```csharp
> // Microsoft.Extensions.Http.Polly
> builder.Services.AddHttpClient("restful")
>     .AddTransientHttpErrorPolicy(p => p.WaitAndRetryAsync(
>         3, attempt => TimeSpan.FromSeconds(Math.Pow(2, attempt))));
> ```
> `AddTransientHttpErrorPolicy` handles `5xx`, `408` and `HttpRequestException` — it is a convenience wrapper over `HttpPolicyExtensions.HandleTransientHttpError()`.

## Refit — a type-safe REST client

> [!quote] From the source
> **Refit** is an **automatic type-safe REST library for .NET**. It is heavily inspired by Square's Retrofit library; Refit turns your REST API into a **live interface**.
> *Reference:* `https://medium.com/net-core/using-refit-in-net-0843bb19998` *(the OCR split the URL and appended a stray `7`)*

> [!example] Declare the API as an interface
> ```csharp
> public interface IRestfulApi
> {
>     [Get("/objects")]
>     Task<List<Product>> GetProductsAsync(CancellationToken ct = default);
>
>     [Get("/objects/{id}")]
>     Task<Product> GetProductAsync(string id, CancellationToken ct = default);
> }
> ```
> ```csharp
> builder.Services
>     .AddRefitClient<IRestfulApi>()                                    // Refit.HttpClientFactory
>     .ConfigureHttpClient(c => c.BaseAddress = new Uri("https://api.restful-api.dev"));
> ```
> `GetProductsAsync()` is generated at runtime; it *is* a normal `HttpClient` call underneath, so **every resiliency handler above applies to Refit clients too**:
> ```csharp
> builder.Services
>     .AddRefitClient<IRestfulApi>()
>     .ConfigureHttpClient(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler();
> ```

> [!warning] Refit and error handling
> Refit throws `ApiException` for non-success status codes. For "this may legitimately be a 404" endpoints return `IApiResponse<T>` / `ApiResponse<T>` instead of `T` and inspect `IsSuccessStatusCode` — do not wrap every call in `try / catch` by default.

---

**Prev:** [[07 - Correlation in HTTP Requests]] · **Index:** [[00 - Index]] · **Next:** [[09 - Retry Policy]]

#http-client/resiliency
