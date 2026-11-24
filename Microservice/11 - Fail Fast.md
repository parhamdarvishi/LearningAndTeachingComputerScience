---
title: Fail Fast
chapter: 11
section: System Stability
tags:
  - microservices
  - stability
  - resilience
created: 2026-11-15
---

> [!abstract] Chapter 11 — System Stability
> When the system is slow to answer, **resources queue up**. When it fails **immediately**, resources stay free. Failing fast is not a rude UX — it is the mechanism that stops a local problem from becoming a **cascading failure**.

# 11 — Fail Fast

## When the system responds slowly

> [!danger] The chain reaction of a slow response
> - **Threads are occupied** — every request sits on a worker thread.
> - **The connection pool fills up** — connections are held instead of returned.
> - **Queues get long** — waiting work accumulates faster than it drains.
> - **Timeouts occur** — and the client retries, adding more load.
> - **Other systems get under pressure too** — your pain becomes their traffic.

This is precisely what turns one slow dependency into a **Cascading Failure**.

## But if you fail fast

> [!success] The opposite chain
> - **Resources stay free** — the request is rejected in microseconds.
> - **The system keeps its capacity** for the work it *can* do.
> - **Pressure is not propagated** — the health of your callers is preserved.
> - The error reaches the caller **while it is still useful** to react to it.

```text
   Slow response (waits)                      Fail fast (rejects)
   ─────────────────────                      ───────────────────
   Request ──► [wait 30s] ──► timeout          Request ──► ✖ 5ms
   Request ──► [wait 30s] ──► timeout          Request ──► ✔ served
   Request ──► [queue grows] ──► ✖            Request ──► ✔ served
        threads, connections and queues          capacity preserved
        are consumed by work that will fail
```

## How to fail fast

| Mechanism | What it does |
| --------- | ------------ |
| **Timeouts** | Cap the time a caller is willing to wait; never rely on the default |
| **Circuit breaker** | Stop calling a dependency that is already failing → [[07 - Circuit Breaker]] |
| **Bulkheads** | Keep the failing path from consuming the whole pool → [[06 - Bulkhead Pattern]] |
| **Validation at the edge** | Reject bad input before it reaches anything expensive |
| **Health checks** | Let the load balancer take an unhealthy instance out of rotation → [[12 - Web API Service Concerns]] |
| **Bounded queues** | Reject instead of growing without limit → [[10 - Steady State]] |

> [!important] Fail fast ≠ fail silently
> A fast failure must be **observable**: a clear status, a log line, a metric and an alert. Failing in 5 ms with no evidence is worse than failing in 30 s with a trace — you have kept your capacity and lost your diagnosis.

> [!tip] Where to place the timeout
> Put the **shortest timeout at the closest hop** and let each layer have a slightly longer budget than the one beneath it. A caller whose timeout is longer than the caller above it will never get to use it.

---

**Prev:** [[10 - Steady State]] · **Index:** [[00 - Index]] · **Next:** [[12 - Web API Service Concerns]]

#microservices/stability
