---
title: Latency and Throughput
chapter: 39
section: Infrastructure
tags:
  - system-design
  - latency
  - performance
created: 2026-11-15
---

> [!abstract] Chapter 38 — Infrastructure
> **Latency** is how long one request takes; **throughput** is how many requests complete per second. They are not the same axis: a system can be fast for one user and useless for a million, or handle a million and be slow for each.

# 39 — Latency and Throughput

## The numbers to memorise

| Operation | Order of magnitude |
| --------- | ------------------ |
| L1 cache reference | ~0.5 ns |
| memory read | ~100 ns |
| SSD random read | ~100 µs |
| same-datacentre round trip | ~0.5 ms |
| same-region round trip | ~1–2 ms |
| disk seek on HDD | ~10 ms |
| cross-continent round trip | ~100–150 ms |
| TLS handshake (new connection) | +1–2 RTT |
| DNS lookup (uncached) | +20–120 ms |

> [!tip] The single most useful fact
> **Memory is ~100× faster than SSD and ~1000× faster than a cross-continent round trip.** That ratio is the whole justification for caching and CDNs.

## Latency vs. throughput

```text
   LATENCY (per request)            THROUGHPUT (per second)
   ──────────────────────           ───────────────────────
   one lane, fast car               many lanes, many cars
   fixed by RTT, hops, work         fixed by parallelism, batching
   improved by: caching,           improved by: replicas, sharding,
     fewer hops, indexes,           queues, batching, async
     colocation
```

> [!warning] Little's Law, informally
> `concurrency = throughput × latency`. If you need 10 000 RPS at 100 ms latency, you need **1 000 requests in flight** — and that means 1 000 threads, connections or async tasks. Copy that number into your capacity plan.

## Percentiles

| Metric | Use |
| ------ | --- |
| **p50** | the typical user |
| **p95 / p99** | the users who complain, and the tail that hides in the average |
| **avg** | almost never useful alone |

> [!danger] The tail at scale
> A request that fans out to 100 services, each with a 1 % p99 problem, has a **~63 %** chance of hitting at least one slow call. Tail latency multiplies with fan-out — which is why hedged requests, timeouts and per-dependency budgets matter more in service meshes than in monoliths.

## Improving each side

| Goal | Techniques |
| ---- | ---------- |
| **Lower latency** | cache, CDN, index, fewer hops, connection pooling, colocation, keep-alive, HTTP/2 or /3 |
| **Raise throughput** | horizontal scaling, sharding, batching, async I/O, queues, back-pressure |
| **Both** | remove N+1 queries, remove chatty calls, compress payloads, paginate |

> [!info] Next
> The mechanism that raises throughput → [[40 - Scaling - Vertical and Horizontal]].

---

**Index:** [[00 - Index]] · **Prev:** [[38 - REST and RESTful APIs]] · **Next:** [[40 - Scaling - Vertical and Horizontal]]

#system-design/infrastructure
