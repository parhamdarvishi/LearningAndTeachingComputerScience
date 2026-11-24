---
title: EF Core vs Dapper (Part 3)
chapter: 89
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
  - dapper
created: 2026-11-14
---

> [!abstract] Chapter 89 — Entity Framework
> Part 3: the **features** comparison — and the pragmatic conclusion.

# 89 — Which ORM is better for your .NET project? — Part 3

## 3. Features

> **EF Core** includes support for a wide range of features:

- **LINQ queries**
- **Migrations**
- **Multiple database providers**
- **Change tracking (unit of work)**

> On the other hand, **Dapper** is a more **focused tool** primarily designed for working with data. It includes support for **mapping objects to SQL queries and executing them**, and support for **custom SQL queries and stored procedures**.

## Feature matrix

| Feature | EF Core | Dapper |
| ------- | :-----: | :----: |
| LINQ queries | ✅ | ❌ |
| Migrations | ✅ | ❌ |
| Multiple providers (SQL Server, PostgreSQL, SQLite, …) | ✅ | ✅ (via ADO providers) |
| Change tracking / unit of work | ✅ | ❌ |
| Relationship mapping (`Include`) | ✅ | ❌ (manual) |
| Raw SQL / stored procedures | ✅ | ✅ |
| Bulk operations | ✅ (or EF extensions) | ✅ |
| Minimal footprint | ❌ | ✅ |
| Learning curve | Model-first | SQL-first |

## The conclusion

> Overall, you can see they're **fundamentally different libraries**.
> So is it even worth comparing them?
> I think **yes**, to at least understand the fundamental differences.

> But here's what I do in my applications:
> I choose to work with **both EF Core and Dapper**.

> For example, I use **EF Core on the write side** with my **rich domain model**, and **Dapper on the read side** for **simplified mapping and better query performance**.

```text
        ┌──────────────────────────────────────┐
Write ─►│ EF Core  (rich domain model, UoW)    │─► Database
        └──────────────────────────────────────┘
        ┌──────────────────────────────────────┐
Read  ─►│ Dapper   (fast projections, raw SQL) │─► Database
        └──────────────────────────────────────┘
```

> *P.S. Each week, I send one piece of practical advice about .NET and software architecture. It's a 5-minute read (or less) and comes every Saturday morning.*

> [!tip] The hybrid (CQRS-lite) approach
> This is exactly the split described in [[53 - CQRS Pattern]]: a **rich write model** with invariants, and a **lean read model** optimized for queries. One database, two access strategies.

> [!info] Full series
> [[87 - EF Core vs Dapper (Part 1)]] · [[88 - EF Core vs Dapper (Part 2)]]

---

**Prev:** [[88 - EF Core vs Dapper (Part 2)]] · **Next:** [[98 - Install EF Core]]

#rest-api/ef-core
