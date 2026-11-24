---
title: Service-Based Architecture Style
chapter: 12
section: Core Architectural Styles
tags:
  - architecture
  - architecture-style
  - service-based
  - shared-database
created: 2026-11-15
---

> [!abstract] Chapter 12 — Core Architectural Styles
> **Service-based architecture** is a **hybrid of the microservices architecture style** and one of the most **pragmatic** styles: distributed, but without the complexity and cost of microservices or event-driven architecture. It typically uses a **centrally shared database**.

# 12 — Service-Based Architecture Style

## The style

> [!important] Definition
> **Service-based architecture** is a hybrid of the microservices architecture style and is considered one of the most **pragmatic** architecture styles, mostly due to its **architectural flexibility**. Although it is a **distributed** architecture, it doesn't have the same level of complexity and cost as other distributed architectures, such as microservices or event-driven architecture, making it a very popular choice for many **business-related applications**.
>
> **One important aspect** of service-based architecture is that it typically uses a **centrally shared database**.

```text
                     ┌────────────────────┐
                     │   User Interface   │
                     └─────────┬──────────┘
              ┌──────────────┬─┴────────────┬──────────────┐
        ┌─────▼─────┐  ┌─────▼─────┐  ┌─────▼─────┐  ┌─────▼─────┐
        │ Service 1 │  │ Service 2 │  │ Service 3 │  │ Service 4 │
        │ (domain)  │  │ (domain)  │  │ (domain)  │  │ (domain)  │
        └─────┬─────┘  └─────┬─────┘  └─────┬─────┘  └─────┬─────┘
              └──────────────┴───────┬──────┴──────────────┘
                              ┌──────▼──────┐
                              │  Database   │  ← centrally shared
                              └─────────────┘
```

## Trade-offs

| Strength | Cost |
| -------- | ---- |
| **Fewer services** → fewer network hops, easier to reason about | **Shared database** = shared schema = coupling |
| Distributed deployment and coarse-grained autonomy | Database changes need **coordination across services** |
| Much cheaper than microservices | Not independently deployable at the data level |
| Familiar to business application teams | Can drift into a *"distributed monolith"* |

> [!warning] The shared database is the real decision
> Because every service reads the same schema, a column rename becomes a **multi-team** event. This is exactly the ownership problem that microservices solve with [[31 - Microservice Design Concerns|data isolation]] — at a much higher price.

> [!tip] Rule of thumb
> Choose **service-based** when you need *some* distribution (independent scaling of a few parts, team autonomy) but the **time/budget** characteristic still rules out the operational cost of microservices.

> [!info] Next
> The asynchronous distributed style → [[13 - Event-Driven Architecture Style]].

---

**Prev:** [[11 - Microkernel Architecture Style]] · **Index:** [[00 - Index]] · **Next:** [[13 - Event-Driven Architecture Style]]

#architecture/styles
