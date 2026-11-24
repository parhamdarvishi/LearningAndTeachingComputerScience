---
title: Aggregates
chapter: 38
section: Aggregates
tags:
  - ddd
  - aggregate
  - aggregate-root
  - consistency
created: 2026-11-14
---

> [!abstract] Chapter 38 — Aggregates
> An **Aggregate** is a cluster of Entities and Value Objects treated as a **single consistency boundary**, reached only through its **Aggregate Root**.

# 38 — Aggregates

## Definition

> [!quote] Aggregate
> An **Aggregate** is a **cluster of domain objects** (entities + value objects) that you treat as a **single consistency boundary**.
>
> - Exactly **one Aggregate Root (AR)** per aggregate.
> - **External code** can only hold references to the **root** (not directly to inner entities).
> - **Invariants** (business rules that must always hold) are enforced **inside** the aggregate.
>
> Think of an aggregate as: **"one unit of change + one transaction boundary."**

## The aggregate root

> [!info] The root
> An **Aggregate** can be considered a kind of **Entity**, and it **must be an Entity**. The **Aggregate Root** is the **only thing accessible from the outside**.

```text
                 outside world
                       │
                       │  only the root
                       ▼
      ┌──────────────────────────────────────┐
      │  Order  (Aggregate Root, Entity)     │
      │   ├── OrderLine      (Entity)        │
      │   ├── OrderLine      (Entity)        │
      │   └── ShippingAddress (Value Object) │
      └──────────────────────────────────────┘
             the consistency boundary
```

## Aggregate == transaction boundary

> [!important] The real meaning
> **Aggregate == Transaction Boundary.**
>
> In fact, the correct situation is when **one transaction covers exactly one aggregate**.
>
> The source states it directly: the right state is when one transaction is one aggregate.

| Rule | Consequence |
| ---- | ----------- |
| One transaction = one aggregate | No distributed transactions inside the model |
| Cross-aggregate consistency | Achieved with **domain events** / eventual consistency ([[42 - Domain Events]]) |
| Two aggregates in one transaction | A smell — the boundary is probably wrong |

> [!warning] The most common modelling error
> One transaction that writes `Order`, `Customer` and `Inventory` "because it is easier". That means either the boundaries are drawn wrongly or the transaction now couples three teams' release schedules.

## Aggregate vs Entity

> [!question] What is the difference between an Aggregate and an Entity?
> - **Entity** — just an entity that has an identity (e.g. `Customer`, `Product`).
>
>   *An object defined primarily by its identity is called an entity.* — [[34 - Entities]]
>
> - **Aggregate** — a **group of entities and value objects** that together form **one consistent unit**, which one of those entities leads as the **root**. This requires that the whole group obey a set of **rules** (the invariants).

| | Entity | Aggregate |
| --- | ------ | --------- |
| Scope | One object | A cluster of objects |
| Identity | Its own | Its **root's** identity |
| Access | Directly | **Only through the root** |
| Boundary | — | Consistency + transaction |

> [!example] The classic pair
> ```csharp
> public sealed class Order                       // ← Aggregate Root
> {
>     private readonly List<OrderLine> _lines = new();
>
>     public IReadOnlyList<OrderLine> Lines => _lines;   // no direct mutation outside
>
>     public void AddLine(Product product, int quantity)
>     {
>         if (quantity <= 0) throw new DomainException("Quantity must be positive.");
>         if (_lines.Sum(l => l.Quantity) + quantity > 100)
>             throw new DomainException("An order cannot exceed 100 units.");   // invariant
>
>         _lines.Add(new OrderLine(product.Id, quantity));
>     }
> }
>
> // ✅ order.AddLine(...)   ❌ order.Lines.Add(...)
> ```

## Theory vs practice

| Theory | Practice |
| ------ | -------- |
| Identity | A stable `Id`, posted once |
| Equality | By `Id`, not by attributes |
| State change | Methods that express **business intent** |
| Product example | `RetailPrice`, `SellingPrice` change over time — the product stays the same product |

> [!tip] The identity question for a Product
> A product's **retail price** and **selling price** change, its **methods** change — and it is still *the same product*. That is why `Product` is an `Entity`/Aggregate Root rather than a value: identity survives attribute changes ([[34 - Entities]]).

---

**Prev:** [[37 - Value Objects in Clean Architecture]] · **Index:** [[00 - Index]] · **Next:** [[39 - Why Aggregates]]
