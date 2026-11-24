---
title: Hexagonal, Onion and Ports and Adapters
chapter: 26
section: History and Evolution
tags:
  - architecture
  - hexagonal
  - onion
  - clean-architecture
  - ports-and-adapters
  - ddd
created: 2026-11-15
---

> [!abstract] Chapter 26 — History and Evolution
> **Hexagonal architecture** puts the application **core** in the middle and treats everything else as **primary (driving)** or **secondary (driven)** adapters. **Onion** turns the same idea into layers around a **domain centre**. **Clean architecture** is the family that adds the **dependency rule** and the **use cases**.

# 26 — Hexagonal, Onion and Ports and Adapters

## Hexagonal architecture

```text
          Primary / Driving                    Secondary / Driven
          ─────────────────                    ──────────────────
     User / Interface                     Data Access
            │                                   ▲
            ▼                                   │
      ┌─────────────────────────────────────────────┐
      │                Application Core             │
      │  Command / API · Domain logic · Services    │
      └─────────────────────────────────────────────┘
            ▲                                   │
            │                                   ▼
           SMS                              Line / DB
```

| Side | Meaning | Examples |
| ---- | ------- | -------- |
| **Primary / Driving** | Things that **call into** the core | User interface, API command |
| **Secondary / Driven** | Things the core **calls out to** | Data access, SMS, external line |

> [!important] The point
> The **core** knows no adapters. Adapters are **replaceable** — swap the SMS provider or the database and the core is untouched. It is the same *interface-where-it-is-used* rule of [[25 - Layered Architecture Revisited]].

## Onion architecture

> [!quote] From the source
> The **Onion** architecture revolves around the same topic, with the difference that it says: *"I want to **categorise everything**, even the **core**."*

```text
        ┌──────────────────────────────────────┐
        │  Infrastructure / UI                 │
        │  ┌────────────────────────────────┐  │
        │  │  Application services          │  │
        │  │  ┌──────────────────────────┐  │  │
        │  │  │  Domain services         │  │  │
        │  │  │  ┌────────────────────┐  │  │  │
        │  │  │  │      Domain        │  │  │  │  ← centre
        │  │  │  └────────────────────┘  │  │  │
        │  │  └──────────────────────────┘  │  │
        │  └────────────────────────────────┘  │
        └──────────────────────────────────────┘
```

> [!important] The main goal
> The main goal is that **focus and centrality rest on the Domain** — which is exactly the idea of **Domain-Driven Design**.

## Onion vs Clean

> [!quote] Onion vs Clean Architecture
> The first thing Onion architecture did differently from my architecture was that in the **Domain** layer I saw that **Domain Services** depend **completely** on the **Domain**.
>
> In **Clean architecture**, on the other hand, the layer is **dependent on DI** (dependency injection).

| | Onion | Clean |
| --- | ----- | ----- |
| Centre | **Domain** | **Domain / entities** |
| Domain services | Live in the domain layer | Live in the **application** layer, depend on DI and abstractions |
| Dependency handling | Inner layers only depend further inwards | Same rule, expressed through **interfaces + DI** |

> [!info] Related notes
> The four layers of Clean Architecture → [[21 - Clean Architecture]].
> The same idea applied inside a service → **[[00 - Index|Clean Architecture]]** folder.
> The tactical patterns of the domain centre → **[[00 - Index|Domain Driven Design]]**.

> [!info] Next
> Separating reads from writes at the service level → [[27 - CQRS and MediatR]].

---

**Prev:** [[25 - Layered Architecture Revisited]] · **Index:** [[00 - Index]] · **Next:** [[27 - CQRS and MediatR]]

#architecture/layers
