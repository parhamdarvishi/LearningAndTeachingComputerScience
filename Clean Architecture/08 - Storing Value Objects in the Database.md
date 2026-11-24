---
title: Storing Value Objects in the Database
chapter: 8
section: Domain Layer
tags:
  - clean-architecture
  - value-object
  - owned-types
  - persistence
  - ef-core
created: 2026-11-14
---

> [!abstract] Chapter 8 — Domain Layer
> The tempting design — an `Address` table with its own `Id` — **breaks** two rules of Value Objects. The right design keeps the Value Object **owned** by its entity, mapped as an EF Core **Owned Type**.

# 8 — Storing Value Objects in the Database

## The tempting (wrong) design

> [!danger] Two major flaws
> Such a design, although it looks **valid from the database point of view**, has **two major flaws**:
>
> **1. The `Id` problem.** The address table contains a **separate `Id`** — which means that, for this table to work correctly, we have to introduce an `Id` field. This in turn means that we give the `Address` class a specific **identity**, and that **violates the definition of a Value Object**.
>
> **2. The lifetime problem.** With this solution we can potentially **separate Value Objects from entities**: the `Address` row can now **live on its own**, because we are able to delete a `Person` row from the database **without deleting the corresponding address row**. This violates another rule, which says that the **lifetime of Value Objects must be completely tied to the lifetime of their owning entities**.

```text
   ❌ Separate table (wrong)                ✅ Owned columns (right)
   ─────────────────────────               ─────────────────────────────
   Person                Address            Person
   ──────────────        ─────────────      ──────────────────────────────────
   Id  | Name            Id | City | ...    Id | Name | City | Street | Postal
   1   | Ann              7 | Berlin         1 | Ann  | Berlin | Hauptstr. | 10115
```

## The right design — owned types

> [!important] The rule
> A Value Object is **owned** by its entity: no `Id`, no separate table, and its lifetime is exactly the lifetime of the owner.

> [!example] Mapping in the **Infrastructure** layer (not in the Domain)
> ```csharp
> // Domain — pure, no persistence attributes
> public sealed class Customer
> {
>     public Guid Id { get; private set; }
>     public Address Address { get; private set; } = default!;
> }
>
> // Infrastructure/Persistence/Configurations/CustomerConfiguration.cs
> public sealed class CustomerConfiguration : IEntityTypeConfiguration<Customer>
> {
>     public void Configure(EntityTypeBuilder<Customer> builder)
>     {
>         builder.HasKey(c => c.Id);
>
>         builder.OwnsOne(c => c.Address, a =>
>         {
>             a.Property(x => x.City).HasColumnName("City").HasMaxLength(100).IsRequired();
>             a.Property(x => x.Street).HasColumnName("Street").HasMaxLength(200).IsRequired();
>             a.Property(x => x.Number).HasColumnName("StreetNumber").IsRequired();
>             a.Property(x => x.PostalCode).HasColumnName("PostalCode").HasMaxLength(20).IsRequired();
>         });
>     }
> }
> ```

| Approach | Has `Id` | Separate table | Lifetime tied to entity | Correct? |
| -------- | :------: | :------------: | :---------------------: | :------: |
| Separate `Address` table | ❌ yes | ❌ yes | ❌ no | ❌ |
| **Owned type, same table** | ✅ no | ✅ no | ✅ yes | ✅ |
| Owned type, separate table (`ToTable`) | ✅ no | ⚠️ yes | ✅ yes | ✅ |

> [!tip] Where the mapping lives
> In Clean Architecture the mapping is an **Infrastructure** concern ([[14 - Infrastructure Layer]]): the Domain class stays free of `[Column]`, `[Key]` and `DbContext`. The EF Core details are in *[[10 - Owned Types and Table Splitting]]*.

> [!info] Related DDD material
> *[[36 - Storing Value Objects in DB]]*.

---

**Prev:** [[07 - Value Objects]] · **Index:** [[00 - Index]] · **Next:** [[09 - Aggregate]]

#clean-architecture/domain-layer
