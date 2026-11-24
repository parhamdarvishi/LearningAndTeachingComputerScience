---
title: Owned Types and Table Splitting
chapter: 10
section: Relationships
tags:
  - entity-framework
  - ef-core
  - owned-types
  - table-splitting
  - ddd
created: 2026-11-14
---

> [!abstract] Chapter 10 — Relationships
> Two ways to keep **more than one class per table**: an **Owned Type** has no identity of its own and is flattened into its owner's table, while **Table Splitting** maps two *entities* (with identity) onto the same row.

# 10 — Owned Types and Table Splitting

## What an owned type is

> [!quote] From the source
> An **Owned Type** in EF Core is a type that **does not have its own identity (primary key)** and **cannot exist without its owner entity**.
>
> - It is typically a **Value Object** (DDD pattern).
>   - a. If something is part of an entity and has **no independent lifecycle**.
>   - b. To enforce **stronger encapsulation**.
>   - c. Instead of creating a new table for every small object, you can **inline its columns into the parent table**.
> - EF will store it in the **same table as the owner** (`OwnsOne`) or in a **separate table linked by FK** (`OwnsMany`).

| | `OwnsOne` | `OwnsMany` |
| --- | --------- | ---------- |
| Cardinality | one instance | a collection |
| Storage | columns **in the owner's table** (`ShippingAddress_Street`) | a **separate table** with an FK to the owner |
| Identity | none | none (owner + ordinal/key) |
| Typical use | `Address`, `Money`, `Email` | a list of `OrderLine` value objects |

## Example

> [!example] From the source
> ```csharp
> [Owned]
> public class StreetAddress
> {
>     public string Street { get; set; } = "";
>     public string City   { get; set; } = "";
> }
>
> public class Order
> {
>     public int Id { get; set; }
>     public StreetAddress ShippingAddress { get; set; } = null!;
> }
> ```

```sql
-- the generated table: the value object's columns were flattened
CREATE TABLE Orders (
    Id                       int           NOT NULL PRIMARY KEY,
    ShippingAddress_Street   nvarchar(max) NULL,
    ShippingAddress_City     nvarchar(max) NULL
);
```

> [!tip] Prefer Fluent API to `[Owned]`
> `[Owned]` puts an EF attribute inside your domain class. The same thing, without the coupling:
>
> ```csharp
> modelBuilder.Entity<Order>().OwnsOne(o => o.ShippingAddress, owned =>
> {
>     owned.Property(a => a.Street).HasMaxLength(200).IsRequired();
>     owned.Property(a => a.City).HasMaxLength(100).IsRequired();
> });
> ```

> [!warning] Owned ≠ Value Object for free
> An owned type is still a **mutable class** unless you write it as a `record` or remove the setters. And querying it needs `EF.Property`: `db.Orders.Where(o => EF.Property<string>(o.ShippingAddress, "City") == "Paris")`. For a *pure* value object, model it as a `record` and let the owning type do the validation.

## What is table splitting?

> [!quote] From the source
> In EF Core, **table splitting** means:
> - Two (or more) **entity types** in your domain model map to the **same database table row**.
> - They share the **same primary key** (one-to-one relationship).
> - EF Core materializes them as **separate objects in C#**, but the data is stored in a **single table**.

```text
   ┌───────────────────────── Orders ──────────────────────────┐
   │ Id │ CustomerId │ Total │ Shipping_Street │ Shipping_City │
   └────┴────────────┴───────┴─────────────────┴───────────────┘
        ▲                                 ▲
        │                                 │
      Order  ◄──── shares the PK ────►  OrderDetails
      (Id, CustomerId, Total)            (Id, ShippingAddress)
```

```csharp
public class Order        { public int Id { get; set; } public decimal Total { get; set; } public OrderDetails Details { get; set; } = null!; }
public class OrderDetails { public int Id { get; set; } public string ShippingStreet { get; set; } = ""; }

modelBuilder.Entity<Order>().ToTable("Orders");
modelBuilder.Entity<OrderDetails>().ToTable("Orders");          // same table
modelBuilder.Entity<Order>()
    .HasOne(o => o.Details).WithOne().HasForeignKey<OrderDetails>(d => d.Id);
modelBuilder.Entity<Order>().Navigation(o => o.Details).IsRequired();
```

## Why use table splitting?

> [!quote] From the source
> - To **separate concerns** in your domain model (e.g. core vs. detail properties).
> - When you want to keep **one table in the DB** (for performance, legacy schema, or simplicity).
> - When some parts of an entity are **optional** and you want to load them **only when needed**.
> - When following **DDD**, sometimes you split an Aggregate Root into multiple classes while the DB stays **one table**.

| Question | Owned type | Table splitting |
| -------- | ---------- | --------------- |
| Does the second class have an identity? | ❌ no PK | ✅ shares the PK |
| Can it be loaded separately? | ❌ always with the owner | ✅ lazy / explicit loading |
| Is it a DDD Value Object? | ✅ | ❌ (it is an entity) |
| Columns | prefixed in the owner's table | in the same table, same row |

> [!info] Map one table into two entities
> The reverse view of the same feature: `ToTable("Orders")` on both types makes EF treat the row as two objects — useful for hiding a large `nvarchar(max)` detail column behind a second entity that you only include when needed.

---

**Prev:** [[09 - Relations]] · **Index:** [[00 - Index]] · **Next:** [[11 - Inheritance Mapping - TPH and TPT]]

#ef/relationships/owned-table-splitting
