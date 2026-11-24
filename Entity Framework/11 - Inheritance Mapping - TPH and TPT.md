---
title: Inheritance Mapping - TPH and TPT
chapter: 11
section: Relationships
tags:
  - entity-framework
  - ef-core
  - inheritance
  - tph
  - tpt
created: 2026-11-14
---

> [!abstract] Chapter 11 — Relationships
> How a C# **inheritance hierarchy** becomes tables: **TPH** puts the whole hierarchy in **one table** with a discriminator column, **TPT** gives **every class its own table** joined together, and **TPC** gives every *concrete* class its own table.

# 11 — Inheritance Mapping — TPH & TPT

## Table Per Hierarchy (TPH)

> [!quote] From the source
> **TPH** is an **inheritance mapping strategy** in EF Core where:
> - A **single table** in the database stores data for an **entire inheritance hierarchy** of entities.
> - EF adds a **discriminator column** to distinguish which subtype each row belongs to.
> - All properties from the base and derived classes are **flattened into one table**.

> [!quote] From the source — the same idea in one sentence
> Table per Hierarchy (TPH) is a strategy where **all the classes in the hierarchy are mapped to a single table**. The table contains columns for **all the properties of all the classes**, as well as a **discriminator column** that determines the type of each row.

```text
   C#                           TPH — one table
   ──                           ───────────────
   Payment (abstract)           ┌─────────── Payments ─────────────────────────┐
   ├── CardPayment              │ Id │ Discriminator │ Amount │ CardNumber │ Iban │
   └── BankTransfer             ├────┼───────────────┼────────┼────────────┼──────┤
                                │  1 │ CardPayment   │ 120.00 │ **** 4242  │ NULL │
                                │  2 │ BankTransfer  │ 900.00 │ NULL       │ DE…  │
                                └────┴───────────────┴────────┴────────────┴──────┘
```

```csharp
public abstract class Payment { public int Id { get; set; } public decimal Amount { get; set; } }
public class CardPayment  : Payment { public string CardNumber { get; set; } = ""; }
public class BankTransfer : Payment { public string Iban { get; set; } = ""; }

modelBuilder.Entity<Payment>().HasDiscriminator<string>("Discriminator")
    .HasValue<CardPayment>("CardPayment")
    .HasValue<BankTransfer>("BankTransfer");
```

| Pros | Cons |
| ---- | ---- |
| ✅ one table — the fastest queries, no JOINs | ❌ derived columns must be **nullable** |
| ✅ simplest migrations | ❌ no `NOT NULL` on subtype columns |
| ✅ default strategy in EF Core | ❌ a wide, sparse table as the hierarchy grows |

## Table Per Type (TPT)

> [!quote] From the source
> **TPT** is an inheritance mapping strategy where:
> - **Each class** in the inheritance hierarchy gets **its own table**.
> - The table for a **derived class** only stores **its specific properties**.
> - **Common properties** are stored in the **base table**.
> - EF uses **JOINs** when querying derived entities.

```text
   TPT — a table per type
   ─────────────────────
   Payments     Id │ Amount
                ───┼────────
   CardPayments Id │ CardNumber     ← PK = FK to Payments
   BankTransfers Id │ Iban          ← PK = FK to Payments

   SELECT p.*, c.*
   FROM Payments p
   JOIN CardPayments c ON c.Id = p.Id   ← every query joins
```

```csharp
modelBuilder.Entity<Payment>().UseTptMappingStrategy();

modelBuilder.Entity<Payment>().ToTable("Payments");
modelBuilder.Entity<CardPayment>().ToTable("CardPayments");
modelBuilder.Entity<BankTransfer>().ToTable("BankTransfers");
```

| Pros | Cons |
| ---- | ---- |
| ✅ normalised schema, `NOT NULL` per table | ❌ every query needs JOINs |
| ✅ clean for reporting / DBA review | ❌ slower reads, more complex plans |
| ✅ the base table stays small | ❌ more complex migrations |

## TPH vs TPT vs TPC

> [!quote] From the source — the three strategies
> - **TPH** (Table Per Hierarchy): all types in the hierarchy are stored in a **single table with a discriminator column**.
> - **TPT** (Table Per Type): **each type** in the hierarchy has its **own table**.
> - **TPC** (Table Per Concrete Class): each **concrete** type has its **own table** without any shared base class table.

```text
   TPH                          TPT                          TPC
   ┌──────────────────┐         ┌──────────┐                 ┌──────────────┐ ┌────────────────┐
   │   Payments       │         │ Payments │                 │ CardPayments │ │ BankTransfers  │
   │ Id │ Type │ …    │         └────┬─────┘                 │ Id │ Amount  │ │ Id │ Amount    │
   └──────────────────┘              │                       │    │ Card…   │ │    │ Iban      │
                              ┌──────┴──────┐                └──────────────┘ └────────────────┘
                        CardPayments  BankTransfers          (Amount duplicated, no base table)
```

| | TPH | TPT | TPC |
| --- | --- | --- | --- |
| Tables | 1 | 1 + number of types | 1 per **concrete** type |
| Query cost | cheapest | JOINs | `UNION ALL` |
| Nullable subtype columns | unavoidable | no | no |
| `NOT NULL` on subtype columns | ❌ | ✅ | ✅ |
| Default in EF Core | ✅ | opt-in (`UseTptMappingStrategy`) | opt-in (`UseTpcMappingStrategy`) |

> [!tip] The pragmatic default
> Start with **TPH**. Move to **TPT** when the subtype columns are numerous, heavily `NOT NULL`, or read separately by other systems. **TPC** pays off when the hierarchy is huge and almost never queried polymorphically.

> [!warning] You cannot mix strategies in one hierarchy
> A hierarchy uses exactly one strategy. Choosing `UseTptMappingStrategy()` for `Payment` means `CardPayment` and `BankTransfer` are TPT too — you cannot make one of them TPH.

---

**Prev:** [[10 - Owned Types and Table Splitting]] · **Index:** [[00 - Index]] · **Next:** [[12 - Keys, Views and Hierarchies]]

#ef/relationships/inheritance
