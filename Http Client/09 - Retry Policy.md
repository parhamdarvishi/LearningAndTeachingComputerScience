---
title: Retry Policy
chapter: 9
section: Resiliency
tags:
  - http-client
  - retry
  - exponential-backoff
  - jitter
  - idempotency
  - polly
created: 2026-11-15
---

> [!abstract] Chapter 09 — Resiliency
> A **retry policy** automatically re-executes a failed operation when it hits a **transient error**, using rules you define — immediately, after a fixed delay, with **exponential backoff**, and with **jitter** so that many clients do not retry in lock-step.

# 09 — Retry Policy

> [!quote] From the source
> A **retry policy** automatically re-executes a failed operation (like an API call) when it encounters **transient errors** such as:
> - network glitches (timeouts, DNS hiccups, dropped connections);
> - `HTTP 5xx` responses from a server;
> - `HTTP 408` (Request Timeout).
>
> Instead of failing immediately, the call is retried according to the rules you define.

## The retry strategies

> [!info] From the source: *some concepts around retry*
> - **Simple Retry**
> - **Retry with Delay**
> - **Exponential Backoff**
> - **Retry with Jitter**

| Strategy | Delays for 3 retries | Good for | Risk |
| -------- | -------------------- | -------- | ---- |
| **Simple retry** | 0 s · 0 s · 0 s | an in-memory blip | hammering a struggling server |
| **Retry with delay** (fixed) | 1 s · 1 s · 1 s | rate-limited APIs, a known recovery time | **thundering herd** — all clients retry together |
| **Exponential backoff** | 1 s · 2 s · 4 s | most network / `5xx` failures | long total wait; still synchronised |
| **Exponential + jitter** | randomised | **production default** | none meaningful — spreads the load |

> [!example] The formulas
> ```text
>   fixed        delay(n) = d
>   exponential  delay(n) = base × factor^(n-1)         base = 1 s, factor = 2
>   jitter       delay(n) = random(0 … exponential(n))   full jitter
> ```
> ```csharp
> public static IEnumerable<TimeSpan> Exponential(int retries, double baseSeconds = 1, double factor = 2)
> {
>     for (var attempt = 1; attempt <= retries; attempt++)
>         yield return TimeSpan.FromSeconds(baseSeconds * Math.Pow(factor, attempt - 1));
> }
>
> public static IEnumerable<TimeSpan> ExponentialWithJitter(int retries, double baseSeconds = 1, double factor = 2)
> {
>     foreach (var delay in Exponential(retries, baseSeconds, factor))
>         yield return TimeSpan.FromSeconds(Random.Shared.NextDouble() * delay.TotalSeconds);
> }
> ```

> [!info] Why jitter matters — the thundering herd
> ```text
>   without jitter                     with jitter
>   ──────────────                     ───────────
>   t=1s  ███████████  (1000 calls)    t≈1s  ██ █  ███ █   ██ ██ █
>   t=2s  ███████████                  t≈2s  █  ██ █  ███   █ ██ █
>   t=4s  ███████████                  t≈4s  ███  █ █   ██ █  ██
>         ↑ a spike the server cannot   ↑ the same load, spread out
>           survive right after a blip
> ```

## From the source: considerations on calling

> [!important] Retry count
> **Don't set it too high** — it could **cause long delays or overload the server**. Three attempts is a common ceiling; more than that belongs to a background job, not to a user-facing request.

> [!important] Retry interval
> **Exponential backoff with jitter is best.** It gives the dependency time to recover and prevents synchronised retry storms.

> [!important] Idempotency
> **Only retry safe operations** (`GET`, some `PUT`) — **avoid retrying `POST` unless it is idempotent.** Retrying a non-idempotent `POST /payments` can charge the customer twice. Make it safe with an **idempotency key** sent in a header:
> ```text
>   POST /orders
>   Idempotency-Key: 5f1c…   ← the server returns the first result for a repeated key
> ```

> [!important] Observability
> **Always log retries** to know when issues happen — a retried call is an **early warning**: the dependency is not healthy. Log the attempt number, the delay, the status code and the correlation id ([[07 - Correlation in HTTP Requests]]).

## Implementing it

> [!success] The modern default — one line
> ```csharp
> builder.Services
>     .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler();   // retries + exponential backoff & jitter + timeouts + breaker
> ```

> [!example] Tuning the retry box
> ```csharp
> builder.Services
>     .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler(options =>
>     {
>         options.Retry.MaxRetryAttempts = 4;
>         options.Retry.BackoffType = DelayBackoffType.Exponential;
>         options.Retry.UseJitter = true;
>         options.Retry.Delay = TimeSpan.FromMilliseconds(500);
>     });
> ```

> [!example] Polly (classic)
> ```csharp
> services.AddHttpClient("restful")
>     .AddPolicyHandler(HttpPolicyExtensions
>         .HandleTransientHttpError()                       // 5xx · 408 · HttpRequestException
>         .WaitAndRetryAsync(
>             retryCount: 3,
>             sleepDurationProvider: attempt =>
>                 TimeSpan.FromSeconds(Math.Pow(2, attempt))
>                 + TimeSpan.FromMilliseconds(Random.Shared.Next(0, 250))));
> ```

> [!warning] Keep the budget honest
> With `3 retries × 10 s attempt timeout` a user can wait **40 s** for one logical call that should have failed in 10. Set a **total** timeout (`TotalRequestTimeout`) smaller than the caller's patience, and make the retry count fit inside it.

> [!tip] The retry decision
> | Situation | Retry? |
> | --------- | ------ |
> | `GET` + `503` / timeout | ✅ 3 attempts, exponential + jitter |
> | `PUT` with the whole resource (idempotent) | ✅ |
> | `POST` **with** an idempotency key | ✅ |
> | `POST` **without** an idempotency key | ❌ |
> | `4xx` other than `408` / `429` | ❌ |
> | dependency in **circuit-open** state | ❌ — fail fast ([[10 - Circuit Breaker Pattern]]) |

---

**Prev:** [[08 - Resiliency in API Calls]] · **Index:** [[00 - Index]] · **Next:** [[10 - Circuit Breaker Pattern]]

#http-client/resiliency
