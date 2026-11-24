---
title: Decomposition Pattern
chapter: 3
section: Decomposition & Migration
tags:
  - microservices
  - decomposition
  - patterns
created: 2026-11-15
---

> [!abstract] Chapter 03 — Decomposition & Migration
> Before you can have many services, you need a **rule for cutting**. The decomposition pattern is that rule: split the monolith along **business capability** or **functional responsibility**, never along technical layers.

# 03 — Decomposition Pattern

## Definition

> [!quote] Decomposition pattern
> In **microservices architecture**, the **decomposition pattern** refers to the **strategy of breaking down a monolithic system into smaller, independent services**. Each service is designed around a specific **business capability** or **functional responsibility**, which allows for **scalability**, **maintainability** and **independent deployment**.

Three outcomes follow directly from the split:

| Outcome | Why it happens |
| ------- | -------------- |
| **Scalability** | You scale the one service that is hot, not the whole application |
| **Maintainability** | A smaller codebase with one reason to change is easier to reason about |
| **Independent deployment** | A release of one service does not require a release of the others |

## Why decomposition matters

> [!info] What a monolith looks like as it grows
> In a monolith, **all features share the same codebase, database and deployment pipeline**. As the system grows it becomes:

- **Hard to scale specific parts** — the whole application is cloned even when only search is under load.
- **Risky to deploy changes** — every change is a whole-application change, with a whole-application blast radius.
- **Difficult for teams to work independently** — everyone shares one build, one release train and one set of merge conflicts.

```text
        Monolith                                  Decomposed
┌─────────────────────────────┐        ┌───────────┐ ┌───────────┐ ┌──────────────┐
│  Orders   Search   Billing  │        │  Orders   │ │  Search   │ │   Billing    │
│ ─────────────────────────── │  ───►  │  service  │ │  service  │ │   service    │
│     one build · one DB      │        │  own DB   │ │  own DB   │ │   own DB     │
└─────────────────────────────┘        └───────────┘ └───────────┘ └──────────────┘
       scale everything                     scale only what is hot
```

## The two axes of decomposition

| Axis | Pattern | Unit you cut along |
| ---- | ------- | ------------------ |
| **Business** | Decompose by **Business Capability** | What the business does → see [[04 - Decompose by Business Capability]] |
| **Domain** | Decompose by **Subdomain** | The model's subdomains and bounded contexts (DDD) |
| **Evolution** | **Strangler** pattern | Replace the monolith piece by piece → see [[05 - Strangler Pattern]] |

> [!important] The boundary rule
> A service boundary must be drawn where **a business capability ends**, not where a technical layer ends. `OrderService` is a boundary. `RepositoryService`, `ValidationService` or `UtilitiesService` are **not** — they are shipping your folders over the network.

> [!warning] Decomposition is one-way unless you invest
> Once data is split across services, "just joining it back" is no longer a `JOIN`. If two capabilities constantly need each other's data in the same transaction, they were **one capability**, and the cut was in the wrong place.

> [!tip] Practical heuristic
> Ask *"who asks for this change?"* If the same team always changes two pieces together, they belong in one service. If two different teams always collide in the same piece, it is two services in a trench coat.

---

**Prev:** [[02 - Design Patterns Catalog]] · **Index:** [[00 - Index]] · **Next:** [[04 - Decompose by Business Capability]]

#microservices/decomposition
