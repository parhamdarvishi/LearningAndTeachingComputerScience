---
title: Caching - Redis, Memcached, When and Why
chapter: 10
section: Building Blocks
tags:
  - system-design
  - caching
  - redis
created: 2026-11-15
---

> [!abstract] Chapter 10 — Building Blocks
> **Caching** stores the result of an expensive operation close to the consumer. It is the highest-leverage building block in system design — and the one with the sharpest failure mode, **stale data**. This chapter keeps the cache positions, the Redis vs. Memcached comparison, the eviction policies and the invalidation strategies.

# 10 — Caching

## Where a cache can live

| Layer | Example | Hit cost |
| ----- | ------- | -------- |
| **Browser** | `Cache-Control`, `ETag` | 0 network |
| **CDN / edge** | cached static and cacheable responses | ~10 ms |
| **Reverse proxy** | nginx / API gateway cache | ~1 ms network |
| **Application** | in-process memory (`IMemoryCache`) | nanoseconds |
| **Distributed cache** | Redis, Memcached | ~1 ms |
| **Database** | buffer pool, query cache | microseconds |
| **Client-side database** | Redis read replicas | — |

> [!tip] The caching order
> A cache **closer to the user** saves more work but is harder to invalidate. Push data as far out as the freshness requirement allows, and no further.

## When and why

> [!info] Good candidates
> - Reads far outnumber writes.
> - The same key is requested repeatedly (**hot keys**).
> - Computation is expensive but the result is reusable.
> - A small amount of staleness is acceptable.

> [!warning] Bad candidates
> - Data that must be **immediately** consistent (account balance, inventory count at checkout).
> - One-off, unique queries — you pay the write cost and never get a hit.
> - Data larger than the cache with random access — eviction churn, no hits.

## Redis vs. Memcached

| | **Redis** | **Memcached** |
| --- | --------- | ------------- |
| **Data types** | strings, lists, sets, sorted sets, hashes, streams, HyperLogLog, bitmaps | strings / blobs only |
| **Persistence** | RDB snapshots, AOF | none |
| **Replication** | primary/replica, Sentinel, Cluster | none built-in (client-side sharding) |
| **Pub/Sub** | yes | no |
| **Scripting** | Lua functions | no |
| **Transactions** | `MULTI`/`EXEC`, optimistic | `gets`/`cas` |
| **Threading** | single-threaded event loop (I/O threads optional) | multi-threaded |
| **Typical use** | cache + locks + rate limiter + queues + leaderboards | pure, simple object cache |

> [!question] Redis is single-threaded — how does it handle millions of requests per second?
> Because it does **no disk I/O on the hot path**, its work per request is a few **in-memory** operations. It uses **I/O multiplexing** (an event loop) instead of one thread per connection, so thousands of connections wait cheaply while the CPU is busy only on actual commands. Throughput comes from **cheap operations × pipelining × sharding**, not from parallelism inside one instance.

## Eviction and invalidation

| Policy | Evicts | Use when |
| ------ | ------ | -------- |
| **LRU** (Least Recently Used) | the least recently accessed | classic web cache, recency predicts reuse |
| **LFU** (Least Frequently Used) | the least frequently accessed | stable hot set, recency is noisy |
| **TTL** (Time To Live) | expired entries | data with a natural freshness window |
| **Random / allkeys / volatile** | random / any key / keys with TTL | memory pressure, session stores |

| Strategy | Read path | Write path | Risk |
| -------- | --------- | ---------- | ---- |
| **Cache-aside** | app checks cache, on miss loads DB and fills | app writes DB, invalidates cache | stale on racy writes |
| **Read-through** | cache library loads on miss | — | flavour of cache-aside |
| **Write-through** | cache | app writes cache, cache writes DB | write latency |
| **Write-behind** | cache | cache writes DB asynchronously | **data loss** on crash |

> [!danger] The three cache failure modes
> - **Stampede / thundering herd** — a hot key expires and thousands of requests hit the database at once. Mitigate with jittered TTLs, a rebuild lock or *soft* expiry.
> - **Avalanche** — the cache tier itself goes down; the database takes the full load. Mitigate with a circuit breaker and a degraded mode.
> - **Penetration** — requests for keys that do not exist bypass the cache every time. Mitigate with negative caching and input validation.

> [!info] Next
> Spreading traffic across many servers → [[11 - Load Balancing and Reverse Proxies]].

---

**Index:** [[00 - Index]] · **Prev:** [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]] · **Next:** [[11 - Load Balancing and Reverse Proxies]]

#system-design/building-blocks
