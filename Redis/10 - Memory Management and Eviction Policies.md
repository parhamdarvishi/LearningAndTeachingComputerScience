---
title: Memory Management and Eviction Policies
chapter: 10
section: Durability and Memory
tags:
  - redis
  - memory
  - eviction
  - lru
  - lfu
  - ttl
created: 2026-11-15
---

> [!abstract] Chapter 10 — Memory management and eviction policies
> Memory is the lifeblood of an in-memory database. When RAM runs out, Redis either **deletes keys** according to an eviction policy or **refuses writes**.

# 10 — Memory Management and Eviction Policies

## Why this matters

> [!quote] From the source
> Redis is an in-memory database, so **memory is its lifeblood**. If you try to store more data than available RAM, Redis will start **evicting keys** (deleting data) or **refuse writes**, leading to unexpected application behaviour, **data loss**, or server crashes.

## Choosing the policy

```text
   write arrives ──► memory over maxmemory?
                       │ no  ──► apply the write
                       │ yes
                       ▼
              which policy is set?
                       │
        ┌──────────────┴───────────────┐
        ▼                              ▼
   noeviction                    *-lru / *-lfu / *-random / *-ttl
   refuse the write              remove keys, then apply the write
   (errors reach the app)        (data disappears silently)
```

## The eviction policies

> [!quote] From the source
> | Policy | Description |
> | ------ | ----------- |
> | `noeviction` | New values are not saved when the memory limit is reached. When a database uses replication, this applies to the primary database |
> | `allkeys-lru` | Keeps most recently used keys; removes least recently used (LRU) keys |
> | `allkeys-lfu` | Keeps frequently used keys; removes least frequently used (LFU) keys |
> | `allkeys-random` | Randomly removes keys |
> | `volatile-lru` | Removes least recently used keys with expire field set to true |
> | `volatile-lfu` | Removes least frequently used keys with expire field set to true |
> | `volatile-random` | Randomly removes keys with expire field set to true |
> | `volatile-ttl` | Removes least frequently used keys with expire field set to true and the shortest remaining time-to-live (TTL) value |

| Policy | Scope | Evicts | Use it when |
| ------ | ----- | ------ | ----------- |
| **`noeviction`** | — | nothing; writes fail | The data must not disappear (a primary store, a queue) |
| **`allkeys-lru`** | all keys | least recently used | A general cache where access has locality |
| **`allkeys-lfu`** | all keys | least frequently used | Popular items must survive a burst of one-off reads |
| **`allkeys-random`** | all keys | random key | Uniform access pattern; cheapest policy |
| **`volatile-lru`** | keys with TTL | least recently used | Mixed database: never touch keys without expiry |
| **`volatile-lfu`** | keys with TTL | least frequently used | Mixed database with skewed popularity |
| **`volatile-random`** | keys with TTL | random key | Mixed database, simplest rule |
| **`volatile-ttl`** | keys with TTL | closest to expiring | Prefer to lose what was going to expire anyway |

> [!example] A sensible cache configuration
> ```text
> maxmemory 4gb
> maxmemory-policy allkeys-lru
> maxmemory-samples 10     # higher = more accurate LRU/LFU approximation
> ```

> [!danger] `volatile-*` with no TTL keys does nothing
> If you pick a `volatile-*` policy but your keys have **no expiry**, Redis has nothing it is allowed to evict and behaves like `noeviction` — writes start failing. Either set TTLs on every key or use an `allkeys-*` policy.

> [!tip] Set `maxmemory` explicitly
> Leave `maxmemory` unset and Redis grows until the **OS** kills the process. Always set it below the real RAM (leave headroom for replication buffers and copy-on-write during snapshots).

> [!info] Reference
> [redis.io — memory and performance / eviction policy](https://redis.io/docs/latest/operate/rs/databases/memory-performance/eviction-policy/)

---

**Prev:** [[09 - Persistence - AOF vs RDB]] · **Index:** [[00 - Index]] · **Next:** [[11 - Cluster vs Sentinel]]

#redis/durability/eviction
