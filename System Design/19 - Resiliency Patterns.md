---
title: Resiliency Patterns
chapter: 19
section: Operability and Security
tags:
  - system-design
  - resiliency
  - circuit-breaker
created: 2026-11-15
---

> [!abstract] Chapter 19 — Operability and Security
> Three patterns carry almost all resilience in a distributed system: **circuit breaker** (stop calling a failing dependency), **retry with backoff** (try again later, gently) and **fallback** (answer with something useful). They belong to a bigger family — timeouts, bulkheads, hedged requests, idempotency — that stops a local fault from becoming a global outage.

# 19 — Resiliency Patterns

## The patterns

| Pattern | What it does | Prevents |
| ------- | ------------ | -------- |
| **Timeout** | give up after a deadline | a hung dependency freezing your threads |
| **Retry + backoff + jitter** | try again with growing, randomised delays | transient blips; retry storms |
| **Circuit breaker** | stop calling a failing dependency for a while | cascading failure |
| **Fallback** | answer from cache / default / stale | user-visible errors |
| **Bulkhead** | isolate resource pools per dependency | one slow dependency starving everything |
| **Load shedding** | reject work you cannot finish | queue collapse |
| **Idempotency** | make repeats safe | duplicate side effects after retry |
| **Hedged request** | send a second copy after a delay | tail latency (costly) |

## Circuit breaker states

```text
                threshold of failures reached
   ┌──────────┐ ─────────────────────────────► ┌──────────┐
   │  CLOSED  │                               │   OPEN   │
   │ (normal) │ ◄───── success ──────┐        │ (fail    │
   └──────────┘                      │        │  fast)   │
                                     │        └────┬─────┘
                                     │             │ after a cool-down
                                ┌────┴─────┐       │
                                │ HALF-OPEN│ ◄─────┘
                                │ (probe)  │
                                └──────────┘
```

> [!info] Why it works
> **OPEN** fails **immediately** instead of waiting for a timeout — so your threads stay free, your latency stays low and the failing dependency gets room to recover instead of being hammered.

| Setting | Meaning |
| ------- | ------- |
| `failureRateThreshold` | % of failures that trips the breaker |
| `slidingWindow` | how many calls the decision looks at |
| `openStateDuration` | cool-down before probing |
| `halfOpenPermits` | how many probe requests are allowed |
| `exceptionFilter` | which failures count (do not trip on a `404`) |

## Retry policy

```text
 attempt 1 → fail ──► wait ~100 ms + jitter
 attempt 2 → fail ──► wait ~200 ms + jitter
 attempt 3 → fail ──► wait ~400 ms + jitter
 → give up / fallback / DLQ
```

> [!warning] Retry only what is safe
> - Retry **idempotent** operations, or supply an **idempotency key**.
> - Retry on **timeouts, `429`, `502/503/504`** — *not* on `400/401/403/404/422`.
> - Cap **total** time, not just attempts.
> - Never retry inside a retry loop of three layers — multiply that budget and you have an outage.

## Fallback options

| Option | Example |
| ------- | ------- |
| **Cached value** | last known price, last known profile |
| **Default value** | empty recommendations list, "unavailable" badge |
| **Degraded feature** | read-only mode, hide the widget |
| **Queued write** | accept the order, process later (`202`) |
| **Static answer** | pre-rendered page on origin failure |

> [!important] Fallback is a product decision
> *Silently serving a stale price* can be worse than an error. Decide **per endpoint** whether stale is acceptable, and make it visible ("updated 5 min ago") when it is.

## Interaction with the failure chain

> [!info] Where this links
> [[43 - Cracks Propagate]] explains why one crack becomes an outage; the patterns here are the counters from that diagram — **bulkheads against blocked threads, circuit breakers against cascading failures, decoupling middleware against chain reactions**.

> [!info] Next
> The economics of all these choices → [[20 - Cost vs Performance Trade-offs]].

---

**Index:** [[00 - Index]] · **Prev:** [[18 - Security and Authentication at Scale]] · **Next:** [[20 - Cost vs Performance Trade-offs]]

#system-design/resiliency
