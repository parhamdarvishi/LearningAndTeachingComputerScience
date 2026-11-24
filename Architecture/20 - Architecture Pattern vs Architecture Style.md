---
title: Architecture Pattern vs Architecture Style
chapter: 20
section: History and Evolution
tags:
  - architecture
  - architecture-pattern
  - architecture-style
created: 2026-11-15
---

> [!abstract] Chapter 20 — History and Evolution
> An **architecture pattern** is a `{ problem, context } → architecture approach` — a solution you reach for when you hit a specific problem in a specific space. An **architecture style** is an `architecture structure` — a general, system-wide way of organising the whole thing.

# 20 — Architecture Pattern vs Architecture Style

## Pattern

> [!important] Formula
> **Architecture Pattern:** `{ problem, context } → architecture approach`

> [!quote] In plain words
> In this space we hit a **specific problem** and started looking for a solution. On that road we want to **use a pattern** to solve it in that area.
>
> **Clean Architecture** may go **beyond** this in places — but in the end it is still a **pattern** *(an architecture approach)*.

## Style

> [!important] Formula
> **Architecture Style:** `architecture structure`

| | Architecture **style** | Architecture **pattern** |
| --- | ---------------------- | ------------------------ |
| **Definition** | A **general, high-level pattern** for structuring the **whole system** | A solution to a **specific problem in a specific context** |
| **Scope** | Covers the **entire system** | Covers **one concern / one area** |
| **Abstraction** | More **conceptual** | More **concrete** |
| **Examples** | **Layered**, **Event-Driven**, **Microservices**, **Monolithic** | **CQRS**, **Circuit Breaker**, **Clean**, **Hexagonal** |

## Side by side

```text
   STYLE                              PATTERN
   ─────                              ───────
   Modular Monolithic                 CQRS
   Microservice                       Circuit Breaker
   Service Oriented                   Clean Architecture
   Layered                            Hexagonal Architecture
```

> [!example] Prism: a mixed structure
> An architecture can be described as *"**Layered style** with **Clean**, **Hexagonal** and **CQRS patterns** applied inside the service"* — a style for the whole, patterns for the specific problems.

> [!tip] The quick test
> *Does it describe the shape of the **whole system**?* → **style**.
> *Does it answer one **specific problem**?* → **pattern**.

> [!info] Next
> The best-known pattern of the material → [[21 - Clean Architecture]].

---

**Prev:** [[19 - Architecture vs Design]] · **Index:** [[00 - Index]] · **Next:** [[21 - Clean Architecture]]

#architecture/history
