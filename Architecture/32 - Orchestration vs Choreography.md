---
title: Orchestration vs Choreography
chapter: 32
section: Microservices
tags:
  - architecture
  - microservices
  - orchestration
  - choreography
  - mediator
created: 2026-11-15
---

> [!abstract] Chapter 32 — Microservices
> There are two families of **communication flow** between services. In **orchestration** something **sits in the middle** and coordinates — a mediator pattern. In **choreography** there is **no single leader**: every service does its own job and reacts on its own, as in **event sourcing**.

# 32 — Orchestration vs Choreography

## The two families

> [!important] Orchestration
> In **orchestration**, each service does its own job, and there is **only an intermediary for coordination**. Anything that **comes in the middle and manages** the work belongs to this pattern — the **Mediator** is part of it.

> [!important] Choreography
> In **choreography** we have **no single leader**: **each service acts separately on its own** — like **event sourcing**.

```text
   ORCHESTRATION                      CHOREOGRAPHY
   ─────────────                      ────────────
          ┌────────────┐                ┌────────┐  OrderPlaced  ┌────────┐
          │Orchestrator │  ──►          │ Order  │ ────────────► │Invoice │
          └─────┬──────┘                └────────┘               └───┬────┘
      ┌─────────┼─────────┐                     ▲                  │ reacts
      ▼         ▼         ▼                     │                  ▼
   Service   Service   Service              ┌────────┐        ┌──────────┐
      ▲         ▲         ▲                 │Shipping│ ◄──────│Inventory │
      └─────────┴─────────┘                 └────────┘  reacts └──────────┘
              replies
```

## Comparison

| | Orchestration | Choreography |
| --- | ------------- | ------------ |
| Leader | **One orchestrator / mediator** | **None** |
| Coupling | Services know the orchestrator | Services know only **events** |
| Visibility of the flow | Central — easy to read | Emergent — distributed |
| Failure handling | Orchestrator decides compensation | Each service reacts locally |
| Scaling | Orchestrator can be a bottleneck | Naturally scalable |
| Fits | Complex workflows, sagas | Simple, event-driven flows |
| Architecture analogue | **[[13 - Event-Driven Architecture Style]]** | **[[13 - Event-Driven Architecture Style]]** |

> [!tip] Choose by the workflow, not by fashion
> If the business can *draw the steps on a whiteboard* and each step may fail, you want **orchestration** (and a saga). If the services merely **react to facts**, you want **choreography**.

> [!warning] The hybrid trap
> Half-orchestrated, half-choreographed flows are the hardest to debug. Pick one for a given business process and document it.

> [!info] Next
> Transactions, compensation and keeping the system alive → [[33 - Resilience, Service Discovery and Scaling]].

---

**Prev:** [[31 - Microservice Design Concerns]] · **Index:** [[00 - Index]] · **Next:** [[33 - Resilience, Service Discovery and Scaling]]

#architecture/microservices
