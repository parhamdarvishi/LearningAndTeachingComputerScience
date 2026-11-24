---
title: Architecture Style Catalog
chapter: 8
section: Characteristics and Styles
tags:
  - architecture
  - architecture-style
  - catalog
created: 2026-11-15
---

> [!abstract] Chapter 8 — Characteristics and Styles
> An **architecture style** describes the **topology**, the **assumed and default architecture characteristics** — both **beneficial and detrimental**. Styles are grouped into **monolithic** and **distributed** families.

# 8 — Architecture Style Catalog

## The definition

> [!important] Definition
> An **architecture style** describes the **topology**, the **assumed and default architecture characteristics**, both **beneficial and detrimental**.

The important half of the sentence is *detrimental*: every style **gives you something and takes something away**. Choosing a style is a trade-off — see [[16 - Laws of Software Architecture]].

## Monolithic styles

| Style | Idea | Note |
| ----- | ---- | ---- |
| **Layered** | Horizontal layers, each with a role | [[09 - Layered Architecture Style]] |
| **Pipeline** (pipes and filters) | Unidirectional flow through filters | [[10 - Pipeline Architecture Style]] |
| **Microkernel** (plug-in) | Small core + plug-in components | [[11 - Microkernel Architecture Style]] |

## Distributed styles

| Style | Idea | Note |
| ----- | ---- | ---- |
| **Service-based** | Coarse-grained services over a shared database | [[12 - Service-Based Architecture Style]] |
| **Event-driven** (EDA) | Asynchronous events through brokers or a mediator | [[13 - Event-Driven Architecture Style]] |
| **Space-based** | In-memory processing units + data replication | in-processed grid, extreme elasticity |
| **Service-oriented** (SOA) | Enterprise-scale services and integration hubs | enterprise integration patterns |
| **Microservices** | Independently deployable, bounded-scope services | [[28 - Microservices]] |
| **Event-driven microservices** | Microservices wired through events | combines EDA + microservices |

```text
                      ┌───────────────────┐
                      │  Architecture     │
                      │     styles        │
                      └─────────┬─────────┘
              ┌─────────────────┴──────────────────┐
        Monolithic                            Distributed
        ──────────                            ───────────
        • Layered                             • Service-based
        • Pipeline                            • Event-driven (EDA)
        • Microkernel                         • Space-based
                                              • Service-oriented (SOA)
                                              • Microservices
                                              • Event-driven microservices
```

## Monolithic vs distributed

| | Monolithic | Distributed |
| --- | ---------- | ----------- |
| Deployment | One deployable unit | Many deployable units |
| Complexity | Code complexity | **Network** complexity |
| Performance | Cheap in-process calls | Latency, partial failure |
| Testing | Simpler end-to-end | Harder, needs contract tests |
| Best for | Simplicity, cost, early products | Scale, autonomy, availability |

> [!warning] Distributed is not "better"
> A distributed style buys **scalability and autonomy** and pays with **network latency, partial failure, data consistency and operational cost**. Start monolithically until a characteristic *forces* distribution.

> [!info] Next
> The first and most common style → [[09 - Layered Architecture Style]].

---

**Prev:** [[07 - Architecture Characteristics Types]] · **Index:** [[00 - Index]] · **Next:** [[09 - Layered Architecture Style]]

#architecture/styles
