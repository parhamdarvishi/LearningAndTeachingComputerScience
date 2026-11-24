---
title: Caching Patterns
chapter: 3
section: Caching
tags:
  - redis
  - caching
  - patterns
  - locks
  - pub-sub
  - rate-limiting
created: 2026-11-15
---

> [!abstract] Chapter 03 — Patterns around caching
> Five patterns that come up again and again once Redis sits in front of a database: **cache aside**, **distributed lock**, **pub/sub**, **background queue** and the **sliding window rate limiter**.

# 03 — Caching Patterns

## The request path in one picture

```text
        ┌──────────┐   1. read    ┌───────────────┐   2. hit?  ┌──────────┐
        │  Client  │ ───────────► │     Redis     │ ─────────► │  Return  │
        └──────────┘              │    (cache)    │            │   data   │
             │                    └───────┬───────┘            └──────────┘
             │                            │ miss
             │                            ▼
             │                    ┌───────────────┐   3. read  ┌──────────┐
             └──────────────────► │   Database    │ ─────────► │  Write   │
                                  └───────────────┘            │ to cache │
                                                               └──────────┘
```

## The patterns

| Pattern | What it solves | Redis feature used |
| ------- | -------------- | ------------------ |
| **Cache Aside** | Read-heavy workloads: the application loads from the cache, and on a miss loads from the database and writes the value back | `GET` / `SET` with `EX` (TTL) |
| **Distributed Lock** | Only one process may do a critical job at a time across many servers | `SET key value NX PX ms` + safe release |
| **Pub/Sub** | One event, many listeners — notifications, cache invalidation fan-out | `PUBLISH` / `SUBSCRIBE` |
| **Background Queue** | Move slow work out of the request path and retry it later | `LPUSH` / `BRPOP`, or Streams |
| **Sliding Window Rate Limiter** | Cap how often a client may call an endpoint in a rolling window | `INCR` + `EXPIRE`, or sorted sets of timestamps |

> [!info] Cache aside in words
> The application — not the database and not Redis — owns the loading logic: read the cache, on a miss read the database, put the result back into the cache with a TTL, then return it. The full caching rationale is in [[04 - Redis Caching Overview]].

### Distributed lock

```text
SET lock:report:2026-11-15  <owner-token>  NX  PX 30000
```

> [!warning] Two rules for a correct lock
> - Always set an **expiry** (`PX`), otherwise a crashed holder blocks the lock forever.
> - Release only if the token still matches — use a small **Lua script** for an atomic "compare and delete" (see [[14 - Scripting with Lua and the .NET Client]]), never a plain `DEL`.

### Pub/Sub

> [!quote] Fire and forget
> `PUBLISH channel message` delivers to every current subscriber immediately. There is **no persistence**: a subscriber that was offline never sees the message. When you need that guarantee, use a **Stream** instead — the same choice the leaderboard design makes in [[06 - Real-time Analytics and Leaderboards]].

### Background queue

> [!example] A minimal work queue
> ```bash
> LPUSH  jobs:orders   '{"id":1042}'      # producer
> BRPOP  jobs:orders   5                  # worker, waits up to 5s
> ```
> Use `LPUSH` with `BRPOP` for **FIFO**, or `LPUSH` with `BLPOP` for **LIFO**. Because the pop is atomic, two workers never take the same job.

### Sliding window rate limiter

```text
ZADD   rl:user:42  <now-ms>  <request-id>     # record this request
ZREMRANGEBYSCORE rl:user:42 -inf  <now-ms - 60000>   # drop the old window
ZCARD  rl:user:42                              # count inside the window
```

> [!tip] Which counter first?
> For a simple "N requests per minute" rule, `INCR` + `EXPIRE` on a fixed window is enough and costs one key. Use the sorted-set window when the limit must be *truly* rolling — it is the same trick used by the limiter described in [[07 - Rate Limit]].

> [!success] Recap
> Cache aside for reads, locks for exclusive work, pub/sub or streams for events, lists for queues, `INCR`/`ZADD` for limits — nearly every Redis design is a combination of these five.

---

**Prev:** [[02 - Data Structures]] · **Index:** [[00 - Index]] · **Next:** [[04 - Redis Caching Overview]]

#redis/caching/patterns
