---
title: Rate Limiting, Throttling and Traffic Spikes
chapter: 16
section: Scale
tags:
  - system-design
  - rate-limiting
  - throttling
created: 2026-11-15
---

> [!abstract] Chapter 16 — Scale
> **Rate limiting** decides *how many* requests a caller may make; **throttling** decides *how fast* the system spends a limited resource; **load shedding** decides *which requests to drop* when the limit is already exceeded. Together they are how a system survives a spike — and a marketing campaign — without falling over.

# 16 — Rate Limiting and Traffic Spikes

## The four algorithms

| Algorithm | How it works | Strength | Weakness |
| --------- | ------------ | -------- | -------- |
| **Fixed window** | counter per window (e.g. per minute) | trivial | burst at the window edge (2× limit) |
| **Sliding window log** | keep timestamps of requests | exact | memory per request |
| **Sliding window counter** | weighted mix of two windows | accurate & cheap | approximation |
| **Token bucket** | tokens refill at a steady rate, each request takes one | allows controlled bursts | needs per-key state |
| **Leaky bucket** | requests queue and drain at a fixed rate | smooth output | adds latency |

```text
TOKEN BUCKET                      LEAKY BUCKET
capacity = 10, refill = 5/s       drain rate = 5/s

 ██████████  ← tokens available    requests ──► [ queue ] ──► steady 5/s out
 each request consumes 1 token
 empty bucket ⇒ 429
```

## Where the limiter lives

| Location | Pros | Cons |
| -------- | ---- | ---- |
| **Client / SDK** | cheapest, no server load | untrusted, easily bypassed |
| **API gateway / edge** | one place, protects everything | coarse (per key, not per business rule) |
| **Service middleware** | business-aware, per endpoint | load on the service itself |
| **Distributed limiter (Redis)** | shared across instances | one more critical dependency |

> [!tip] The standard shape
> **Edge limiter** for volume (per IP / per token, tens of lines of config) + **service limiter** for business rules (per account, per endpoint, per plan).

## Distributed rate limiting with Redis

```text
INCR   ratelimit:{apiKey}:{minute}    → atomic counter
EXPIRE ratelimit:{apiKey}:{minute} 60 → self-cleaning window
if count > limit → 429 + Retry-After
```

Or the token-bucket variant with a Lua script so the refill and the take are **one atomic step**.

> [!warning] Clock and replica traps
> - Counters on **different nodes with different clocks** drift — keep the counter in one place (Redis), not in each app instance.
> - Reading a limiter from a **read replica** gives stale counts and lets bursts through.

## Throttling and load shedding

| Technique | Meaning |
| --------- | ------- |
| **Throttle** | delay work to a sustainable rate (queue + worker) |
| **Concurrency limit** | cap in-flight requests per dependency |
| **Load shedding** | reject low-priority work early and cheaply (`503` + `Retry-After`) |
| **Back-pressure** | make producers slow down when consumers are saturated |
| **Priority classes** | checkout > search > recommendations |
| **Queue + `202 Accepted`** | move bursty work off the request path |

## Preparing for a spike

> [!example] A campaign three times a week
> 1. **Pre-scale** the read tier and warm the cache before the campaign.
> 2. **Rate limit** per client at the gateway so one caller cannot consume the pool.
> 3. **Queue** the write-heavy work (emails, invoices) and process it asynchronously.
> 4. **Degrade gracefully** — serve cached/stale content, hide non-essential modules.
> 5. **Watch** latency percentiles, queue depth and DB saturation; alert on *rate of change*, not just thresholds.

> [!danger] Retry storms
> When a service slows down, clients retry and multiply the load. Always combine retries with **exponential backoff + jitter + a retry budget**, and honour `Retry-After` — see [[19 - Resiliency Patterns]].

> [!info] Next
> Watching the system while it runs → [[17 - Observability - Logging, Monitoring, Metrics and Tracing]].

---

**Index:** [[00 - Index]] · **Prev:** [[15 - CDNs and Edge Computing]] · **Next:** [[17 - Observability - Logging, Monitoring, Metrics and Tracing]]

#system-design/scale
