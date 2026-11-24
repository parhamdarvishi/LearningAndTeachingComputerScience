---
title: LINQ API Enumerable and Queryable
chapter: 29
section: LINQ and Asynchrony
tags:
  - csharp
  - linq
  - ienumerable
  - iqueryable
created: 2026-11-14
---

> [!abstract] Chapter 29 — LINQ and Asynchrony
> The two static classes behind every LINQ query — **`Enumerable`** and **`Queryable`** — and the difference between **in-memory** and **remote** execution.

# 29 — LINQ API Enumerable and Queryable

## The namespaces and interfaces

> [!quote] Definition
> We can write LINQ queries for classes that implement **`IEnumerable<T>`** or **`IQueryable<T>`**. The **`System.Linq`** namespace includes the classes and interfaces required for LINQ queries.

LINQ queries use **extension methods** for classes that implement `IEnumerable` or `IQueryable`. **`Enumerable`** and **`Queryable`** are the two **static classes** that contain those extension methods.

```text
IEnumerable<T>  ──►  Enumerable   (static class, in-memory, LINQ to Objects)
IQueryable<T>   ──►  Queryable    (static class, remote / provider, LINQ to Entities, LINQ to SQL…)
```

## Summary

> [!summary] The ten lines worth memorising
> - Use the **`System.Linq`** namespace to use LINQ.
> - The LINQ API includes **two main static classes**: **`Enumerable`** and **`Queryable`**.
> - The static **`Enumerable`** class includes extension methods for classes that implement the **`IEnumerable<T>`** interface.
> - **`IEnumerable<T>`** collections are **in-memory** collections like `List`, `Dictionary`, `SortedList`, `Queue`, `HashSet`, `LinkedList`.
> - The static **`Queryable`** class includes extension methods for classes that implement the **`IQueryable<T>`** interface.
> - **Remote query providers** implement it — e.g. **LINQ to SQL**, **LINQ to Amazon**.

## Enumerable & LINQ

> [!quote] Definition
> The **`Enumerable`** class includes extension methods for the classes that implement the **`IEnumerable<T>`** interface. For example, all the built-in collection classes implement `IEnumerable<T>`, so we can write LINQ queries to retrieve data from the built-in collections.

```text
List<T>  Dictionary<,>  HashSet<T>  SortedList<,>  SortedDictionary<,>
SortedSet<T>  LinkedList<T>  Stack<T>  Queue<T>  any custom IEnumerable<T>
                 └────────────── all served by Enumerable ──────────────┘
```

## Queryable

> [!quote] Definition
> The **`Queryable`** class includes extension methods for classes that implement the **`IQueryable<T>`** interface. `IQueryable<T>` provides **querying capabilities against a specific data source** where the type of the data is **known**. For example, the **Entity Framework** API implements `IQueryable<T>` to support LINQ queries with underlying databases such as **MS SQL Server**.

```text
IQueryable<T> ── translated by provider ──►  LINQ to SQL
                                             LINQ to LDAP
                                             PLINQ (ParallelQuery)
```

## Enumerable vs Queryable

| | `Enumerable` | `Queryable` |
| --- | ------------ | ----------- |
| Input | `IEnumerable<T>` | `IQueryable<T>` |
| Where it runs | **in memory** (client) | **at the source** (server) |
| Lambda | compiled delegate (`Func<T,…>`) | **expression tree** (`Expression<Func<T,…>>`) |
| Translation | none | provider turns it into SQL / LDAP / … |
| Typical use | `List<T>`, arrays | EF Core `DbSet<T>`, OData |

> [!danger] The classic mistake — `AsEnumerable()` too early
> ```csharp
> // ❌ pulls the WHOLE table into memory, then filters on the client
> var result = db.Orders.AsEnumerable().Where(o => o.Total > 100).ToList();
>
> // ✅ filters in SQL, returns only the matching rows
> var result = db.Orders.Where(o => o.Total > 100).ToList();
> ```
> Any call that materialises (`ToList()`, `ToArray()`, `AsEnumerable()`, `AsAsyncEnumerable()`) **ends** server-side composition.

> [!tip] Materialisation methods
> `ToList()` · `ToArray()` · `ToDictionary()` · `First()` / `FirstOrDefault()` · `Single()` / `SingleOrDefault()` · `Count()` · `Any()` · `Sum()` / `Min()` / `Max()` / `Average()`.

---

**Prev:** [[28 - LINQ]] · **Next:** [[30 - Query Syntax and Method Syntax]]

#csharp/linq
