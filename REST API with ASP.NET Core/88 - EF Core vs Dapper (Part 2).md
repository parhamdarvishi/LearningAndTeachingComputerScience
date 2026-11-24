---
title: EF Core vs Dapper (Part 2)
chapter: 88
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
  - dapper
  - performance
created: 2026-11-14
---

> [!abstract] Chapter 88 — Entity Framework
> Part 2: what low abstraction means, and the **performance** comparison.

# 88 — Which ORM is better for your .NET project? — Part 2

## What minimal abstraction means

> This means that you'll have **more control over the SQL queries** that are executed, which can be helpful if you want to **optimize the performance** of your queries.

> However, it also means that you'll need to **understand the underlying database structure well** and be **comfortable working with raw SQL queries**.

## 2. Performance

> **Dapper provides less abstraction and can be faster than EF Core when executing complex queries.**

> **Dapper runs SQL queries you provide from your code**, whereas **EF Core generates them based on the data model you've defined**.

> Although **EF 8 will have raw SQL support**, similar to Dapper, **performance isn't on par yet**.

> It's worth noting that the **performance difference between EF Core and Dapper is not always significant**, and in some cases **EF Core can be just as fast as Dapper**.

## Summary

| Scenario | Likely winner |
| -------- | ------------- |
| Simple CRUD by primary key | Tie (EF Core may be faster thanks to tracking/caching) |
| Complex multi-join reporting query | **Dapper** (fewer allocations, no tracking) |
| Large "read 100k rows" projections | **Dapper** with `Query<T>` |
| Write with many related entities | **EF Core** (change tracking, batching) |
| Micro-benchmark of a single SELECT | Marginal — often within noise |

## The usual hot spots in EF Core

| Problem | Fix |
| ------- | --- |
| Change tracking on read-only queries | `.AsNoTracking()` |
| Over-fetching columns | `.Select(p => new Dto { ... })` |
| **N+1** queries | `.Include()` or a projection |
| Client-side evaluation | Ensure the predicate translates to SQL |
| Loading huge graphs | Split queries / pagination |

> [!tip] The practical answer
> Measure with real data and real queries. "Dapper is faster" is true for *some* queries and false for others — and EF Core is dramatically more **productive** for the rest of the codebase.

---

**Prev:** [[87 - EF Core vs Dapper (Part 1)]] · **Next:** [[89 - EF Core vs Dapper (Part 3)]]

#rest-api/ef-core
