---
title: Mapping a Class to a Table
chapter: 4
section: Database Design
tags:
  - ado-net
  - sql
  - database-design
  - mapping
created: 2026-11-14
---

> [!abstract] Chapter 04 — Database Design
> How a relational **table**, **row** and **column** map onto a C# **class**, **object** and **property** — and why the identity column is the `Id`.

# 04 — Mapping a Class to a Table

> [!quote] From the source
> A **database application** mirrors the relational model in code:

| Relational database | C# / .NET | Note |
| ------------------- | --------- | ---- |
| **Table** | `class` | one type per table |
| **Column** | `property` / `field` | one member per column, matching name and type |
| **Row** (record) | `List<class>` — one **object** per row | the result of a query is a collection of objects |
| **Unique key** / **primary key** | **`Id`** (or `TableNameId`) | identifies an object *and* its row |

```text
          TABLE   Products                     class Product
       ┌───────────────┬─────────┐          ┌──────────────────────┐
  COL  │ Id       (PK) │ int     │  ─────►  │ public int    Id     │  ← unique / primary key
       │ Name          │ nvarchar│  ─────►  │ public string Name   │
       │ Price         │ decimal │  ─────►  │ public decimal Price │
       └───────────────┴─────────┘          └──────────────────────┘
              ROW   (1, "Pen", 1.20)  ─────►   new Product { Id = 1, Name = "Pen", Price = 1.20m }

          LIST OF ROWS  (many rows)   ─────►   List<Product> products
```

```csharp
public class Product
{
    public int Id { get; set; }          // primary key  ← the unique key of the row
    public string Name { get; set; }     // column       ← plain property
    public decimal Price { get; set; }   // column       ← plain property
}
```

> [!info] Why the mapping matters
> ADO.NET reads data **positionally** (`reader.GetInt32(0)`), so any column re-ordering or type mismatch breaks silently. A **1:1 table ↔ class** map — and an explicit `Id` — is what lets a mapper (Dapper, EF Core, or your own `DataReader` loop) go row → object safely.

> [!tip] Conventions worth keeping
> - Name the key **`Id`** inside the class and **`ProductId`** in the table; either is fine, but pick one.
> - Keep the C# **type identical** to the column type — see [[05 - SQL Server and CSharp Data Types]].
> - A **many-to-many** table in the database becomes **two collections** (`Product.Categories`, `Category.Products`) in code, not a class of its own.

Next, the exact type pairs: [[05 - SQL Server and CSharp Data Types]].

---

**Prev:** [[03 - Database Normalization]] · **Next:** [[05 - SQL Server and CSharp Data Types]]

#ado-net/database-design/mapping
