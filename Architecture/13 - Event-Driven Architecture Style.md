---
title: Event-Driven Architecture Style
chapter: 13
section: Core Architectural Styles
tags:
  - architecture
  - architecture-style
  - event-driven
  - broker
  - mediator
created: 2026-11-15
---

> [!abstract] Chapter 13 — Core Architectural Styles
> The **event-driven architecture style** is a popular **distributed asynchronous** style used to produce **highly scalable and high-performance** applications. It is built from **decoupled event-processing components** that asynchronously receive and process events, and it comes in two topologies: **broker** and **mediator**.

# 13 — Event-Driven Architecture Style

## The style

> [!important] Definition
> The **event-driven architecture style** is a popular **distributed asynchronous** architecture style used to produce **highly scalable and high-performance** applications.
>
> Event-driven architecture is made up of **decoupled event-processing components** that **asynchronously** receive and process events.

Most applications instead follow what is called a **request-based** model:

```text
   REQUEST-BASED (most applications)          EVENT-DRIVEN
   ─────────────────────────────────          ────────────
   Request Orchestrator                       Producer ──► [broker] ──► Processor
        │                                                        └────► Processor
   ┌────┼────┐                                                      └─► Processor
   ▼    ▼    ▼                                (fire and forget / react)
 Processor Processor Processor
   │      │      │
 State  State  State
   └──────┼──────┘
       Database
```

| | Request-based | Event-driven |
| --- | --- | --- |
| Coupling | Caller knows the callee | Producer knows only the event |
| Flow | Orchestrated, synchronous | Choreographed, asynchronous |
| Scaling | Scales the caller | Scales processors independently |
| Debugging | Follows the stack trace | Follows the event chain |

## Two topologies

| Topology | Central controller? | Best for |
| -------- | ------------------- | -------- |
| **Broker** | No | Simple event-processing flows — [[13 - Event-Driven Architecture Style]] |
| **Mediator** | Yes — an event mediator | Complex workflows with many steps |

## Broker topology

> [!info] Broker
> There is **no central event mediator**. This topology is useful when you have a relatively simple event-processing flow and you do **not** need central event orchestration and coordination (such as **RabbitMQ, ActiveMQ, HornetQ, …**).

**Architecture components:**

- Initiating event
- Event broker
- Event processor
- Processing event

> [!example] Broker flow
> A customer places an order → `OrderPlaced` is published → the *invoice* processor, the *inventory* processor and the *e-mail* processor each react independently. Nobody coordinates them.

| Broker advantage | Broker trade-off |
| ---------------- | ---------------- |
| Highly scalable, no bottleneck | **No workflow control** — nobody owns the whole flow |
| Very loose coupling | Hard to know when *"everything"* finished |
| Easy to add processors | Error handling must be local to each processor |

## Mediator topology

> [!info] Mediator
> Central to this topology is an **event mediator**, which **manages and controls the workflow** for initiating events that require the **coordination of multiple event processors**.

**Architecture components:**

- Initiating event
- Event queue
- Event mediator
- Event channels
- Event processors

```text
  Initiating event ──► [ Event queue ] ──► ( Event mediator )
                                             ├─► channel ─► Processor
                                             ├─► channel ─► Processor
                                             └─► channel ─► Processor
```

### Trade-offs of the mediator topology

| You gain | You pay |
| -------- | ------- |
| **Workflow control** | **More coupling of event processors** |
| **Error handling** | **Lower scalability** |
| **Recoverability** | **Lower performance** |
| **Restart capabilities** | **Lower fault tolerance** |
| **Better data consistency** | |
| **Modeling complex workflows** | |

> [!tip] Choosing between them
> Start with **broker** — it is the cheapest and most scalable. Move to **mediator** only when you must *model a workflow*: compensation, ordering, restart points and data consistency.

> [!info] Next
> What is unique about this style, and what to do when a characteristic cannot be met → [[14 - Asynchronous Capabilities and Variance]].

---

**Prev:** [[12 - Service-Based Architecture Style]] · **Index:** [[00 - Index]] · **Next:** [[14 - Asynchronous Capabilities and Variance]]

#architecture/styles
