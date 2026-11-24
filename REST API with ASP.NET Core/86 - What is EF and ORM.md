---
title: What is EF and ORM
chapter: 86
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
  - orm
created: 2026-11-14
---

> [!abstract] Chapter 86 — Entity Framework
> Data access in .NET: **EF Core** as a library, **ORM** as the concept.

# 86 — EF and ORM

## What is EF?

> **EF** is a **library** that allows software developers to **access databases**.

It maps C# classes to tables and lets you query with LINQ instead of hand-written SQL:

```csharp
var cheap = await _db.Products
    .Where(p => p.Price < 100)
    .OrderBy(p => p.Name)
    .ToListAsync(ct);
```

## What is an ORM?

> **ORM**s work by **mapping between two worlds**:
> the **relational database** with its own API, and the **object-oriented software world** of classes and software code.

```text
   Object world                     Relational world
   ────────────                     ────────────────
   class Product { int Id;          TABLE Products (
       string Name; decimal Price;    Id INT PRIMARY KEY,
   }                                  Name NVARCHAR(200),
                                      Price DECIMAL(18,2)
                                    );
        └──────── ORM maps these ────────┘
```

## What an ORM does for you

| Job | Without ORM | With ORM |
| --- | ----------- | -------- |
| Query | `SELECT ... FROM ... JOIN ...` strings | LINQ expressions |
| Mapping | Manual `reader.GetInt32(0)` | Automatic materialization |
| Change tracking | You track dirty fields | Unit of work |
| Migrations | Hand-written DDL scripts | `Add-Migration` |
| Transactions | Manual `BEGIN/COMMIT` | `SaveChangesAsync()` |

## What an ORM does **not** do

> [!warning] An ORM is not a substitute for SQL knowledge
> - It cannot fix a bad schema
> - It hides **N+1 queries** unless you notice them
> - It will not choose the right index for you
> Learning what SQL the ORM generates is the difference between a fast API and a slow one.

> [!info] Which ORM?
> See [[87 - EF Core vs Dapper (Part 1)]] for the EF Core / Dapper comparison, and [[98 - Install EF Core]] for setup.

---

**Next:** [[87 - EF Core vs Dapper (Part 1)]]

#rest-api/ef-core
