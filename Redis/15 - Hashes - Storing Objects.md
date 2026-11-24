---
title: Hashes - Storing Objects
chapter: 15
section: Data Structures in Practice
tags:
  - redis
  - hashes
  - objects
  - data-model
created: 2026-11-15
---

> [!abstract] Chapter 15 — Hashes: storing objects
> A hash is a **field → value map under a single key** — the natural fit for anything that looks like an object, a profile or a configuration block.

# 15 — Hashes — Storing Objects

## What a hash is for

> [!quote] From the source
> Storing **objects or structured data** where each object has **multiple fields**. Think of it like a **hash map or dictionary within a single Redis key**. Excellent for **user profiles**, **product details**, or **configuration settings**.

| Aspect | Hash | String-per-field |
| ------ | ---- | ---------------- |
| **Key count** | one key per object | one key per field |
| **Read whole object** | one `HGETALL` — one round trip | N `GET`s, or `MGET` |
| **Read one field** | `HGET` — cheap | `GET` — cheap |
| **Update one field** | `HSET` — no read-modify-write | `SET` |
| **Memory** | compact for many small fields | more overhead per key |
| **Partial expiry** | not supported (TTL is per key) | per-field TTL possible |

```text
   key: "user:42"
   ┌──────────────────────────────────────────┐
   │  name      : "Parham"                    │
   │  email     : "p@example.com"             │
   │  plan      : "pro"                       │
   │  logins    : "12"                        │
   └──────────────────────────────────────────┘
        HSET / HGET / HINCRBY / HDEL / HGETALL
```

> [!example] Everyday hash commands
> ```bash
> HSET    user:42 name "Parham" plan "pro" logins 0   # create / update fields
> HGET    user:42 plan                               # single field
> HINCRBY user:42 logins 1                           # atomic counter on a field
> HDEL    user:42 email                              # remove a field
> HGETALL user:42                                    # whole object
> HKEYS / HVALS / HLEN / HEXISTS user:42             # introspection
> EXPIRE  user:42 3600                               # TTL applies to the whole key
> ```

> [!tip] Hash or many strings?
> Use a **hash** when you usually need the object as a whole, or when the object has many small fields. Use **separate string keys** when fields need **independent TTLs** (for example an `otp` field that must expire sooner than the profile).

> [!warning] No per-field TTL
> Redis expires **keys**, not fields. If one field must expire alone, it needs its own key — a design decision worth making before the model is in production.

---

**Prev:** [[14 - Scripting with Lua and the .NET Client]] · **Index:** [[00 - Index]] · **Next:** [[16 - Sets - Unique Members]]

#redis/data-model/hashes
