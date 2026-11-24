---
title: Real-time Analytics and Leaderboards
chapter: 6
section: Use Cases
tags:
  - redis
  - analytics
  - leaderboard
  - sorted-sets
  - streams
created: 2026-11-15
---

> [!abstract] Chapter 06 — Use case: real-time analytics and leaderboards
> User actions arrive as events, are ingested in order by **Streams**, and are served back as **rankings** by **sorted sets** — the shape behind gaming leaderboards, trending topics and live metrics.

# 06 — Real-time Analytics and Leaderboards

## The architecture

```text
 ┌──────────┐   user actions   ┌────────────────────┐
 │  Client  │ ───────────────► │  Ingestion path    │
 │  (app)   │                  │  Redis Stream      │
 └──────────┘                  └─────────┬──────────┘
                                         │  processing (worker / consumer group)
                                         ▼
                       ┌─────────────────────────────────────┐
                       │  Redis: Sorted Sets  ·  Pub/Sub     │
                       │  scores, ranks, live notifications  │
                       └─────────────────┬───────────────────┘
                                         │
                                         ▼
                       ┌─────────────────────────────────────┐
                       │  Visualisation layer                │
                       │  dashboards · personalised feeds    │
                       └─────────────────────────────────────┘
```

> [!info] Why two structures
> The **Stream** is the ordered, replayable log of *what happened* (`XADD` / `XREADGROUP`). The **sorted set** is the materialised *answer* (`ZINCRBY` / `ZREVRANGE`), which is what a leaderboard query actually asks for. **Pub/Sub** pushes the change to connected clients without polling.

## What it is used for

> [!quote] From the source
> - **Gaming leaderboards:** showing top players by score in real-time.
> - **Real-time trending topics:** tracking the most popular hashtags or articles.
> - **Application performance monitoring:** aggregating real-time metrics like active users or requests per second.

| Use case | Write | Read |
| -------- | ----- | ---- |
| **Gaming leaderboard** | `ZINCRBY board 10 player:42` | `ZREVRANGE board 0 9 WITHSCORES` |
| **Trending topics** | `ZINCRBY trending:2026-11-15 1 "#redis"` | `ZREVRANGE trending:2026-11-15 0 19` |
| **Performance monitoring** | `INCR rps:minute:202611151430` | `GET` the last N minute keys, or a time series |

> [!example] A leaderboard, end to end
> ```bash
> ZADD     game:board 9800 ali       # seed
> ZINCRBY  game:board 250  sara      # sara scored 250 → 250
> ZREVRANK game:board sara           # 0-based rank, highest score first
> ZREVRANGE game:board 0 2 WITHSCORES
> ```

> [!tip] Rank queries are O(log N)
> A sorted set is a skip list, so `ZADD`, `ZINCRBY` and `ZRANK` all stay logarithmic even with millions of players — no full scan like an `ORDER BY` over a table.

> [!warning] Bound the history
> Per-minute and per-day keys grow without limit. Give them a TTL (`EXPIRE`), or bucket them (hourly keys) and roll up — otherwise [[10 - Memory Management and Eviction Policies]] becomes the thing that deletes your metrics.

---

**Prev:** [[05 - Session Management]] · **Index:** [[00 - Index]] · **Next:** [[07 - Rate Limit]]

#redis/use-cases/analytics
