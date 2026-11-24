---
title: Rate Limit
chapter: 7
section: Use Cases
tags:
  - redis
  - rate-limiting
  - api
  - protection
created: 2026-11-15
---

> [!abstract] Chapter 07 — Use case: rate limit
> A rate limiter in front of the API counts requests per client and **rejects** the ones over the limit, protecting both the service and the budget behind it.

# 07 — Rate Limit

## Where the limiter sits

```text
   ┌────────┐   request    ┌───────────────┐   pass    ┌─────────────────────┐
   │ Client │ ───────────► │  Rate limiter │ ────────► │  API / Application  │
   └────────┘              │  (Redis)      │           └─────────────────────┘
                           └───────┬───────┘
                                   │ over the limit
                                   ▼
                           ┌───────────────┐
                           │    Reject     │   → HTTP 429 Too Many Requests
                           └───────────────┘
```

## Why limit at all

> [!quote] From the source
> - **Protects APIs from overuse**
> - **Prevents denial-of-service attacks**
> - **Ensures fair resource usage**

| Goal | What the limiter does |
| ---- | --------------------- |
| **Protection** | Stops a single client (buggy retry loop or scraper) from exhausting the service |
| **Availability** | Blunts denial-of-service traffic before it reaches the expensive layers |
| **Fairness** | Every tenant gets its documented quota; noisy neighbours cannot starve the rest |
| **Cost control** | Caps calls to metered downstream services and databases |

> [!example] Fixed window — the cheapest limiter
> ```bash
> INCR   rl:user:42:202611151430     # one key per minute bucket
> EXPIRE rl:user:42:202611151430 60  # only needed on the first hit
> # if the returned count > limit → reject with 429
> ```
> Atomic, one key, and Redis is shared, so **every instance sees the same counter**.

> [!tip] Rolling window when the edge matters
> A fixed window lets a client send 2× the limit across a bucket boundary. Use the sorted-set sliding window from [[03 - Caching Patterns]], or the token-bucket snippet below.

> [!example] Token bucket in Lua (atomic)
> ```lua
> -- KEYS[1] = bucket key, ARGV = capacity, refill per second, now (ms)
> local capacity, rate, now = tonumber(ARGV[1]), tonumber(ARGV[2]), tonumber(ARGV[3])
> local bucket = redis.call('HMGET', KEYS[1], 'tokens', 'ts')
> local tokens = tonumber(bucket[1]) or capacity
> local ts     = tonumber(bucket[2]) or now
> tokens = math.min(capacity, tokens + (now - ts) / 1000 * rate)
> if tokens < 1 then return 0 end                      -- reject
> redis.call('HMSET', KEYS[1], 'tokens', tokens - 1, 'ts', now)
> redis.call('PEXPIRE', KEYS[1], math.ceil(capacity / rate * 1000))
> return 1                                             -- pass
> ```

> [!warning] Decide the identity of the client
> Rate limit **per API key or user id** — not per IP — behind a proxy; and always return `429` with a `Retry-After` header so well-behaved clients back off instead of hammering.

---

**Prev:** [[06 - Real-time Analytics and Leaderboards]] · **Index:** [[00 - Index]] · **Next:** [[08 - Search Autocompletion]]

#redis/use-cases/rate-limit
