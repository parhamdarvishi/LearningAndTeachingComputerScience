---
title: Redis and the Single-Thread Question
chapter: 53
section: Concurrency
tags:
  - system-design
  - redis
  - concurrency
created: 2026-11-15
---

> [!abstract] Chapter 52 — Concurrency
> *"If Redis is single-threaded, how can it handle millions of requests per second?"* Because it never waits on a disk, never context-switches per request, and does almost nothing per command. Throughput comes from **cheap work × pipelining × sharding**, not from parallel execution inside one instance.

# 53 — The Redis question

> [!question] The question from the material
> **If Redis is single-threaded, how can it handle millions of requests per second?**

## Why one thread is fast

| Reason | Explanation |
| ------ | ----------- |
| **No disk on the hot path** | data lives in memory; persistence is a background concern |
| **No locks** | one thread means no contention, no deadlocks, no context switches |
| **O(1)–O(log n) commands** | `GET`, `SET`, `INCR`, `LPUSH` are trivial operations |
| **I/O multiplexing** | one event loop serves thousands of sockets (`epoll`/`kqueue`) |
| **Pipelining** | a client can send 1 000 commands without waiting for replies |
| **Sharding (Redis Cluster)** | many one-threaded instances scale horizontally |
| **Compact encoding** | small hashes/lists use very little memory |

```text
   10 000 idle connections ──► event loop (1 thread) ──►
        "which socket has data ready?"  ⇒ do a microsecond-size command
        ⇒ reply ⇒ next socket
   No waiting, no blocking calls, no thread hand-off.
```

> [!info] The caveat: one slow command blocks everything
> Because it is single-threaded, **one `KEYS *` or `SMEMBERS` on a huge set** freezes the whole instance. Rules: never use `KEYS` in production (use `SCAN`), avoid huge multi-key commands, prefer `UNLINK` over `DEL` for big keys.

## How it maps to the wallet problem

> [!important] Atomicity for free
> Redis executes **one command atomically**. The scripts (`EVAL`, Lua) run as a single unit, which gives you a read-decide-write step with no race:
>
> ```lua
> -- atomic "withdraw if enough balance"
> local balance = tonumber(redis.call('GET', KEYS[1]))
> if balance >= tonumber(ARGV[1]) then
>   redis.call('DECRBY', KEYS[1], ARGV[1])
>   return 1
> end
> return 0
> ```
>
> That is the same pattern as `UPDATE … WHERE balance >= x`, executed in memory.

> [!warning] Redis is not the source of truth
> With `appendonly` off, a crash can lose recent writes. Use Redis for **cache, locks, rate limiters, sessions and counters** — and keep the **ledger in a durable database** with reconciliation. See [[45 - Reconciliation and the Reconciliation Loop]].

## Where the limits really are

| Limit | Mitigation |
| ----- | ---------- |
| one thread per shard | Redis Cluster, many shards |
| memory | eviction policies, key TTLs, right encoding |
| network round trips | pipelining, `MGET`, Lua scripts, client-side caching |
| big keys / hot keys | split keys, local cache in front |
| persistence cost | tune `appendfsync`, use replicas for snapshots |

> [!tip] Related material
> The full Redis track is in **[[00 - Index|Redis]]** — data types, persistence, clustering and locking patterns.

> [!info] Next
> The lock that spans machines → [[55 - Distributed Lock]]; the performance view of the same system → [[39 - Latency and Throughput]].

---

**Index:** [[00 - Index]] · **Prev:** [[52 - Concurrency - The Last Item Problem]] · **Next:** [[55 - Distributed Lock]]

#system-design/concurrency
