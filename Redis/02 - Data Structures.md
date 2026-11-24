---
title: Data Structures
chapter: 2
section: Data Model
tags:
  - redis
  - data-structures
  - strings
  - lists
  - sets
  - hashes
  - sorted-sets
created: 2026-11-15
---

> [!abstract] Chapter 02 — Data structures
> Redis is not a plain key-value store: each key holds one of **five core data structures**, and picking the right one is most of the design work.

# 02 — Data Structures

## The five structures

> [!quote] From the source
> - **strings** — simple key-value; can store text, numbers or binary
> - **lists** — ordered; good for queues and timelines
> - **sets** — unordered, unique members; good for tags and relationships
> - **hashes** — field-value maps; good for objects
> - **sorted sets** — members with scores; good for leaderboards and rankings

| Structure | Shape | Typical use | Everyday commands |
| --------- | ----- | ----------- | ----------------- |
| **String** | one value per key | cache entries, counters, flags, binary blobs | `SET` `GET` `INCR` `APPEND` |
| **List** | ordered sequence, duplicates allowed | queues (FIFO/LIFO), timelines, activity feeds | `LPUSH` `RPOP` `LRANGE` |
| **Set** | unordered, unique members | tags, relationships, membership tests | `SADD` `SISMEMBER` `SINTER` |
| **Hash** | field → value map under one key | objects, profiles, configuration | `HSET` `HGET` `HGETALL` |
| **Sorted set** | unique members ordered by score | leaderboards, rankings, time-ordered indexes | `ZADD` `ZRANGE` `ZINCRBY` |

```text
key "user:42:name"      ──► string  ──► "Parham"

key "queue:emails"      ──► list    ──► [ m3 , m2 , m1 ]        (ordered, duplicates ok)

key "post:7:tags"       ──► set     ──► { redis, cache, db }    (unordered, unique)

key "user:42"           ──► hash    ──► { name: "Parham", plan: "pro", logins: "12" }

key "game:leaderboard"  ──► zset    ──► { ali: 9800, sara: 9450, reza: 9100 }
```

> [!info] The hash example in practice
> Storing an object as one hash keeps every field under a single key, so a *read of the whole object* is one round trip instead of N string lookups. See the object example in [[15 - Hashes - Storing Objects]].

## How this differs from a relational database

> [!quote] From the source
> - **no fixed schema**
> - **everything lives in RAM**
> - **persistence is optional**
> - **operations are atomic by default**

| Relational database | Redis |
| ------------------- | ----- |
| Schema declared up front; `ALTER TABLE` to change it | No fixed schema: a key simply appears with whatever structure you write |
| Data on disk, pages cached in memory | Everything lives in RAM; disk is only for persistence |
| Durability is the default assumption | Persistence is optional — see [[09 - Persistence - AOF vs RDB]] |
| Transactions are explicit (`BEGIN` / `COMMIT`) | Single commands are atomic by default; groups need `MULTI` / `EXEC` or Lua |

> [!warning] RAM is the budget
> "Everything lives in RAM" is the reason Redis is fast — and the reason the eviction policies in [[10 - Memory Management and Eviction Policies]] matter so much.

> [!success] Recap
> Choose the structure from the **access pattern**, not from the shape of the object: counters want strings, feeds want lists, memberships want sets, objects want hashes, and anything "ordered by a number" wants a sorted set.

---

**Prev:** [[01 - Redis References]] · **Index:** [[00 - Index]] · **Next:** [[03 - Caching Patterns]]

#redis/data-model/structures
