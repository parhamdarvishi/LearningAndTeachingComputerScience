---
title: Scaling - Vertical and Horizontal
chapter: 40
section: Scale
tags:
  - system-design
  - scaling
created: 2026-11-15
---

> [!abstract] Chapter 39 — Scale
> **Vertical scaling** (scale up) means a bigger machine; **horizontal scaling** (scale out) means more machines. Vertical is simpler and has a ceiling; horizontal is unlimited and has a complexity price. Almost every real design does both, at different layers.

# 40 — Scaling

## The two axes

| | **Vertical (scale up)** | **Horizontal (scale out)** |
| --- | ----------------------- | -------------------------- |
| **Action** | bigger CPU / RAM / disk | more instances |
| **Ceiling** | hardware and price | practically none |
| **Code changes** | usually none | **statelessness**, partitioning, coordination |
| **Failure impact** | the whole node | one of N |
| **Cost curve** | super-linear (2× power for 4× price) | linear-ish, with ops overhead |
| **Deploy** | restart, downtime | rolling |
| **Best for** | databases first, small systems | app tier, workers, gateways |

```text
   SCALE UP                       SCALE OUT
   ┌─────────────┐                ┌────┐ ┌────┐ ┌────┐ ┌────┐
   │             │                │ s1 │ │ s2 │ │ s3 │ │ s4 │
   │   one big   │                └────┘ └────┘ └────┘ └────┘
   │   machine   │                       ▲
   └─────────────┘                    load balancer
```

## What must be true to scale out

> [!important] Preconditions for horizontal scaling
> 1. **No in-process state** — sessions, caches and files move out of the process.
> 2. **Idempotent writes** — any instance may handle any retry.
> 3. **Shared nothing per node** — apart from the database and the cache.
> 4. **Health checks and graceful shutdown** — instances appear and disappear constantly.
> 5. **Data partitioning** — reads can be replicated, writes need sharding.

| Shared state | Move it to |
| ------------ | ---------- |
| session | cookie/token + Redis |
| uploaded file | object storage + CDN |
| in-memory cache | distributed cache |
| scheduled job | leader election / distributed lock |
| counter / sequence | database or atomic service |

## Layer-by-layer reality

| Layer | Scales how | Limit |
| ----- | ---------- | ----- |
| **Web / API** | horizontally, trivially | connection handling |
| **Workers** | horizontally, by partition | ordering per partition |
| **Cache** | shards / cluster | hot keys |
| **Relational DB** | vertical → read replicas → sharding | write throughput, joins |
| **NoSQL** | horizontal by design | query flexibility |
| **Object storage / CDN** | effectively unlimited | cost, consistency of listing |

> [!warning] Autoscaling is not a strategy
> Autoscaling reacts **after** the load arrives, and cold starts/DB connections make the reaction slow. Pre-scale for known events (a campaign, a launch) and treat autoscaling as the safety net, not the plan.

> [!info] Next
> The ceiling that is not the CPU → [[41 - RTO and RPO]].

---

**Index:** [[00 - Index]] · **Prev:** [[39 - Latency and Throughput]] · **Next:** [[41 - RTO and RPO]]

#system-design/scale
