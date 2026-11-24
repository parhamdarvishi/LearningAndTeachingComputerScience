---
title: Cost vs Performance Trade-offs
chapter: 20
section: Operability and Security
tags:
  - system-design
  - cost
  - trade-offs
created: 2026-11-15
---

> [!abstract] Chapter 20 — Operability and Security
> Every performance improvement has a price, and every cost cut shows up as latency, risk or effort somewhere. A design is **finished** when the trade-off is **explicit** — written down, with the number attached.

# 20 — Cost vs. Performance Trade-offs

## The levers

| Lever | Buys | Costs |
| ----- | ---- | ----- |
| **Bigger instance** | instant speed | money, ceiling |
| **More instances** | availability, throughput | money, complexity, coordination |
| **Cache layer** | latency, DB offload | staleness, invalidation work, another system |
| **Read replicas** | read scale | lag, money, failover risk |
| **Async / queue** | absorbs spikes, hides latency | eventual consistency, duplicates |
| **CDN** | global latency | egress cost, cache-control discipline |
| **Denormalisation** | faster reads | write cost, drift |
| **Columnar / partition** | analytics speed | pipeline complexity |
| **Autoscaling** | pay only for what you use | cold starts, scaling lag, noisy neighbours |
| **Reserved capacity** | lower unit price | commitment, idle waste |

> [!info] The useful equation
> **Cost per request** and **latency per request** almost always move in opposite directions. Write down the *unit*: requests/s per dollar, or ms per dollar. Then the discussion becomes engineering instead of opinion.

## Typical trade-off table

| Requirement | Cheap option | Expensive option | When the expensive one wins |
| ----------- | ------------ | ---------------- | --------------------------- |
| **Read latency** | shared DB | dedicated cache + replicas | hot keys, read/write ratio > 10:1 |
| **Write throughput** | scale up | sharded + partition per tenant | write rate exceeds one node |
| **Durability** | daily backup | synchronous cross-region replication | money / ledger / legal data |
| **Freshness** | TTL cache | strong consistency reads | checkout, balance, inventory lock |
| **Availability** | single region | multi-region active/active | RTO of minutes, revenue-critical |
| **Analytics** | query the primary | warehouse / lake | reporting load affects users |

> [!warning] The four most expensive "free" decisions
> 1. **Chattiness** — 30 round trips per page multiplies every infra choice.
> 2. **N+1 queries** — 10× the database load, invisible in development.
> 3. **Logging everything** — observability bills grow faster than traffic.
> 4. **Multi-region "just in case"** — the hardest cost to justify and the easiest to underestimate.

## Writing the trade-off down

> [!tip] A one-line record per decision
> *“We accept **up to 5 s of stale prices** (currency rates) in exchange for **~40 % fewer** database reads. Revisit if the refund rate changes.”*
>
> This is an **architecture decision record** — the shortest useful form of one is: **context → decision → consequences**.

> [!question] Questions to ask in a review
> - What is the **load** today, and in 12 months?
> - What is the **latency budget** for this call, and who else spends from it?
> - Which failure can we **afford**, and which one can we not?
> - What is the **cost per 1 000 requests**, all-in?

> [!info] Next
> Putting all of it together → [[22 - Final Group Project]].

---

**Index:** [[00 - Index]] · **Prev:** [[19 - Resiliency Patterns]] · **Next:** [[21 - Requirements Engineering - The Ride-Hailing Scenario]]

#system-design/operability
