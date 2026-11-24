---
title: Decompose by Business Capability
chapter: 4
section: Decomposition & Migration
tags:
  - microservices
  - decomposition
  - patterns
created: 2026-11-15
---

> [!abstract] Chapter 04 — Decomposition & Migration
> The most reliable cut for a microservices boundary: **break the system into services that align with business domains**, where each service handles one **end-to-end business function**.

# 04 — Decompose by Business Capability

## The idea

> [!quote] Business capability
> Break the system into services that align with **business domains**. Each service handles one **end-to-end business function**.

"End-to-end" is the load-bearing word: the service owns the whole flow for its capability — the API, the logic and the data — instead of owning a horizontal slice such as "the persistence layer".

## Example: an e-commerce application

> [!example] Three capabilities, three services
> In an e-commerce app:

| Service | Business capability it owns |
| ------- | --------------------------- |
| `OrderService` | manages orders |
| `ProductService` | manages products |
| `NotificationService` | manages notifications |

```text
                 ┌───────────────────────────────────────────┐
   Client ──────►│  OrderService        ── events ──► NotificationService
                 │  (orders + its data)                      │
                 │  ProductService      (products + its data)│
                 └───────────────────────────────────────────┘
        each box: own deployable · own pipeline · own schema
```

Note that the services are **not** `CustomerController`, `CustomerRepository` and `CustomerValidator`. Those are layers; the capability is *"the business can take an order"*.

## Pros

| Pro | Why it holds |
| --- | ------------ |
| **Mirrors the business structure** | The service map reads like the org chart and the domain model — good for domain-driven design |
| **Encourages team autonomy** | One team owns one capability end-to-end, so it can decide, build and deploy without asking anyone |

> [!success] What you actually buy
> A boundary that **survives refactoring**. Technical layers change (a new ORM, a new transport); business capabilities do not. Cutting along capability means your service boundaries are the least volatile thing in the system.

## Cons

| Con | Why it hurts |
| --- | ------------ |
| **Needs a deep understanding of the domain** | You cannot name a capability you have not understood — the split exposes every gap in your model |
| **Boundaries can be hard to define initially** | There is no compiler that tells you the cut is wrong; you find out in production |

> [!warning] The first cut is usually wrong, and that is fine
> Capability boundaries are **discovered**, not designed once on a whiteboard. Start with the clearest capabilities, expect to merge two services or move one aggregate later, and make sure the data ownership rules allow that move.

> [!tip] How to find capabilities
> Read the business, not the codebase: *"what does this company do to make money?"* The verbs in that answer — *take an order*, *ship a parcel*, *bill a customer*, *notify a buyer* — are your candidates. Then check the boundaries against the **bounded contexts** of the DDD folder.

---

**Prev:** [[03 - Decomposition Pattern]] · **Index:** [[00 - Index]] · **Next:** [[05 - Strangler Pattern]]

#microservices/decomposition
