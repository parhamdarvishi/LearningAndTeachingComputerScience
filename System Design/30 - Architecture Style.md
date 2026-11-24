---
title: Architecture Style
chapter: 30
section: Architecture Foundations
tags:
  - system-design
  - architecture
  - architecture-style
created: 2026-11-15
---

> [!abstract] Chapter 29 — Architecture Foundations
> An **architecture style** describes the **topology** and the **assumed / default architecture characteristics** — both the **beneficial** and the **detrimental** ones. The material splits them into **monolithic** (pipeline, microkernel) and **distributed** (event-driven, space-based, service-oriented, microservices).

# 30 — Architecture Style

> [!quote] Definition
> An **architecture style** describes the **topology** and the **assumed and default architecture characteristics**, both **beneficial and detrimental**.

## The catalogue

### Monolithic

| Style | Topology | Default strength | Default weakness |
| ----- | -------- | ---------------- | ---------------- |
| **Pipeline** | producers → pipes → filters → consumers | simplicity, testability, throughput | not good for interactive / request-response |
| **Microkernel** | core system + plug-ins | extensibility, incremental change | plug-in contract discipline |

### Distributed

| Style | Topology | Default strength | Default weakness |
| ----- | -------- | ---------------- | ---------------- |
| **Event-driven** | producers, broker, consumers | scalability, decoupling, elasticity | complexity, eventual consistency, debugging |
| **Space-based** | processing units + in-memory data grid | extreme elasticity, unpredictable concurrency | cost, cache-consistency work |
| **Service-oriented** | coarse services + middleware / orchestration | reuse, integration | cost, single points of middleware |
| **Microservices** | small independent services, DB per service | deployability, scalability, autonomy | distributed data, network failure, ops load |

```text
        MONOLITHIC                          DISTRIBUTED
   ┌────────────────────┐            ┌──────────────────────────────┐
   │ layered            │            │ event-driven                 │
   │ pipeline           │            │ space-based                  │
   │ microkernel        │            │ service-oriented             │
   └────────────────────┘            │ microservices                │
   cheap to run, hard to scale       └──────────────────────────────┘
   easy to reason about              scale, but everything is a network call
```

> [!warning] A style is a *default*, not a guarantee
> Choosing “microservices” does not give you scalability — **stateless services, partitioned data and asynchronous paths** do. The style only sets the expected baseline; the characteristics come from the design.

## Comparing the four distributed styles

| | Event-driven | Space-based | Service-oriented | Microservices |
| --- | --- | --- | --- | --- |
| **Coupling** | very loose | loose | medium | loose |
| **Data** | events, streams | in-memory grid | shared-ish, orchestrated | per service |
| **Scaling unit** | consumer group | processing unit | service | service |
| **Hard part** | ordering, duplicates | cache coherency | orchestration layer | distributed transactions |
| **Typical driver** | integration, streaming | unpredictable spikes | enterprise reuse | team autonomy |

> [!tip] Where to read more
> The styles with topologies, characteristics and trade-offs are documented in the **[[00 - Index|Architecture]]** folder (`08 – 14`), including **Layered**, **Pipeline**, **Microkernel**, **Service-Based**, **Event-Driven**, and the **Microservices** design concerns (`28 – 33`).

> [!info] Next
> The concept checklist of the material → [[31 - Top 30 System Design Concepts]].

---

**Index:** [[00 - Index]] · **Prev:** [[29 - Architecture Characteristics]] · **Next:** [[31 - Top 30 System Design Concepts]]

#system-design/architecture
