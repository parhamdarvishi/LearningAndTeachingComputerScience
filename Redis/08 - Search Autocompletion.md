---
title: Search Autocompletion
chapter: 8
section: Use Cases
tags:
  - redis
  - search
  - autocomplete
  - sorted-sets
created: 2026-11-15
---

> [!abstract] Chapter 08 — Use case: real-time search autocompletion
> As the user types, the search box asks for suggestions. Redis answers from a **sorted set of prefixes** or an **inverted index**, ranked by frequency, in a single round trip.

# 08 — Search Autocompletion

## The flow

```text
  ┌──────────────┐   "red"   ┌──────────────────────┐
  │ Search box   │ ────────► │  Autocomplete service │
  │ (keystrokes) │           └──────────┬───────────┘
  └──────────────┘                      │
                                        ▼
                          ┌──────────────────────────────┐
                          │  Index structure in Redis    │
                          │  prefixes → ranked members   │
                          └──────────────┬───────────────┘
                                         │
                                         ▼
                          ┌──────────────────────────────┐
                          │  Relevance ranking           │
                          │  frequency · recency · popularity │
                          └──────────────────────────────┘
```

> [!quote] From the source
> Enhances the user experience by providing **instant search suggestions**.

## Two ways to build it

| Approach | How it works | Best when |
| -------- | ------------ | --------- |
| **Prefix sorted set** | For every prefix of a term, `ZADD` the full term with a score = frequency. `ZREVRANGE` the prefix key for the top N | Small-to-medium vocabulary, full control of ranking |
| **RediSearch / Redis Stack** | `FT.SUGGET` on a suggestion dictionary, or `FT.SEARCH` with a prefix query | Large vocabulary, fuzzy matching, typo tolerance |

> [!example] Prefix index with sorted sets
> ```bash
> # for the term "redis" with frequency 42, index every prefix
> ZADD ac:r 42 redis
> ZADD ac:re 42 redis
> ZADD ac:red 42 redis
> ZADD ac:redi 42 redis
> ZADD ac:redis 42 redis
>
> # user typed "red" → top 5 suggestions, most popular first
> ZREVRANGE ac:red 0 4
> ```

> [!tip] Score is the whole ranking
> Increment the score as users actually search (`ZINCRBY ac:red 1 redis`). The sorted set then *is* the relevance model — most frequent on top, no re-sorting at read time.

> [!warning] Watch the write amplification
> A 10-character term writes 10 keys. Trim the prefix depth (e.g. index the first 6 characters), and expire cold prefixes so [[10 - Memory Management and Eviction Policies]] is not what does the cleanup.

---

**Prev:** [[07 - Rate Limit]] · **Index:** [[00 - Index]] · **Next:** [[09 - Persistence - AOF vs RDB]]

#redis/use-cases/autocomplete
