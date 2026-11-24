---
title: Architectural Styles - Monolith, Microservices, Serverless
chapter: 4
section: Foundations
tags:
  - system-design
  - foundations
  - architecture-style
created: 2026-11-15
---

> [!abstract] Chapter 4 — Foundations
> The same requirements can be met by a **monolith**, by **microservices** or by **serverless** functions. The styles differ in **deployment units**, in **failure boundaries** and in **who pays for idle capacity** — not in how good the code is. This chapter keeps the high-level comparison plus the architecture-style catalogue from the material.

# 4 — Architectural Styles

## The three default choices

| Aspect | Monolith | Microservices | Serverless |
| ------ | -------- | ------------- | ---------- |
| **Deployment unit** | One artefact | One per service | One per function |
| **Communication** | In-process calls | Network (sync or async) | Events / HTTP triggers |
| **Scaling** | Replicate the whole app | Scale the hot service only | Scale per invocation |
| **Failure boundary** | Whole app | One service (with circuit breakers) | One invocation |
| **Data** | One shared database | Database per service | Managed / per function state |
| **Operational cost** | Low | High (platform, tracing, contracts) | Low ops, variable runtime cost |
| **Best fit** | Small teams, early products, unclear boundaries | Large domains, independent teams | Spiky / event-driven / glue workloads |

> [!quote] The rule of thumb
> **Start with a modular monolith** and split a module into a service only when the module needs an **independent scaling profile**, an **independent release cadence** or an **independent failure/ownership boundary**.

> [!warning] Distributed monolith
> Splitting code into services while keeping **shared tables**, **synchronous call chains** and **lock-step deployments** buys all the cost of microservices and none of the benefit.

## Client–server and the 3-tier baseline

Before any style choice, the baseline shape of almost every web system is:

```text
[ client ] ──HTTP──► [ presentation tier ] ──► [ application tier ] ──► [ data tier ]
 browser / mobile      web server, CDN          business logic, APIs        DB, cache, object storage
```

> [!info] Detail
> The tiers, the physical vs. logical distinction and the N-tier question are covered in [[05 - Client-Server and 3-Tier Architecture]].

## Architecture style catalogue

> [!info] Definition
> An **architecture style** describes the **topology** and the **assumed / default architecture characteristics** — both the **beneficial** and the **detrimental** ones.

### Monolithic (single deployment)

| Style | Shape |
| ----- | ----- |
| **Layered** | Presentation → business → persistence → database, strict layer isolation |
| **Pipeline** | Producers → pipes → filters → consumers |
| **Microkernel** | Core system + plug-in components |

### Distributed

| Style | Shape |
| ----- | ----- |
| **Event-driven (EDA)** | Producers emit events, consumers react, brokers in the middle |
| **Space-based** | Processing units + in-memory data grid + replication |
| **Service-oriented (SOA)** | Coarse-grained, orchestrated services, middleware |
| **Microservices** | Small independently deployable services, database per service |

> [!tip] Mapping to the rest of this vault
> - Styles and their characteristics → **[[00 - Index|Architecture]]** folder (`08 – 14`).
> - Service design, sagas, orchestration vs. choreography → **[[00 - Index|Architecture]]** `28 – 33`.
> - Clean-shaped layering inside a service → **[[00 - Index|Clean Architecture]]**.
> - Service-to-service contracts → **[[00 - Index|ASP.net Core gRPC]]**.

> [!info] Next
> The most common baseline topology in detail → [[05 - Client-Server and 3-Tier Architecture]].

---

**Index:** [[00 - Index]] · **Prev:** [[03 - Key Principles of System Design]] · **Next:** [[05 - Client-Server and 3-Tier Architecture]]

#system-design/foundations
