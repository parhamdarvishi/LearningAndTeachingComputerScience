---
title: Sets - Unique Members
chapter: 16
section: Data Structures in Practice
tags:
  - redis
  - sets
  - membership
  - relationships
created: 2026-11-15
---

> [!abstract] Chapter 16 — Sets: unique members
> A set stores **unique, unordered members** and answers "is it in there?" in constant time — the structure for tags, memberships and relationships.

# 16 — Sets — Unique Members

## What a set is for

> [!quote] From the source
> Storing **unique items**, **managing relationships** (for example, the users in a group), or **quickly checking for membership**.

| Need | Set command | Cost |
| ---- | ----------- | ---- |
| Add a member (ignores duplicates) | `SADD` | O(1) |
| Membership test | `SISMEMBER` | O(1) |
| Remove / count | `SREM` / `SCARD` | O(1) |
| List members | `SMEMBERS` | O(N) |
| Random pick | `SRANDMEMBER` / `SPOP` | O(1) |
| Tags of an object | one set per object, `SINTER` for "has all tags" | set ops |

```text
   "post:7:tags"  ──►  { redis , cache , database }      (unique, unordered)

   "group:devs"   ──►  { 42 , 77 , 109 , 512 }
   "group:ops"    ──►  { 77 , 512 , 640 }

   SINTER group:devs group:ops  ──► { 77 , 512 }        both groups
   SUNION group:devs group:ops  ──► { 42,77,109,512,640 }
   SDIFF  group:devs group:ops  ──► { 42 , 109 }        devs only
```

> [!example] Set algebra as a query language
> ```bash
> SADD    post:7:tags redis cache database
> SADD    post:8:tags redis
> SISMEMBER post:7:tags cache           # 1 — boolean check, O(1)
> SINTER  post:7:tags post:8:tags       # related posts by shared tags
> SRANDMEMBER post:7:tags 2             # sampling without repeats
> SPOP    post:7:tags                   # pop a random member (queues / draw)
> ```

> [!tip] Set vs sorted set
> Use a **set** when only membership matters. Use a **sorted set** ([[02 - Data Structures]]) as soon as the order or a score matters — a leaderboard cannot be built from a set.

> [!warning] Uniqueness is not ordering
> `SMEMBERS` order is unspecified and may change between calls. Never rely on it for pagination or for "most recent"; add a score (sorted set) or a timestamp (list) if order matters.

---

**Prev:** [[15 - Hashes - Storing Objects]] · **Index:** [[00 - Index]] · **Next:** [[Style Snippet]]

#redis/data-model/sets
