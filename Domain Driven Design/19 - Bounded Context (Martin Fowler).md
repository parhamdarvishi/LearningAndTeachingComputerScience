---
title: Bounded Context (Martin Fowler)
chapter: 19
section: Bounded Context
tags:
  - ddd
  - bounded-context
  - martin-fowler
created: 2026-11-14
---

> [!abstract] Chapter 19 — Bounded Context
> Martin Fowler's framing: Bounded Context is the **central pattern of strategic design** — the way DDD deals with **large models and large teams** by dividing the model and making the interrelationships **explicit**.

# 19 — Bounded Context (Martin Fowler)

## The definition

> [!quote] Martin Fowler on Bounded Context
> Bounded Context is a **central pattern in Domain-Driven Design**. It is the focus of DDD's **strategic design** section, which is all about **dealing with large models and teams**. DDD deals with large models by dividing them into different **Bounded Contexts** and being **explicit about their interrelationships**.

## The three ideas inside that sentence

| Idea | Meaning |
| ---- | ------- |
| **Strategic design is for scale** | Small models do not need it; large models and large teams cannot survive without it |
| **Divide the model** | One model cannot serve everybody → many models, each valid inside its boundary |
| **Be explicit about interrelationships** | A context map is not optional documentation; it is part of the design ([[21 - Integration of Bounded Contexts]]) |

## The picture: contexts and their relationships

```text
        ┌───────────────────┐         ┌───────────────────┐
        │  Sales Context    │◄───────►│  Support Context  │
        │                   │         │                   │
        └─────────┬─────────┘         └─────────┬─────────┘
                  │                             │
        ┌─────────▼─────────┐         ┌─────────▼─────────┐
        │ Billing Context   │◄───────►│ Shipping Context  │
        └───────────────────┘         └───────────────────┘
```

The lines are as important as the boxes. An unlabelled line is an **undesigned integration** — nobody knows who adapts to whom, and every change is negotiated ad hoc.

## Same word, different meaning

> [!example] The test the source gives
> When the **same word** carries two different business meanings, that is the signal that you are in the presence of **two Bounded Contexts**.
>
> Example: **"product"** in the **warehouse** and in **sales** has **different meanings** — different attributes, different rules, different owners. Two contexts, not one.

| Where | "Product" means | Owner |
| ----- | --------------- | ----- |
| Warehouse context | SKU, location, quantity on hand, batch | Logistics team |
| Sales context | Name, price, discount, market segment, availability window | Commercial team |

> [!tip] Draw the map before the diagram of classes
> A context map takes an afternoon and shows the **integration risk** of the whole system. A class diagram of the same system takes a month and shows nothing about who will break whom.

## Who owns the relationship

Being explicit about interrelationships means answering, **for every pair of contexts**:

1. Who is **upstream** (supplier) and who is **downstream** (consumer)?
2. Who **adapts** when the contract changes?
3. Which **integration pattern** is used — Partnership, Shared Kernel, Conformist, ACL, Open-Host Service, Separate Ways? ([[21 - Integration of Bounded Contexts]])
4. Is the integration **synchronous** or **event-driven**?

> [!warning] The most expensive default
> The default answer to all four questions — "we'll just call each other's database" — produces the `Shared Database` anti-pattern: two models welded together with no contract and no versioning.

---

**Prev:** [[18 - Bounded Context Criteria]] · **Index:** [[00 - Index]] · **Next:** [[20 - Bounded Context vs Subdomain]]
