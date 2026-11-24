---
title: Transaction Script
chapter: 30
section: Implementing Business Logic
tags:
  - ddd
  - transaction-script
  - business-logic
created: 2026-11-14
---

> [!abstract] Chapter 30 — Implementing Business Logic
> One **procedure per use case**, straight from request to database. The right tool for **CRUD, ETL and simple routines** — and the wrong tool the moment real complexity appears.

# 30 — Transaction Script

## Definition

A **Transaction Script** organises business logic as **one procedure per use case**. The procedure:

1. loads what it needs from the database,
2. applies the rules inline,
3. writes the result back,
4. commits — all inside **one transaction**.

```csharp
public sealed class ConfirmOrderHandler
{
    private readonly AppDbContext _db;

    public async Task Handle(ConfirmOrderCommand cmd)
    {
        var order = await _db.Orders.FindAsync(cmd.OrderId)
                    ?? throw new NotFoundException(cmd.OrderId);

        if (order.Lines.Count == 0)
            throw new DomainException("An order needs at least one line.");

        order.Status = OrderStatus.Confirmed;
        order.ConfirmedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
    }
}
```

## When it is the right choice

> [!important] Good fit
> This kind of implementation is appropriate when you have **no unusual complexity — neither business nor technical**.
>
> For example, it is very suitable for **CRUD** implementations, or **ETL** routines.

| Good fit | Why |
| -------- | --- |
| CRUD screens | The "business logic" is data entry |
| **ETL** | The logic is a pipeline, not a domain |
| Small supporting subdomains | [[11 - Supporting Subdomain]] |
| Reporting / exports | Read-mostly, no invariants |

## What it does not provide

> [!quote] The limits
> It has **no particular rule to follow** except the consistency requirement: it only works when **consistency must be respected** — i.e. all of it happens inside one transaction.

| Missing | Consequence |
| ------- | ----------- |
| Encapsulation | Any handler can set any field |
| Reusable rules | The same invariant is re-implemented per handler |
| A place for the model | The "model" is a database table |
| Testability of rules | Rules are only testable through the database |

> [!warning] The typical trajectory
> A transaction script **grows**. Ten handlers become fifty; the same validation is copied into sixteen of them; a change in a rule means sixteen edits and one forgotten. That is the signal to move to a Domain Model — see [[29 - Implementing Business Logic]].

## Transaction Script vs the alternatives

| Aspect | Transaction Script | Active Record | Domain Model |
| ------ | ------------------ | ------------- | ------------ |
| Unit of code | A procedure | A class per row | A cluster (aggregate) |
| Business rules live in | The procedure | The object | The object + aggregate |
| Invariants | Implicit | Partly | Enforced |
| Complexity ceiling | Low | Low–medium | High |
| Best for | CRUD, ETL | Simple domain + ORM | Core business |

> [!tip] It is not "the bad pattern"
> Transaction Script is a **legitimate pattern** with a name because Fowler found it useful. The mistake is not using it — the mistake is *keeping* it after the complexity has outgrown it. See the transactional problems in [[31 - Transaction Script Problems]].

---

**Prev:** [[29 - Implementing Business Logic]] · **Index:** [[00 - Index]] · **Next:** [[31 - Transaction Script Problems]]
