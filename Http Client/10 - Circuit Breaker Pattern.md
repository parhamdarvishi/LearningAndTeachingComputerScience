---
title: Circuit Breaker Pattern
chapter: 10
section: Resiliency
tags:
  - http-client
  - circuit-breaker
  - resiliency
  - polly
  - fallback
created: 2026-11-15
---

> [!abstract] Chapter 10 — Resiliency
> The **Circuit Breaker Pattern** protects your system from **repeatedly calling a failing or unresponsive API** — it fails fast while the dependency is broken, then probes it again after a cooldown.

# 10 — Circuit Breaker Pattern

> [!quote] From the source
> The **Circuit Breaker Pattern** is a resiliency strategy that protects your system from repeatedly calling a **failing or unresponsive API**.

## Why retry alone is not enough

> [!warning] The situation retry cannot fix
> Retry assumes the failure is **temporary**. If the dependency is **down for minutes**, every retry is wasted work: threads are blocked, queues grow, request latency explodes — and the failing service receives even *more* traffic while it is trying to recover. The result is a **cascading failure**.

> [!info] The electrical analogy
> A real circuit breaker trips when current is too high, cutting the circuit so the wiring does not burn. After a while you walk over and flip it back on — if the fault is gone, everything works; if not, it trips again immediately. The pattern is exactly that.

## The three states

```text
                   failures exceed the threshold
        ┌──────────────┐  ───────────────────────►  ┌──────────────┐
        │    CLOSED    │                            │     OPEN     │
        │  (normal)    │                            │  (fast-fail) │
        │ calls pass   │                            │ reject all   │
        └──────▲───────┘                            └──────┬───────┘
               │  trial call succeeds                      │ after break duration
        ┌──────┴───────┐                                   │
        │  HALF-OPEN   │◄──────────────────────────────────┘
        │   (probe)    │   trial call fails  ──────────►  back to OPEN
        └──────────────┘
```

| State | Behaviour | What the caller sees |
| ----- | --------- | -------------------- |
| **Closed** | Calls flow normally; failures are **counted** | the real response (or the real error) |
| **Open** | Calls are rejected **immediately** — no network call | `BrokenCircuitException` (Polly) — in milliseconds |
| **Half-open** | **One** trial call is allowed | normal latency for the probe, fast-fail for the rest |

> [!important] What trips the breaker
> - a **failure ratio** over a **sampling window** (`FailureRatio ≥ 0.5` over 30 s, with at least N calls) — the Polly / `Microsoft.Extensions.Http.Resilience` model;
> - or a **consecutive-failure count** — the classic Polly v7 `.CircuitBreakerAsync(handledEventsAllowedBeforeBreaking, durationOfBreak)` model.

## Benefits

> [!success] From the source
> - **Fast failure** → no waiting on doomed requests.
> - **System stability** → prevents resource exhaustion.
> - **Self-healing** → retries after cooldown.
> - **Fallback integration** → serve cached/default data instead of error.

| Benefit | Mechanism |
| ------- | --------- |
| **Fast failure** | an open circuit returns in **µs** instead of waiting for a timeout |
| **System stability** | threads, connections and memory are not held by hopeless calls |
| **Self-healing** | the half-open probe flips it back automatically — no operator needed |
| **Fallback** | the exception is a *decision point*: serve cache, default or a degraded page |

## Implementing it

> [!info] Where the breaker belongs
> Inside the retry, outside the timeout — see the ordering diagram in [[08 - Resiliency in API Calls]]. A breaker that is wrapped *outside* retries will count a single user request as (1 + retries) failures.

> [!success] Built-in — `AddStandardResilienceHandler`
> ```csharp
> builder.Services
>     .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler(options =>
>     {
>         options.CircuitBreaker.FailureRatio = 0.5;                        // trip at 50 % failures
>         options.CircuitBreaker.MinimumThroughput = 10;                    // …after at least 10 calls
>         options.CircuitBreaker.SamplingDuration = TimeSpan.FromSeconds(30);
>         options.CircuitBreaker.BreakDuration = TimeSpan.FromSeconds(15);  // stay open 15 s
>     });
> ```

> [!example] Custom pipeline — retry + breaker, explicitly
> ```csharp
> builder.Services
>     .AddHttpClient("restful", c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddResilienceHandler("my-pipeline", pipeline =>
>     {
>         pipeline.AddRetry(new HttpRetryStrategyOptions
>         {
>             MaxRetryAttempts = 4,
>             BackoffType = DelayBackoffType.Exponential,
>             UseJitter = true,
>             Delay = TimeSpan.FromMilliseconds(500)
>         });
>
>         pipeline.AddCircuitBreaker(new HttpCircuitBreakerStrategyOptions
>         {
>             FailureRatio = 0.5,
>             MinimumThroughput = 10,
>             SamplingDuration = TimeSpan.FromSeconds(30),
>             BreakDuration = TimeSpan.FromSeconds(15)
>         });
>     });
> ```
> In a resilience pipeline the **first added** strategy is the **outermost** one, so `AddRetry` then `AddCircuitBreaker` = *retry wraps breaker* — the order you want.

> [!example] Polly v7 (classic) — `Microsoft.Extensions.Http.Polly`
> ```csharp
> var retry = HttpPolicyExtensions
>     .HandleTransientHttpError()
>     .WaitAndRetryAsync(3, attempt => TimeSpan.FromSeconds(Math.Pow(2, attempt)));
>
> var breaker = HttpPolicyExtensions
>     .HandleTransientHttpError()
>     .CircuitBreakerAsync(
>         handledEventsAllowedBeforeBreaking: 5,
>         durationOfBreak: TimeSpan.FromSeconds(30));
>
> services.AddHttpClient("restful", c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddPolicyHandler(retry)      // the LAST added handler is the OUTERMOST
>     .AddPolicyHandler(breaker);   // so: retry(breaker(http))
> ```

> [!warning] Handler order is the opposite of pipeline order
> `AddResilienceHandler` → **first is outermost**. `AddPolicyHandler` → **last is outermost**. Getting this backwards makes the breaker count every retry as a separate failure and trip on healthy traffic.

## Fallback — the point of the pattern

> [!example] Serve cached data instead of an error page
> ```csharp
> public sealed class ProductsClient
> {
>     private readonly HttpClient _http;
>     private readonly IProductCache _cache;
>
>     public async Task<IReadOnlyList<Product>> GetAsync(CancellationToken ct)
>     {
>         try
>         {
>             var products = await _http.GetFromJsonAsync<List<Product>>("objects", ct);
>             if (products is not null) _cache.Set(products);
>             return products ?? [];
>         }
>         catch (HttpRequestException ex) when (ex.InnerException is BrokenCircuitException<HttpResponseMessage>)
>         {
>             // circuit is open → do not wait, serve what we had
>             return _cache.GetOrEmpty();
>         }
>     }
> }
> ```

> [!info] Which exception should I catch?
> | Stack | What is thrown when the circuit is open |
> | ----- | --------------------------------------- |
> | `AddStandardResilienceHandler` / Polly **v8** | `HttpRequestException` whose **`InnerException`** is `BrokenCircuitException<TResult>` |
> | `AddPolicyHandler` with Polly **v7** | `BrokenCircuitException` **directly** (non-generic) |
>
> Related but different: `TimeoutRejectedException` (attempt or total timeout) — handle it the same way, because *"too slow"* and *"known broken"* are the same situation for the caller.

## Tuning guide

> [!tip] Choosing the numbers
> | Setting | Too small | Too large | Rule of thumb |
> | ------- | --------- | --------- | ------------- |
> | `MinimumThroughput` | trips on 1 unlucky call | reacts late | ≥ 10–20 requests in the window |
> | `FailureRatio` | 0.1 → noise trips it | 0.9 → trips after it is already broken | **0.5** for user-facing, `0.2–0.3` for critical |
> | `SamplingDuration` | jittery decisions | slow to notice | 30 s, or ≥ 2× the timeout |
> | `BreakDuration` | flaps open/closed, hammering the dependency | users wait on a fallback too long | start at 30 s, raise for slow-recovering dependencies |

> [!danger] The classic misuse
> Adding a breaker **without a fallback** and **without logging**. The system stops calling a dead dependency — correct — but the user gets an opaque 500 and nobody knows the circuit opened. **Log the state transition** (`closed → open`, `open → half-open`) with the correlation id and alert on it; a breaker trip is a **dependency incident**, not a request error.

> [!note] How it fits the whole folder
> - Clients are **pooled and short-lived** → [[04 - Long-lived vs Short-lived HttpClient]] · [[05 - Port Exhaustion]]
> - **Retry** handles a *blip*; the **breaker** handles an *outage* → [[09 - Retry Policy]]
> - Both need a **correlation id** to be debuggable → [[07 - Correlation in HTTP Requests]]
> - Everything is registered in one place with `AddStandardResilienceHandler` → [[08 - Resiliency in API Calls]]

---

**Prev:** [[09 - Retry Policy]] · **Index:** [[00 - Index]]

#http-client/resiliency
