---
title: Object Relationships
chapter: 6
section: Object-Oriented Analysis
tags:
  - csharp
  - oop
  - uml
  - relationships
created: 2026-11-14
---

> [!abstract] Chapter 06 — Object-Oriented Analysis
> Reading the lines of a class diagram: **multiplicity** (how many) and **kind** of relationship (is-a / has-a / uses-a).

# 06 — Object Relationships

## Multiplicity — "how many?"

UML writes multiplicity at the **ends** of a line:

| Notation | Meaning |
| -------- | ------- |
| `1` | **One and only one** |
| `0..1` | **Zero or one** |
| `*` (or `1..*`) | **Many** / one or many |
| `0..*` | **Zero or many** |

```text
Customer 1 ────────── 0..*  Order      one customer has zero or many orders
Order    1 ────────── 1..*  OrderItem  one order has one or many items
OrderItem * ──────── 1     Product     many items point to one product
```

> [!tip] Read it out loud
> Read the diagram as a sentence: *"A Customer **has** zero-or-many Orders; an Order **has** one-or-many OrderItems; an OrderItem **refers to** one Product."* If the sentence sounds right, the multiplicity is right.

## Kind of relationship

| Relationship | UML | Reads as | Lifetime |
| ------------ | --- | -------- | -------- |
| **Inheritance** | `Customer ─▷ User` | *is a* | — |
| **Composition** | `Order ◆── OrderItem` | *is part of* (strong ownership) | child dies with the parent |
| **Aggregation** | `OrderItem ◇── Product` | *has a* (weak ownership) | child can outlive the parent |
| **Association / collaboration** | `A ── B` | *uses a* | independent |

Each of these is covered in its own chapter:

- [[10 - Composition and Aggregation]]
- [[11 - Inheritance and Polymorphism#Polymorphism|Polymorphism]]
- [[06 - Object Relationships#Collaboration or Association (uses a)|Association]]

## Worked mapping — a shop

> [!example] From the source material
> 1. **A `Customer` (is a) type of `User`** → `User` is the parent of `Customer` → **Inheritance**.
> 2. **An `Order` (has an) `OrderItem`** → order items are *part of* an order → **Composition**: a strong ownership relationship where one entity is part of another (delete the order, the items go too).
> 3. **An `OrderItem` (has a) `Product`** → **Aggregation**: the item *points to* a product that exists on its own and outlives any single order.

```csharp
// 1. Inheritance
public class User { /* ... */ }
public class Customer : User { /* ... */ }

// 2. Composition — Order owns its OrderItems
public class Order
{
    private readonly List<OrderItem> _items = new();
    public IReadOnlyList<OrderItem> Items => _items;

    public void AddItem(OrderItem item) => _items.Add(item);
}

// 3. Aggregation — OrderItem only references a Product
public class OrderItem
{
    public Product Product { get; init; }   // weak ownership: product lives on
    public int Quantity { get; set; }
}
```

## Collaboration or Association (uses a)

> [!quote] Definition
> An **association** relationship is called a **"uses a"** relationship: one class uses another class to perform a specific action. It is a relationship between two objects — in other words, it defines the association between multiple objects. It can also be seen as **collaboration** or **delegation**.

```csharp
public class ReportService
{
    private readonly IEmailSender _emailSender;      // uses a

    public ReportService(IEmailSender emailSender) => _emailSender = emailSender;

    public void Send(Report report) => _emailSender.Send(report.ToHtml());
}
```

> [!warning] Composition vs Aggregation — the test
> Ask: *"If I delete the parent, should the child disappear?"*
> **Yes** → composition. **No** → aggregation.

---

**Prev:** [[05 - Class and Object]] · **Next:** [[07 - OOP Four Pillars]]

#csharp/oop/relationships
