---
title: Redis Caching Overview
chapter: 4
section: Caching
tags:
  - redis
  - caching
  - performance
  - scalability
created: 2026-11-15
---

> [!abstract] Chapter 04 — Redis caching overview
> Why caching is *the* primary use case for Redis, and the three things it buys an application: **speed**, **relief for the database** and **room to scale**.

# 04 — Redis Caching Overview

## How the cache sits in the architecture

```text
                 ┌──────────────────────────────────────────┐
   requests ───► │  Application servers  (stateless, N×)    │
                 └───────────────┬──────────────┬───────────┘
                                 │ hit          │ miss
                                 ▼              ▼
                     ┌───────────────────┐   ┌──────────────────┐
                     │  Redis (in-memory)│   │  Database (disk) │
                     │  sub-millisecond  │   │  slower, durable │
                     └───────────────────┘   └──────────────────┘
```

## Why Redis for caching

> [!quote] From the source
> - Redis **excels at caching data**
> - **Caching is a primary use case**
> - **Improves application performance**
> - **Reduces database load significantly**

| Benefit | What it means in practice |
| ------- | ------------------------- |
| **Performance** | Reads are served from RAM in the sub-millisecond range instead of a disk-backed round trip |
| **Database load** | Hot rows are answered by the cache, so the database stops being the bottleneck |
| **Simplicity** | A TTL on `SET` gives you expiry for free — no cleanup job to write |
| **Shared state** | All application instances see the same cache, which enables the stateless servers of [[05 - Session Management]] |
| **Flexible structures** | The cache entry can be a string, a hash or a sorted set — see [[02 - Data Structures]] |

> [!tip] Cache the expensive, not the trivial
> A cache entry costs a round trip and memory. Cache what is **expensive to compute or fetch** and **read far more often than written**; leave the cheap queries alone.

> [!warning] Every cache needs an exit
> Give every entry a **TTL** and decide in advance how a stale value is detected. Without expiry, memory fills up and eviction decides for you — see [[10 - Memory Management and Eviction Policies]].

> [!info] Next
> The rest of this section is four concrete use cases: **sessions** ([[05 - Session Management]]), **real-time analytics and leaderboards** ([[06 - Real-time Analytics and Leaderboards]]), **rate limiting** ([[07 - Rate Limit]]) and **search autocompletion** ([[08 - Search Autocompletion]]).

---

**Prev:** [[03 - Caching Patterns]] · **Index:** [[00 - Index]] · **Next:** [[05 - Session Management]]

#redis/caching/overview
