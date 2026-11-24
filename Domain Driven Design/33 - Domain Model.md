---
title: Domain Model
chapter: 33
section: Tactical Design
tags:
  - ddd
  - domain-model
  - tactical-design
  - entities
  - value-objects
created: 2026-11-14
---

> [!abstract] Chapter 33 — Tactical Design
> The **Domain Model** artifact: a rich object graph built from **Entities** and **Value Objects** (and, above them, aggregates). This is where tactical DDD starts.

# 33 — Domain Model

## What it is

> [!quote] Domain Model
> The **Domain Model** is an **artefact**. In it we have **components**.

## The components

> [!important] Inside a Domain Model
> - **Entity** → [[34 - Entities]]
> - **Value Object** → [[35 - Value Objects]]
>
> Around them, once consistency matters: **Aggregate** ([[38 - Aggregates]]), **Domain Event** ([[42 - Domain Events]]), **Domain Service** ([[43 - Domain Services]]).

```text
                     Domain Model
        ┌───────────────────────────────────────┐
        │   Aggregate (consistency boundary)    │
        │  ┌───────────┐    ┌─────────────────┐ │
        │  │  Entity   │───►│  Value Object   │ │
        │  │  (root)   │    │  Address, Money │ │
        │  └───────────┘    └─────────────────┘ │
        │         │                             │
        │         ▼                             │
        │  ┌───────────┐                        │
        │  │  Entity   │  (inside the boundary) │
        │  └───────────┘                        │
        └───────────────────────────────────────┘
                   │  raised
                   ▼
             Domain Event ──► other contexts
```

## Entity vs Value Object in one table

| Question | **Entity** | **Value Object** |
| -------- | ---------- | ---------------- |
| Does it have identity? | **Yes** | No |
| Equality | By **Id** | By **all values** |
| Mutable? | Yes, through behaviour | **No — immutable** |
| Life cycle tracked? | Yes | No (replaced) |
| Example | `Customer`, `Order` | `Address`, `Money`, `Email` |

> [!tip] The decision rule
> *"If two of these have identical data, are they the same thing?"*
> **No** → Entity. **Yes** → Value Object. A customer with the same name as another customer is still a different customer; an address with the same street and postcode as another address **is** that address.

## Why a rich Domain Model

| | Anemic | **Rich Domain Model** |
| --- | ------ | --------------------- |
| Data | Public setters | Encapsulated |
| Rules | In services | In the model |
| Invariants | "hopefully" | Guaranteed |
| Testability | Needs a database | Needs an object |
| Suitable for | Trivial domains | **Complex domains** |

> [!warning] The most common failure in DDD
> The **anemic domain model**: classes with only properties, and services with all the logic. It looks like DDD (there are entities and value objects!), but the model protects nothing. See [[28 - Life Cycle of Domain Objects]] and [[35 - Value Objects]].

> [!info] Terminology reminder
> **Tactical Domain-Driven Design** (Evans) ≈ **Domain Model** (Fowler). Both names describe these components; both references are correct — see [[29 - Implementing Business Logic]].

---

**Prev:** [[32 - Active Record]] · **Index:** [[00 - Index]] · **Next:** [[34 - Entities]]
