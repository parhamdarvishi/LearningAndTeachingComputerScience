---
title: Entities
chapter: 6
section: Domain Layer
tags:
  - clean-architecture
  - entity
  - identity
  - business-logic
created: 2026-11-14
---

> [!abstract] Chapter 6 — Domain Layer
> A **class** is a very general template for an object. An **entity** carries **more semantic importance**: it is tied to a **business concept** — an employee, a student — and therefore to the **business logic**. It is identified by its **Id**, not by its attributes.

# 6 — Entities

## Class vs Entity

> [!quote] Entities — the idea
> A **class** is a **template** for an object and a **very general concept**. An **entity** has **more semantic importance** and is **tied to a concept** — and usually to the **business logic**. It is about a **real object**: an employee, a student, …

| Aspect | Class | Entity |
| ------ | ----- | ------ |
| Level | General template | A concept of **this** business |
| Identified by | Its type | Its **Id** |
| Carries business logic | Usually not | **Yes** — rules live on it |
| Lives in | Anywhere | The **Domain** layer only |

## The identity rule

> [!important] What makes it an entity
> - It is **owned by an identity** (`Id`) — and that identity never changes.
> - Its **attributes can change** freely; the object stays *the same thing*.
> - Its **business rules** are enforced by its own methods, not by the caller.

```csharp
// Domain/Entities/Order.cs — no EF Core, no attributes from the outer layers
public sealed class Order
{
    public Guid Id { get; private set; }              // identity
    public CustomerId CustomerId { get; private set; } // reference by Id (see ch. 11)
    public Money Total { get; private set; }           // value object (ch. 7)
    public OrderStatus Status { get; private set; }    // attribute

    private Order() { }                                // for the ORM

    public static Order Place(CustomerId customerId, Money total)
    {
        if (total.Amount <= 0)
            throw new DomainException("An order must have a positive total.");

        return new Order { Id = Guid.NewGuid(), CustomerId = customerId, Total = total, Status = OrderStatus.Placed };
    }

    public void Pay()
    {
        if (Status != OrderStatus.Placed)
            throw new DomainException("Only a placed order can be paid.");
        Status = OrderStatus.Paid;
    }
}
```

> [!tip] The test
> *"If every attribute of this object changes, is it still the same thing?"*
> **Yes** → it is an **Entity** (a customer who changes address is the same customer).
> **No** → it is a **Value Object** → [[07 - Value Objects]].

> [!warning] Common mistakes in a layered solution
> - Putting **`[Table]`, `[Column]`, `[Key]`** on the entity → the Domain now depends on the infrastructure. Map it in the Infrastructure layer instead.
> - Exposing `public set;` everywhere → the rules can be bypassed; use private setters and business methods.
> - Using the entity directly as an **API DTO** → the wire contract and the model change for different reasons.

> [!info] Next
> What is the other half of the model — the objects **without** identity: [[07 - Value Objects]].

---

**Prev:** [[05 - Domain Layer]] · **Index:** [[00 - Index]] · **Next:** [[07 - Value Objects]]

#clean-architecture/domain-layer
