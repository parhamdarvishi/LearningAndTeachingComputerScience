---
title: Interview Questions
chapter: 17
section: Appendix
tags:
  - entity-framework
  - ef-core
  - interview
  - questions
created: 2026-11-14
---

> [!abstract] Chapter 17 — Appendix
> The interview-style Q&A collected at the end of the source material, each answered and linked back to the chapter that covers it in depth.

# 17 — Interview Questions

## How can you optimise LINQ queries for better performance?

> [!question] Question
> How can you optimize LINQ queries for better performance?

> [!success] Answer
> - Using **deferred execution** to avoid unnecessary evaluations.
> - Avoiding **multiple enumerations** of collections.
> - Using **`ForEach`** instead of **`Select`** for side effects.
> - Using **`AsParallel()`** for parallel query execution in **CPU-bound** scenarios.

See [[16 - IQueryable vs IEnumerable]] for the `IEnumerable` / `IQueryable` mechanics this relies on.

## `DbContext` vs `ObjectContext`

> [!question] What are the differences between `DbContext` and `ObjectContext` in Entity Framework?

> [!success] Answer
> `DbContext` is a **simpler and more modern API** introduced in **Entity Framework 4.1**, designed to make working with EF more intuitive. `ObjectContext` is part of the **older** EF API: more complex, but it offers **greater control and customization**. `DbContext` is a **wrapper around `ObjectContext`**, and most new development should use `DbContext`.

| | `ObjectContext` | `DbContext` |
| --- | --- | --- |
| Since | EF 1 | EF 4.1 |
| Level | low-level | convenient wrapper |
| Sets | `ObjectSet<T>` | `DbSet<T>` |
| API style | EDMX / entity client | POCO + LINQ |
| Recommended | legacy | ✅ today |

## Lazy loading and its pitfalls

> [!question] How does Entity Framework handle lazy loading, and what are the potential pitfalls?

> [!success] Answer
> Lazy loading **delays the loading of related entities until they are accessed in code**. This can lead to performance issues if it is not managed properly — such as the **"N+1 query problem"**, where multiple queries are sent to the database, **one for each related entity**.

Covered in [[15 - Querying and Loading]].

## The purpose of `DbSet`

> [!question] What is the purpose of the `DbSet` class in Entity Framework?

> [!success] Answer
> `DbSet` represents a **collection of entities** that you can **query** from the database or **save changes** to. It acts as a **gateway for CRUD operations** in Entity Framework, abstracting the underlying SQL and database structure.

Covered in [[03 - Create First App With EF]].

## Concurrency

> [!question] How does Entity Framework handle concurrency, and what are some common strategies for resolving concurrency conflicts?

> [!success] Answer
> Entity Framework handles concurrency using **optimistic concurrency control**: the database is checked for conflicts **before changes are saved**. A common strategy for resolving conflicts is a **`RowVersion`** column, which is checked to ensure the entity **has not been modified by another user since it was retrieved**.

Covered in [[08 - Interceptors]] (`IsRowVersion`) and [[05 - Saving Data]].

## Inheritance strategies

> [!question] How does Entity Framework implement inheritance strategies, and what is the difference between TPH, TPT and TPC?

> [!success] Answer
> Entity Framework supports three inheritance strategies:
> - **`TPH`** (Table Per Hierarchy): all types in the hierarchy are stored in a **single table** with a **discriminator column**.
> - **`TPT`** (Table Per Type): **each type** in the hierarchy has its **own table**.
> - **`TPC`** (Table Per Concrete Class): each **concrete** type in the hierarchy has its **own table**, without any shared base-class table.

Covered in [[11 - Inheritance Mapping - TPH and TPT]].

## Query caching

> [!question] How does Entity Framework handle query caching, and how can you control caching behavior?

> [!success] Answer
> Entity Framework caches **query plans** but **not query results** by default. Query plan caching helps avoid recompiling queries on subsequent executions. You can control caching behavior by using **compiled queries** or adjusting the behavior at the **application level**.

| Cache | What is stored | Controlled by |
| ----- | -------------- | ------------- |
| **Query plan** | the compiled SQL for a given expression-tree shape | `IQueryable` shape, `EF.CompileQuery` |
| **Identity map** | one instance per key, per context | context lifetime — see [[04 - DbContext Lifetime]] |
| **Result cache** | *nothing* by default | add `IMemoryCache` yourself |

> [!warning] Parameterise — or lose the plan cache
> `Where(s => s.Id == 1)` and `Where(s => s.Id == 2)` share a plan only when the value is a **parameter**. String-concatenated SQL or `EF.Constant` collapses the cache and recompiles constantly.

---

**Prev:** [[16 - IQueryable vs IEnumerable]] · **Index:** [[00 - Index]] · **Next:** [[Style Snippet]]

#ef/appendix/interview
