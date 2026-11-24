---
title: Aggregate
chapter: 9
section: Aggregates
tags:
  - clean-architecture
  - aggregate
  - aggregate-root
  - consistency
created: 2026-11-14
---

> [!abstract] Chapter 9 — Aggregates
> An **Aggregate** is a cluster of domain objects (entities + value objects) treated as a **single consistency boundary**, with exactly **one Aggregate Root** — the only door into the cluster.

# 9 — Aggregate

## Definition

> [!quote] Aggregate
> An **Aggregate** is a **cluster of domain objects** (entities + value objects) that you treat as a **single consistency boundary**.
> - Exactly **one Aggregate Root (AR)** per aggregate.
> - **External code** can only hold references to the **root** (not inner entities directly).
> - **Invariants** (business rules that must always hold) are enforced **inside** the aggregate.
>
> Think of an aggregate as: **"one unit of change + one transaction boundary."**

## Entity vs Aggregate

> [!info] The difference in one paragraph
> An **Entity** is just an object that **has an identity** (like `Customer` or `Product`).
> An **Aggregate** is a **group of entities and Value Objects** that together form **one consistent unit**, and **one of those entities becomes its root** (the **Aggregate Root**).

| Question | **Entity** | **Aggregate** |
| -------- | ---------- | ------------- |
| What is it? | One object with an **Id** | A **cluster** of entities + value objects |
| Identity | Its own `Id` | **One root** with an `Id`; inner objects have *local* identity |
| External access | Direct | **Only through the root** |
| Unit of transaction | Not defined | **Exactly one** aggregate per transaction |
| Invariants | On that object | Enforced **on the whole cluster** |

## Shape of an aggregate

```text
             ┌──────────── Aggregate ─────────────────┐
             │                                        │
   client ──►│  Order  ◄── Aggregate Root (OrderId)    │
             │   ├── OrderLine   (inner entity)        │
             │   ├── OrderLine   (inner entity)        │
             │   └── Money       (value object)        │
             │                                        │
             │  invariants checked by Order methods    │
             └────────────────────────────────────────┘
                       CustomerId (another aggregate → stored as an Id)
```

> [!example] In code
> ```csharp
> // Domain/Entities/Order.cs — the root
> public sealed class Order                       // aggregate root
> {
>     private readonly List<OrderLine> _lines = new();
>
>     public Guid Id { get; private set; }
>     public CustomerId CustomerId { get; private set; }   // reference by Id only
>     public IReadOnlyCollection<OrderLine> Lines => _lines;
>     public Money Total { get; private set; } = Money.Zero("EUR");
>
>     public void AddLine(ProductId productId, Money price, int quantity)
>     {
>         if (quantity <= 0) throw new DomainException("Quantity must be positive.");
>         if (_lines.Any(l => l.ProductId == productId))
>             throw new DomainException("The product is already in the order.");
>
>         _lines.Add(new OrderLine(productId, price, quantity));
>         RecalculateTotal();
>     }
>
>     private void RecalculateTotal() => Total = _lines.Aggregate(Money.Zero(Total.Currency), (sum, l) => sum + l.LineTotal);
> }
> ```

> [!warning] The classic violations
> - A repository returns an **inner entity** (`OrderLine`) and the caller modifies it → the root's invariants are bypassed.
> - One transaction spans **two** aggregates (`Order` + `Customer`) → use a domain event instead ([[11 - Golden Rules]]).
> - The aggregate root exposes `List<OrderLine>` with a public setter → the collection must be read-only from outside.

> [!info] Next
> Why this shape is worth the discipline: [[10 - Why Aggregates]].

---

**Prev:** [[08 - Storing Value Objects in the Database]] · **Index:** [[00 - Index]] · **Next:** [[10 - Why Aggregates]]

#clean-architecture/aggregates
