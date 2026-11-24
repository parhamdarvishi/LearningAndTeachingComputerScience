---
title: Resiliency
chapter: 8
section: Smart Defaults
tags:
  - dotnet-aspire
  - smart-defaults
  - resiliency
  - polly
created: 2026-11-15
---

> [!abstract] Chapter 08 — Smart Defaults
> Resilience turned on **by default** for every `HttpClient` — one line, no per-client configuration.

# 08 — Resiliency

> [!quote] From the deck
> ```csharp
> builder.Services.ConfigureHttpClientDefaults(http =>
> {
>     // Turn on resilience by default
>     http.AddStandardResilienceHandler();
> });
> ```

## 🟨 What `AddStandardResilienceHandler()` actually adds

| Strategy | Default behaviour |
| -------- | ----------------- |
| **Rate limiter** | caps concurrent requests to a dependency |
| **Total timeout** | 30 s per request |
| **Retry** | 3 attempts, exponential back-off + jitter (5xx, 408, timeouts) |
| **Circuit breaker** | opens after a failure ratio is exceeded, then fails fast |
| **Attempt timeout** | 10 s per individual attempt |

```text
request ──► [rate limiter] ──► [retry ×3] ──► [circuit breaker] ──► [attempt timeout 10s] ──► service
                                     ▲                                        │
                                     └──────────── total timeout 30s ─────────┘
```

> [!info] `ConfigureHttpClientDefaults` vs `AddHttpClient`
> `ConfigureHttpClientDefaults` applies the handler pipeline to **every** `HttpClient` resolved from the factory — including the typed clients registered later with `AddHttpClient<T>()`. That is why the API service and the web front-end both get resilience without touching their own code.

## 🟨 Why “by default” matters

> [!quote] From the deck — the .NET 9 slide
> New **Polly** based **AOT** resiliency packages.

| Before | After |
| ------ | ----- |
| each service hand-rolled retries (or forgot them) | one line in `ServiceDefaults`, inherited everywhere |
| inconsistent policies between services | one policy, one place to change it |
| reflection-based Polly configuration | **AOT-friendly** Polly packages |

> [!tip] Tuning, not rewriting
> The standard handler is configurable per client:
> ```csharp
> builder.Services.ConfigureHttpClientDefaults(http =>
> {
>     http.AddStandardResilienceHandler(options =>
>     {
>         options.Retry.MaxRetryAttempts = 5;
>         options.CircuitBreaker.FailureRatio = 0.2;
>     });
> });
> ```

> [!warning] Retries are not free
> Only retry **idempotent** operations. A retried `POST` can create two orders. For non-idempotent calls, configure the handler to retry only on transient connection failures, or add an idempotency key.

---

**Prev:** [[07 - Observability]] · **Next:** [[09 - Health Checks]]

#dotnet-aspire/resiliency
