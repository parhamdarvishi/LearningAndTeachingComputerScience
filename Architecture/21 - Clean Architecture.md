---
title: Clean Architecture
chapter: 21
section: History and Evolution
tags:
  - architecture
  - clean-architecture
  - layered
  - dependency-rule
created: 2026-11-15
---

> [!abstract] Chapter 21 — History and Evolution
> **Clean architecture** is an architecture **pattern** that provides a set of **guidelines and principles** for designing software systems that are **modular, maintainable and testable**.

# 21 — Clean Architecture

## The definition

> [!important] Definition
> **Clean architecture** is an architecture **pattern** that provides a set of **guidelines and principles** for designing software systems that are **modular, maintainable and testable**.

## The four layers

```text
        ┌───────────────────────────────────────────────┐
        │  Presentation   (UI / Web API)                │
        ├───────────────────────────────────────────────┤
        │  Infrastructure (EF Core, e-mail, queues)     │
        ├───────────────────────────────────────────────┤
        │  Application    (use cases, contracts)        │
        ├───────────────────────────────────────────────┤
        │  Domain         (entities, value objects,     │
        │                  aggregates, rules)           │
        └───────────────────────────────────────────────┘
              dependencies point inwards only ▲
```

| Layer | Responsibility |
| ----- | -------------- |
| **Domain** | Enterprise business rules — entities, value objects, aggregates. **No dependencies.** |
| **Application** | Use cases / orchestration; defines the contracts the outside world must implement. |
| **Infrastructure** | Adapters: persistence, messaging, e-mail, external systems. |
| **Presentation** | Entry points: Web API, UI, workers. |

> [!important] The dependency rule
> Source-code dependencies point **inwards only**. The domain knows nothing about the database, the web or the framework.

## Why it is a *pattern* here

> [!info] Pattern vs style
> In [[20 - Architecture Pattern vs Architecture Style]] Clean Architecture is classified as an **architecture pattern / approach** — it tells you how the solution is **structured**, not which class to write. Its **style** is **layered**; its **pattern** is the dependency rule plus the ports-and-adapters idea.

> [!tip] Practical reading
> Use it as a **pattern** when you ask *"how do I keep the database out of my business rules?"*.
> Use it as a **style** when you ask *"how should the four projects of this solution depend on each other?"*

> [!info] Full material
> The vault has a dedicated folder that covers this pattern chapter by chapter: **[[00 - Index|Clean Architecture]]** — layers, entities, value objects, aggregates, contracts and the package cohesion principles.

> [!info] Next
> The anti-pattern that Clean Architecture is meant to prevent → [[22 - Frozen Caveman Antipattern]].

---

**Prev:** [[20 - Architecture Pattern vs Architecture Style]] · **Index:** [[00 - Index]] · **Next:** [[22 - Frozen Caveman Antipattern]]

#architecture/history
