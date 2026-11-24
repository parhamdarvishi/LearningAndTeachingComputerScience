---
title: Domain Layer
chapter: 5
section: Domain Layer
tags:
  - clean-architecture
  - domain-layer
  - entities
  - value-object
  - repositories
created: 2026-11-14
---

> [!abstract] Chapter 5 — Domain Layer
> The **core** of the Clean Architecture: entities, value objects, aggregates, domain events, exceptions and repository **interfaces**. The Domain layer is **not allowed** to reference other projects of the solution.

# 5 — Domain Layer

## What lives here

> [!quote] Domain Layer
> The Domain layer sits at the **core** of the Clean Architecture. Here we define things like: **entities**, **value objects**, **aggregates**, **domain events**, **exceptions**, **repository interfaces**, etc.
> One thing to note is that the Domain layer is **not allowed** to reference other projects in your solution.

> [!important] The two business-rule families
> The original question — *"Application Rules, Enterprise Business Rules?"* — has a precise answer:
> - **Enterprise business rules** → **Domain** ([[05 - Domain Layer]]). They are true for the whole business, with or without this application.
> - **Application business rules** → **Application** ([[12 - Application Layer]]). They are true only for *this* use case: which steps run, in which order, and who is allowed to trigger them.

## Project structure

> [!example] The material's folder layout
> ```text
> Domain/
> ├── 📁 Entities        ← entities and aggregate roots
> ├── 📁 Exceptions      ← DomainException, business errors
> ├── 📁 Repositories    ← interfaces only (no implementations)
> ├── 📁 Shared          ← common primitives (base types, guards)
> └── 📁 ValueObjects    ← Money, Address, Email …
> ```

| Folder | Contains | Example |
| ------ | -------- | ------- |
| `Entities/` | Objects defined by **identity** | `Order`, `Customer` → [[06 - Entities]] |
| `Exceptions/` | Domain-level failures | `OrderAlreadyPaidException` |
| `Repositories/` | **Interfaces** the outer layers implement | `IOrderRepository` |
| `Shared/` | Base classes and reusable primitives | `Entity<TId>`, `AggregateRoot<TId>` |
| `ValueObjects/` | Objects defined by their **values** | `Money`, `Address` → [[07 - Value Objects]] |

> [!warning] The one thing that is forbidden
> No `Microsoft.EntityFrameworkCore`, no ASP.NET types, no `HttpContext`, no `ILogger` from a web framework, and **no reference to any other project**. The Domain project compiles on its own.

> [!info] Repository interfaces live in the Domain
> The **interface** belongs to the core (it is expressed in the language of the domain: `IOrderRepository`); the **implementation** belongs to the Infrastructure (it speaks EF Core or Dapper). This is the *Dependency Inversion Principle* applied to persistence → [[14 - Infrastructure Layer]].

> [!tip] Related DDD material
> The same concepts, with the modelling detail: *[[34 - Entities]]*, *[[35 - Value Objects]]*, *[[38 - Aggregates]]* and *[[41 - Golden Rules]]*.

---

**Prev:** [[04 - The Dependency Rule]] · **Index:** [[00 - Index]] · **Next:** [[06 - Entities]]

#clean-architecture/domain-layer
