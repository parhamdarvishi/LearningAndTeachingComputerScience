---
title: Circuit Breaker
chapter: 7
section: Resilience Patterns
tags:
  - microservices
  - resilience
  - patterns
created: 2026-11-15
---

> [!abstract] Chapter 07 — Resilience Patterns
> When a dependency is failing, the most expensive thing you can do is **keep asking it**. The circuit breaker turns a doomed call into an instant failure, and lets the dependency recover.

# 07 — Circuit Breaker

## The idea

> [!info] Circuit breaker (literally "circuit interrupter")
> A **circuit breaker** wraps calls to a remote dependency and monitors their outcome. If the failure rate crosses a threshold, the breaker **opens**: subsequent calls fail **immediately**, without touching the dependency. After a cool-down period it goes **half-open**, lets a few trial calls through, and **closes** again if they succeed.

The three states are the whole pattern:

```text
              failures exceed threshold
     ┌─────────────┐ ───────────────────────────► ┌─────────────┐
     │   CLOSED    │                              │    OPEN     │
     │ (calls pass)│ ◄─── trial calls succeed ──┐ │ (fail fast) │
     └─────────────┘                             │ └─────────────┘
                                                  │        │ cool-down elapsed
                                                  │        ▼
                                             ┌──────────────────┐
                                             │    HALF-OPEN     │
                                             │ (a few trials)   │
                                             └──────────────────┘
```

| State | What happens to calls | What you are doing |
| ----- | --------------------- | ------------------ |
| **Closed** | Calls go through normally; outcomes are **counted** | Normal operation, gathering statistics |
| **Open** | Calls **fail immediately** with no network hop | Protecting your own threads from a known-bad dependency |
| **Half-open** | A **limited number of trial calls** are allowed | Testing whether the dependency recovered |

## State transitions

> [!important] Circuit Breaker State Transitions
> - **Closed → Open** — the failure rate (or slow-call rate) over a window exceeds the configured threshold.
> - **Open → Half-open** — the wait / cool-down interval has elapsed.
> - **Half-open → Closed** — the permitted trial calls all succeed.
> - **Half-open → Open** — any trial call fails; the timer restarts.

## Why it is worth the complexity

| Without a breaker | With a breaker |
| ----------------- | -------------- |
| Every request pays the full timeout | Requests fail in microseconds while open |
| Threads and connections pile up on the dead dependency | Your resources stay free for healthy paths |
| The dependency is hammered while it tries to recover | The dependency gets breathing room to restart |
| Failure spreads to your callers (see [[11 - Fail Fast]]) | The failure is contained to one feature |

> [!tip] What a fallback should be
> Opening the breaker is only half the answer — the caller needs a **fallback**: a cached value, a default, a degraded response, or an honest error. A breaker with no fallback just changes *how* the request fails.

> [!warning] Common configuration mistakes
> - **Threshold too low** — one transient blip opens the circuit and causes an outage you introduced yourself.
> - **Cool-down too short** — the dependency is re-hammered while still booting.
> - **Per-node breakers on a shared dependency** — ten instances each need their own failure statistics before any of them opens; in practice you may also need server-side protection, such as [[06 - Bulkhead Pattern]] rate limits.

> [!example] In .NET
> In ASP.NET Core this is implemented with **Polly** (`AddResiliencePipeline`, `CircuitBreakerStrategyOptions`), usually combined with retry and timeout strategies — see [[12 - Web API Service Concerns]].

---

**Prev:** [[06 - Bulkhead Pattern]] · **Index:** [[00 - Index]] · **Next:** [[08 - Sidecar Pattern]]

#microservices/resilience
