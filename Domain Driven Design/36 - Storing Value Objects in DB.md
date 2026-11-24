---
title: Storing Value Objects in DB
chapter: 36
section: Tactical Design
tags:
  - ddd
  - value-object
  - persistence
  - ef-core
created: 2026-11-14
---

> [!abstract] Chapter 36 — Tactical Design
> Why giving a Value Object its **own table with an Id** breaks DDD — two specific violations — and what to do instead.

# 36 — Storing Value Objects in DB

## The tempting design

Put `Address` in its **own table** with a primary key, and reference it from `Person` with `AddressId`. From a **database** point of view this is perfectly normalised. From a **DDD** point of view it has **two major flaws**.

## Flaw 1 — the Value Object gets an identity

> [!warning] The first problem
> First of all, the address table contains an **Id**, meaning that to work correctly with such a table we **must introduce an `Id` field into the `Address` class**. And that definition **provides a specific identity for the Address** — which **violates the Value Object definition**.

```text
   ❌ What the table forces on the model
   ┌──────────────────────────┐
   │ Address                  │
   │  Id        : Guid   ◄────┼── identity — not allowed for a VO
   │  City      : string      │
   │  Street    : string      │
   └──────────────────────────┘
```

Once `Address` has an `Id`, it is an **Entity** ([[34 - Entities]]) in disguise: two identical addresses become "different", equality stops working, and the model starts to lie about the domain.

## Flaw 2 — the Value Object gets a life cycle

> [!warning] The second problem
> The other flaw is that with this solution we can **potentially separate Value Objects from Entities**. An `Address` can now **live on its own**, because we can **delete a row in the `Address` object** without deleting the corresponding `Person` row.
>
> This **violates another rule**: the rule that says **the lifetime of Value Objects must be completely dependent on the lifetime of their owning Entities**.

```text
   ❌ Orphan possible
   PERSON              ADDRESS
   ─────────           ─────────
   (deleted)  ──────►  Id = 42, "Main St"   ← still there, owned by nobody
```

> [!danger] The rule to remember
> **A Value Object's lifetime is bound to its owner's lifetime.** If the parent is deleted, the value disappears with it. If it can outlive the parent, it is not a Value Object.

## The correct approaches

| Approach | How | When |
| -------- | --- | ---- |
| **Flatten into the owner's table** (owned type) | `City`, `Street`, `PostalCode` columns on `Person` | Single value object per entity — simplest |
| **Owned type with a separate table** | EF Core `OwnsOne(...).ToTable("PersonAddress")`, **no Id column**, cascade delete | Several nullable / optional VOs, or many columns |
| **Serialize into a single column** | JSON column | Complex shape, not queried individually |

> [!example] EF Core — owned type, no identity
> ```csharp
> public sealed class Person
> {
>     public Guid Id { get; private set; }
>     public Address? Address { get; private set; }
> }
>
> // Configuration
> modelBuilder.Entity<Person>().OwnsOne(p => p.Address, a =>
> {
>     a.Property(x => x.City).HasColumnName("Address_City");
>     a.Property(x => x.Street).HasColumnName("Address_Street");
>     a.Property(x => x.StreetNumber).HasColumnName("Address_StreetNumber");
>     a.Property(x => x.PostalCode).HasColumnName("Address_PostalCode");
> });
> ```
> The `Person` owns the address: no separate key, no orphan rows, and the VO keeps its value semantics inside the model.

> [!tip] Check the cascade
> With a separate table for an owned type, configure **cascade delete** — otherwise deleting the `Person` leaves the address behind, which is exactly flaw #2 again.

## Checklist

| Question | Correct answer |
| -------- | -------------- |
| Does the VO have an `Id`? | **No** |
| Can a VO row exist without its owner? | **No** |
| Does deleting the owner delete the VO? | **Yes** |
| Can you query VOs independently? | Only through the owner |
| Do two identical VOs compare equal? | **Yes** |

> [!info] Related
> - What a Value Object is: [[35 - Value Objects]]
> - Where VOs live in a layered architecture: [[37 - Value Objects in Clean Architecture]]

---

**Prev:** [[35 - Value Objects]] · **Index:** [[00 - Index]] · **Next:** [[37 - Value Objects in Clean Architecture]]
