---
title: LINQ
chapter: 28
section: LINQ and Asynchrony
tags:
  - csharp
  - linq
created: 2026-11-14
---

> [!abstract] Chapter 28 — LINQ and Asynchrony
> **Language-Integrated Query**: querying objects, SQL, XML and more with one syntax — plus the history of *why* it exists.

# 28 — LINQ

## What is LINQ?

> [!quote] Definition
> **Language-Integrated Query (LINQ)** is a powerful set of technologies based on the **integration of query capabilities directly into the C# language**. LINQ queries are a **first-class language construct** in C# .NET, just like classes, methods and events.
>
> It provides: **LINQ to Objects**, **LINQ to SQL**, **LINQ to XML**.
> LINQ is a **uniform query syntax** in C# and VB.NET to retrieve data from **different sources and formats**.

## LINQ providers

```text
Object collection      ──────► LINQ to Objects
ADO.NET DataSet        ──────► LINQ to DataSet
XML document           ──────► LINQ to XML
Entity Framework       ──────► LINQ to Entities
SQL database           ──────► LINQ to SQL
Other data sources     ──────► by implementing the provider interfaces
```

> [!info] One query, many sources
> The developer writes **one** syntax; each provider translates it into the native query language of the source (SQL, XPath, in-memory loops…).

## Results are objects

> [!quote] From the source
> LINQ queries **return results as objects**. It enables you to use an **object-oriented approach** on the result set and **not worry about transforming different formats of results into objects**.

## History — why LINQ exists (translated)

> [!note] Three steps in the evolution of querying
> **1. Before C# 3** — we could only extract the items we wanted from a data source using **loops** and conditions. It worked, but it was **not optimal and not readable**.
>
> **2. C# 2** — a feature called **delegate** was added that let us find the desired item **without needing the condition inside the loop**.
>
> **3. C# 3** — the feeling remained that there could be **better ways**, so C# 3 introduced the following features for `Program` classes (see the code below).

```csharp
class Program
{
    static void Main(string[] args)
    {
        Student[] studentArray =
        {
            new Student() { StudentID = 1, StudentName = "John",  age = 18 },
            new Student() { StudentID = 2, StudentName = "Steve", age = 21 },
            new Student() { StudentID = 3, StudentName = "Bill",  age = 25 },
            new Student() { StudentID = 4, StudentName = "Ram",   age = 20 },
            new Student() { StudentID = 5, StudentName = "Ron",   age = 31 },
            new Student() { StudentID = 6, StudentName = "Chris", age = 17 },
            new Student() { StudentID = 7, StudentName = "Rob",   age = 19 },
        };

        // Use LINQ to find teenager students
        Student[] teenAgerStudents = studentArray
            .Where(s => s.age > 12 && s.age < 20)
            .ToArray();

        // Use LINQ to find the first student whose name is Bill
        Student bill = studentArray
            .Where(s => s.StudentName == "Bill")
            .FirstOrDefault();

        // Use LINQ to find the student whose StudentID is 5
        Student student5 = studentArray
            .Where(s => s.StudentID == 5)
            .FirstOrDefault();
    }
}
```

The C# 3 features that made this possible:

| Feature | Role |
| ------- | ---- |
| **Extension method** | `.Where(...)` is *added* to every `IEnumerable<T>` — see [[24 - Extension Methods]]. |
| **Lambda expression** | `s => s.age > 12` — the condition as a value. |
| **Expression tree** | the lambda as a data structure a provider can translate to SQL. |
| **Anonymous type** | `select new { s.Name, s.Age }` — a shape defined on the fly. |
| **Query expression** | the `from … where … select` syntax. |

## Advantages of LINQ

| Advantage | What it means |
| --------- | ------------- |
| **Familiar language** | Developers do **not** have to learn a new query language for each data source or format. |
| **Less coding** | Reduces the amount of code compared with the traditional approach. |
| **Readable code** | Easier for other developers to understand and maintain. |
| **Standardised querying** | The **same LINQ syntax** works across multiple data sources. |
| **Compile-time safety** | Type checking of objects **at compile time**. |
| **IntelliSense support** | Full completion for generic collections. |
| **Shaping data** | You can retrieve data **in different shapes** (`select` / projection). |

> [!tip] LINQ is lazily evaluated
> A `Where(...)` call builds a query; the data is read only when you enumerate it (`foreach`, `ToList`, `Count`, `First`…). That is why calling `ToList()` twice costs twice.

Continue with the API: [[29 - LINQ API Enumerable and Queryable]] and [[30 - Query Syntax and Method Syntax]].

---

**Prev:** [[27 - Linked, Queue, Stack and Set Collections]] · **Next:** [[29 - LINQ API Enumerable and Queryable]]

#csharp/linq
