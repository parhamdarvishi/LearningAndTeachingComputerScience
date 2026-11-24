---
title: Query Syntax and Method Syntax
chapter: 30
section: LINQ and Asynchrony
tags:
  - csharp
  - linq
  - lambda
created: 2026-11-14
---

> [!abstract] Chapter 30 — LINQ and Asynchrony
> The two ways to write a LINQ query — and the fact that **the compiler turns one into the other**.

# 30 — Query Syntax and Method Syntax

## The two ways

> [!quote] From the source
> There are **two basic ways** to write a LINQ query to an `IEnumerable` collection or `IQueryable` data source:
> 1. **Query Syntax** (or *Query Expression Syntax*)
> 2. **Method Syntax** (also *Method Extension Syntax* or *Fluent*)

## Query Syntax

> [!quote] Definition
> Query syntax is **similar to SQL** (Structured Query Language) and is defined **within the C# or VB code**.

```csharp
var teenagers =
    from s in students
    where s.Age is > 12 and < 20
    orderby s.Age
    select new { s.StudentId, s.StudentName, s.Age };
```

| Clause | SQL equivalent |
| ------ | -------------- |
| `from` | `FROM` |
| `where` | `WHERE` |
| `orderby [ascending / descending]` | `ORDER BY` |
| `group … by … into` | `GROUP BY` |
| `join … on … equals …` | `JOIN` / `ON` |
| `select` / `select new { … }` | `SELECT` (projection) |
| `let` | a temporary variable in the query |

## LINQ method syntax

> [!quote] Definition
> **Method syntax** (also known as **fluent syntax**) uses **extension methods** included in the **`Enumerable`** or **`Queryable`** static class — similar to how you would call the extension method of any class.

> [!important] The compiler converts query syntax into method syntax at compile time.
> ```csharp
> // query syntax
> var result = from s in stringList where s.Contains("Tutorials") select s;
>
> // method syntax — what the compiler actually emits
> var result = stringList.Where(s => s.Contains("Tutorials"));
> ```

## The structure of a method-syntax query

```csharp
var result = stringList.Where(s => s.Contains("Tutorials"));
//           ──────────  ───── ─────────────────────────
//           collection  extension method   lambda expression
```

```text
  source collection  →  extension method  →  lambda expression  →  result (lazy)
     stringList            .Where                s => s.Contains(…)
```

## Lambda Expression

> [!quote] Definition
> **C# 3.0 (.NET 3.5)** introduced the **lambda expression** along with LINQ. The lambda expression is a **shorter way of representing an anonymous method**, using some special syntax.

```csharp
Func<int, int> square = x => x * x;              // expression lambda
Func<int, int, int> add = (a, b) => a + b;       // two parameters
Action<string> print = s => Console.WriteLine(s);// no return value
Func<int, string> describe = n =>                // statement lambda
{
    return n > 0 ? "positive" : "not positive";
};
```

| Syntax | Meaning |
| ------ | ------- |
| `x => x * 2` | input `x`, output the expression |
| `(a, b) => a + b` | two inputs |
| `() => 42` | no inputs |
| `(int x) => x` | explicit parameter type |
| `s => { … }` | statement body, needs `return` |

> [!tip] Query syntax or method syntax?
> - **Query syntax** wins for **joins, `let` and multiple `from`** — it is far more readable there.
> - **Method syntax** wins for **everything else** — most operators (`First`, `Any`, `GroupBy`, `SelectMany`…) only exist there.
> - They are **equivalent**; mix them freely in the same method.

> [!info] Related
> [[28 - LINQ]] · [[37 - Delegates, Func and Action]]

---

**Prev:** [[29 - LINQ API Enumerable and Queryable]] · **Next:** [[31 - async await and foreach Internals]]

#csharp/linq
