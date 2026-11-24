---
title: Value Objects in Clean Architecture
chapter: 37
section: Tactical Design
tags:
  - ddd
  - value-object
  - clean-architecture
  - layers
created: 2026-11-14
---

> [!abstract] Chapter 37 — Tactical Design
> Where a Value Object lives in a layered architecture: **Domain** defines it, **Application** uses it, **Infrastructure** persists it. Immutable, value-equal and self-validating by design.

# 37 — Value Objects in Clean Architecture

## The principles

> [!quote] Value Object in Clean Architecture
> A **Value Object** in Clean Architecture follows the principles of **immutability**, **equality based on values**, and **self-validation**. It is commonly used in **Domain-Driven Design (DDD)** to encapsulate **domain-specific logic**.

| Principle | Meaning | Enforced by |
| --------- | ------- | ----------- |
| **Immutability** | No setters; replacement only | `readonly record struct`, get-only properties |
| **Value equality** | Two equal values are the same | `record`, `IEquatable<T>` |
| **Self-validation** | It cannot exist in an invalid state | Constructor / factory method |

## Where it lives

> [!important] The layer rule
> In Clean Architecture, Value Objects live in the **Domain Layer** — the core.
>
> - **Domain Layer** → contains **Entities** and **Value Objects**.
> - **Application Layer** → uses them in use cases (commands / queries).
> - **Infrastructure Layer** → maps them to EF Core **Owned Types**.

```text
      ┌───────────────────────────────────────────────┐
      │  Presentation / API                           │  DTOs (anemic)
      ├───────────────────────────────────────────────┤
      │  Application                                  │  use cases: commands / queries
      │      uses ▼                                   │
      ├───────────────────────────────────────────────┤
      │  Domain  ◄──── Value Objects + Entities        │  ← the core, no dependencies
      ├───────────────────────────────────────────────┤
      │  Infrastructure                               │  EF Core Owned Types, ACLs, clients
      └───────────────────────────────────────────────┘
```

## The dependency direction

The whole point of the layering is the **arrow direction**:

| Rule | Why |
| ---- | --- |
| Domain depends on **nothing** | The model must be testable without a database or a web server |
| Application depends on Domain | It orchestrates use cases over the model |
| Infrastructure depends on Domain (not the reverse) | The Domain defines interfaces (`IPriceProvider`), Infrastructure implements them |
| API depends on Application | The API is a delivery mechanism |

> [!example] A Value Object that is not allowed to know about EF Core
> ```csharp
> // ✅ Domain — knows nothing about persistence
> public readonly record struct Money(decimal Amount, string Currency)
> {
>     public Money
>     {
>         if (Amount < 0) throw new DomainException("Amount cannot be negative.");
>         Currency = Currency?.ToUpperInvariant() ?? throw new DomainException("Currency required.");
>     }
> }
>
> // ✅ Infrastructure — this is the only place that knows how it is stored
> modelBuilder.Entity<Order>().OwnsOne(o => o.Total, m =>
> {
>     m.Property(x => x.Amount).HasColumnName("Total_Amount").HasPrecision(18, 2);
>     m.Property(x => x.Currency).HasColumnName("Total_Currency").HasMaxLength(3);
> });
> ```
> No `[Column]`, no `[Key]` and no `DbContext` inside `Money` — the mapping lives in the outer ring.

> [!warning] The leak to avoid
> The moment a Domain type references `Microsoft.EntityFrameworkCore` (an attribute, a base class, a `DbContext`), the inner ring depends on the outer one, and the architecture is no longer clean — whatever the folder names say.

## Practical rules

| Rule | Detail |
| ---- | ------ |
| **DTOs stay anemic** | A request/response contract is not a Value Object |
| **Do not reuse a VO as a DTO** | The wire contract and the domain concept evolve separately |
| **Validate in the constructor** | The Application layer then does not need to re-validate |
| **Map at the boundary** | API → Application → Domain, each in its own shape |
| **Use `record struct` for small values** | `Money`, `Quantity`, `Sku` — cheap and value-equal |

> [!tip] The test of good layering
> Delete the Infrastructure project and try to compile the Domain + Application projects. If they still build, the dependency direction is right.

> [!info] Related
> - Value Objects in general: [[35 - Value Objects]]
> - Storing them: [[36 - Storing Value Objects in DB]]

---

**Prev:** [[36 - Storing Value Objects in DB]] · **Index:** [[00 - Index]] · **Next:** [[38 - Aggregates]]
