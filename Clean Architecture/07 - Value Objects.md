---
title: Value Objects
chapter: 7
section: Domain Layer
tags:
  - clean-architecture
  - value-object
  - immutability
  - ddd
created: 2026-11-14
---

> [!abstract] Chapter 7 — Domain Layer
> A **Value Object** describes a *characteristic of a thing* instead of a *thing*: **identity-less**, **immutable**, **value-equal** and **self-validating**. In Clean Architecture it lives in the **Domain layer** — it is used by the Application and persisted by the Infrastructure.

# 7 — Value Objects

## Reference

> [!info] Read along
> [Value Objects in .NET — DDD fundamentals](https://www.milanjovanovic.tech/blog/value-objects-in-dotnet-ddd-fundamentals)

## Definition

> [!quote] Value Object in Clean Architecture
> A **Value Object** in Clean Architecture follows the principles of **immutability**, **equality based on values**, and **self-validation**. It is commonly used in **Domain-Driven Design (DDD)** to encapsulate **domain-specific logic**.

| Principle | Meaning | Enforced by |
| --------- | ------- | ----------- |
| **Identity-less** | Two VOs with the same data are considered *equal* | `record`, `IEquatable<T>` |
| **Immutable** | Once created it cannot change — you replace it with a new instance | `readonly record struct`, get-only properties |
| **Self-validation** | It enforces its own invariants — an `Email` VO always holds a valid e-mail | constructor / factory method |

## Many objects have no conceptual identity

> [!info] Why they exist
> Many objects have **no conceptual identity**. You can think of them as a **complex attribute** of an entity: they are defined by their **attributes** rather than by an **identifier**.

In other words, **Value Objects are objects that are known only by their attributes and values.**

## The `Address` example

> [!example] A student and an address
> Take the **student** from the Entities chapter ([[06 - Entities]]). A student can have an **address** made of *city name*, *street*, *street number*, *postal code*, and so on.
> In the application's domain the **address is a Value Object** — instead of a primitive data type such as `string`, `bool`, etc.
> **Changing one of the attributes produces a different address**: an address is much more like a **complex attribute** of the student than a thing that can be pointed at.

```csharp
public readonly record struct Address(string City, string Street, int Number, string PostalCode)
{
    public Address
    {
        if (string.IsNullOrWhiteSpace(City))       throw new DomainException("City is required.");
        if (string.IsNullOrWhiteSpace(Street))     throw new DomainException("Street is required.");
        if (Number <= 0)                           throw new DomainException("Street number must be positive.");
        if (string.IsNullOrWhiteSpace(PostalCode)) throw new DomainException("Postal code is required.");
    }
}

var a = new Address("Berlin", "Hauptstr.", 12, "10115");
var b = new Address("Berlin", "Hauptstr.", 12, "10115");
// a == b  → true   (value equality, no Id, no reference comparison)
```

## Value Objects in Clean Architecture

> [!important] The layer rule
> In Clean Architecture, Value Objects live in the **Domain Layer** (the core).
> - **Domain Layer** → contains **Entities** and **Value Objects**.
> - **Application Layer** → uses them in use cases (commands / queries).
> - **Infrastructure Layer** → maps them to EF Core **Owned Types**.

> [!warning] How not to persist them
> Giving the `Address` its own table with an `Id` turns a Value Object into an Entity and breaks the rule that says *Value Objects must be completely owned by their entities*. → [[08 - Storing Value Objects in the Database]]

> [!tip] Related DDD material
> *[[35 - Value Objects]]*, *[[36 - Storing Value Objects in DB]]* and *[[37 - Value Objects in Clean Architecture]]*.

---

**Prev:** [[06 - Entities]] · **Index:** [[00 - Index]] · **Next:** [[08 - Storing Value Objects in the Database]]

#clean-architecture/domain-layer
