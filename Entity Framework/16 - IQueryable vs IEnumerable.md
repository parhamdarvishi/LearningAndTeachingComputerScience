---
title: IQueryable vs IEnumerable
chapter: 16
section: Querying
tags:
  - entity-framework
  - ef-core
  - iqueryable
  - linq
  - performance
created: 2026-11-14
---

> [!abstract] Chapter 16 — Querying
> `IEnumerable` runs **in memory**; `IQueryable` builds an **expression tree** the provider translates into SQL. Knowing which one you hold decides whether your `Where` runs on the database or over a million rows in RAM.

# 16 — IQueryable vs IEnumerable

## The difference

> [!quote] From the source
> - **IEnumerable**: intended to be run against an **in-memory collection**.
> - **IQueryable**: intended to be run against a **"queryable" collection** (e.g. a database).

> [!quote] From the source
> When we have an **in-memory list**, the `Where` LINQ statement is defined on the **`IEnumerable`** interface. On the other hand, when we are using EF Core to connect to a database, the `Where` LINQ statement is defined in the **`IQueryable`** interface.

```text
   IEnumerable<T>                         IQueryable<T>
   ──────────────                         ────────────
   Where(predicate: Func<T,bool>)          Where(predicate: Expression<Func<T,bool>>)
            │                                          │
            ▼                                          ▼
      compiled delegate                     expression tree  ──►  SQL translator
            │                                          │
   runs in the CLR, row by row                  runs in the database engine
```

| | `IEnumerable<T>` | `IQueryable<T>` |
| --- | --- | --- |
| Lives in | `System.Collections.Generic` | `System.Linq` |
| Holds | a delegate | an **expression tree** + provider |
| Where the filter runs | in **memory** (all rows fetched) | in the **database** |
| Data moved | the whole table | the matching rows |
| `AsEnumerable()` | switches to memory evaluation | — |
| Tracking / SQL | none | full |

## Why `AsEnumerable()` is a cliff

```csharp
// ✅ SQL:  SELECT … FROM Students WHERE Grade > 2
var a = db.Students.Where(s => s.Grade > 2).ToList();

// ❌ fetches EVERY row, then filters in memory — and then again on every enumeration
IEnumerable<Student> all = db.Students;
var b = all.Where(s => s.Grade > 2).ToList();
```

> [!warning] The silent downgrade
> Any call that returns `IEnumerable` — `AsEnumerable()`, a helper method that takes `IEnumerable<T>`, `ToList()` in the middle of a pipeline — moves **everything after it** into memory. EF Core 3+ throws for untranslatable expressions, but it cannot warn you about code you wrote as `IEnumerable`.

## Optimising LINQ queries

> [!quote] From the source — how LINQ queries can be optimised
> - Using **deferred execution** to avoid unnecessary evaluations.
> - Avoiding **multiple enumerations** of collections.
> - Using **`ForEach`** instead of **`Select`** for side effects.
> - Using **`AsParallel()`** for parallel query execution in CPU-bound scenarios.

| Rule | Why |
| ----- | --- |
| Keep the pipeline `IQueryable` until the end | only the final query hits the database |
| Materialise **once** (`ToList()`) | a second enumeration of a `DbContext` query re-executes it |
| `Select` only the columns you need | smaller result set, no tracking |
| Use `Any()` / `Count()` instead of `ToList().Any` | the work stays in SQL |
| `AsNoTracking()` for read-only | no snapshot copies |
| `AsParallel()` only for **in-memory**, CPU-bound work | PLINQ has no meaning on `IQueryable`; the database parallelises itself |

> [!tip] `Select` is not `ForEach`
> `Select` is a **projection** — it must be pure. Doing I/O or mutating state inside `Select` runs it lazily at an unpredictable moment (and EF may not even execute it). Use `foreach` for side effects.

## Deferred vs immediate execution

```csharp
var q = db.Students.Where(s => s.Grade > 2);     // deferred — no SQL yet

var count  = q.Count();                          // immediate — SQL #1
var list   = q.ToList();                         // immediate — SQL #2
var exists = q.Any();                            // immediate — SQL #3
```

| Deferred (returns `IQueryable`) | Immediate (executes now) |
| ------------------------------- | ------------------------ |
| `Where`, `Select`, `OrderBy`, `Skip`, `Take`, `Include` | `ToList`, `ToArray`, `ToDictionary`, `Single`, `First`, `Count`, `Any`, `Sum`, `Max` |

---

**Prev:** [[15 - Querying and Loading]] · **Index:** [[00 - Index]] · **Next:** [[17 - Interview Questions]]

#ef/querying/iqueryable
