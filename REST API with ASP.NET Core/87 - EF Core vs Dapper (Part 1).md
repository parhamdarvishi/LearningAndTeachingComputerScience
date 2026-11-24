---
title: EF Core vs Dapper (Part 1)
chapter: 87
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
  - dapper
created: 2026-11-14
---

> [!abstract] Chapter 87 — Entity Framework
> **EF Core** vs **Dapper**, compared on three axes. Part 1: **level of abstraction**.

# 87 — Which ORM is better for your .NET project? — Part 1

## The contenders

> **EF Core** vs **Dapper**

## Let's compare them on:

- **Level of abstraction**
- **Performance**
- **Features**

## 1. Level of abstraction

> **EF Core** is a **higher-level ORM** that abstracts away much of the underlying database structure, allowing you to work with your data using a more **object-oriented approach**.

> This can make it **easier to work with**, especially if you are new to databases or dealing with a **complex data model**.

```csharp
// EF Core — you express intent, EF decides the SQL
var orders = await _db.Orders
    .Include(o => o.Items)
    .Where(o => o.CustomerId == customerId)
    .ToListAsync(ct);
```

```csharp
// Dapper — you write the SQL, Dapper maps the result
const string sql = """
    SELECT o.Id, o.CreatedAt, i.ProductId, i.Quantity
    FROM Orders o
    JOIN OrderItems i ON i.OrderId = o.Id
    WHERE o.CustomerId = @customerId
    """;

var rows = await connection.QueryAsync<OrderRow>(sql, new { customerId });
```

> On the other hand, **Dapper** is a **more lightweight ORM** that provides a **minimal amount of abstraction** over your database.

## Comparison

| Aspect | EF Core | Dapper |
| ------ | ------- | ------ |
| Abstraction level | **High** | **Minimal** |
| Query language | LINQ | Raw SQL |
| You control the SQL | ❌ Generated | ✅ Written by you |
| Learning curve | Steeper for the model, easier for queries | Easy for queries, requires SQL skill |
| Boilerplate | Low | Medium (SQL strings) |
| Best for | Complex models, CRUD, writes | Simple, read-heavy, hot paths |

> [!info] Continue
> **Part 2** covers what the lower abstraction means in practice and the **performance** comparison. **Part 3** covers **features**.

---

**Prev:** [[86 - What is EF and ORM]] · **Next:** [[88 - EF Core vs Dapper (Part 2)]]

#rest-api/ef-core
