---
title: CQRS and MediatR
chapter: 27
section: History and Evolution
tags:
  - architecture
  - cqrs
  - cqs
  - mediatr
  - event-sourcing
created: 2026-11-15
---

> [!abstract] Chapter 27 — History and Evolution
> **CQS** separated commands from queries *at the method level*; **CQRS** pushed the same idea to the **service and application level** — a read uses one technology, a write uses another. That removes coupling between the read and write paths, works beautifully with **event sourcing**, and in practice is implemented with a **mediator** such as **MediatR**.

# 27 — CQRS and MediatR

## From CQS to CQRS

> [!quote] The origin
> Several years ago this thinking existed **at the method level**: you cannot both be a **query** and a **command** — meaning that in one line you fetch something from the database and a few lines later you perform an **action** on the database.

> [!quote] Then it moved up
> This thinking **continued up to the service and application level**, and there it became known as **CQRS**.

| | CQS | CQRS |
| --- | --- | --- |
| Level | Method | Service / application |
| Rule | A method either **queries** or **commands** | A **read path** and a **write path** |
| Result | Clear method intent | Independent read/write models and technologies |

```text
   CQRS read path                    CQRS write path
   ──────────────                    ───────────────
   Query ──► read tech / model       Command ──► write tech / model
       ▲                                          │
       └──────────── projection ◄── event ─────────┘
```

## The problem it solves

> [!important] The problem
> One problem **CQRS** solves is that it **removes the dependency between the applications**: we perform *reads* with one **tech** and *commands* with another **tech**.

> [!success] Why it pairs with event sourcing
> **CQRS** works very well with **event sourcing** — the write side appends events, the read side builds projections. See [[13 - Event-Driven Architecture Style]] for the asynchronous plumbing.

## Materialized pattern

> [!quote] From the source
> Separating these interfaces in CQRS creates a pattern — the **Materialized pattern** — and it is exactly what MediatR does for us.

## MediatR

> [!info] In this process
> In this process the naming conventions move from **DTO** to **command**, and the **mediator** is what connects the request to its handler.

| Piece | Role |
| ----- | ---- |
| **Command / Query** | The request object (former DTO) |
| **Handler** | The single class that processes one request |
| **Mediator** | Routes the request to the handler — decoupling controllers from logic |

> [!example] Shape of the flow
> `Controller → mediator.Send(new CreateOrderCommand(...)) → CreateOrderHandler → repository`
> The controller no longer references the handler class at all.

> [!warning] Cost
> CQRS doubles the number of models and adds indirection. Use it where **read and write workloads genuinely differ** (dashboards vs transactions), not by default in every CRUD screen.

> [!info] Next
> The distributed style this whole history leads to → [[28 - Microservices]].

---

**Prev:** [[26 - Hexagonal, Onion and Ports and Adapters]] · **Index:** [[00 - Index]] · **Next:** [[28 - Microservices]]

#architecture/cqrs
