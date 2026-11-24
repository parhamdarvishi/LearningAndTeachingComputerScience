---
title: Service-Oriented Architecture
chapter: 16
section: Deployment & Distributed Concerns
tags:
  - microservices
  - soa
  - architecture
created: 2026-11-15
---

> [!abstract] Chapter 16 — Deployment & Distributed Concerns
> SOA is the ancestor: structure the application by **decomposing it into multiple services** — usually HTTP — classified as **subsystems or tiers**. Containers fixed its deployment problem; scaling it still needed an orchestrator.

# 16 — Service-Oriented Architecture

## Definition

> [!quote] SOA
> SOA means that you structure your application by **decomposing it into multiple services** — most commonly as **HTTP services** — that can be classified as different types, such as **subsystems** or **tiers**. Those services can now be deployed as **Docker containers**, which solves the deployment problem, because **all the dependencies are included in the container image**.

However, when you need to **scale up SOA applications**, you might face **scalability and availability challenges** if you are deploying on **single Docker hosts**. That is where **Docker clustering software or an orchestrator** helps — as described in the deployment approaches for microservices.

```text
   SOA with one Docker host                SOA with a cluster / orchestrator
 ┌──────────────────────────────┐        ┌────────────────────────────────────┐
 │ Docker host                  │        │ Cluster (Kubernetes / Swarm …)      │
 │  ┌────────┐ ┌────────┐       │  ───►  │  service A × N   service B × M      │
 │  │ svc A  │ │ svc B  │       │        │  + scheduling, health checks,       │
 │  │ 1 inst │ │ 1 inst │       │        │    service discovery, rolling I/O   │
 │  └────────┘ └────────┘       │        └────────────────────────────────────┘
 └──────────────────────────────┘         scale out across hosts, survive a host
   single point of failure, hard to scale
```

## SOA vs microservices

| Aspect | SOA | Microservices |
| ------ | --- | ------------- |
| **Origin** | Enterprise integration era | Cloud-native, post-container era |
| **Granularity** | Coarse: subsystems / tiers, often with an ESB | Fine: one business capability per service |
| **Communication** | Heavy protocols and middleware (SOAP, WS-*, ESB) | Lightweight: HTTP/REST, gRPC, messaging |
| **Data** | Frequently a shared enterprise database | Database per service |
| **Governance** | Centralised, platform team | Decentralised, team autonomy |
| **Deployment** | Shared application servers | One pipeline per service, containers |
| **Relationship** | The **parent idea** | A **specialisation** of the same idea — plus stricter boundaries and automation |

> [!important] The shared idea
> Both say: **decompose the application into services**. The difference is *how coarse*, *how coupled* and *how automated*. Microservices did not invent service orientation; it added **smaller boundaries, independent data and independent deployment**.

> [!warning] The lesson SOA leaves behind
> A centralised bus or a shared database between services re-creates the monolith behind an integration layer. If every service must pass through one component to talk, that component is now your availability ceiling — see [[07 - Circuit Breaker]] and [[06 - Bulkhead Pattern]].

> [!tip] Practical takeaway
> Containerisation solved **packaging** (see [[12 - Web API Service Concerns]]); orchestration solved **scale and availability**. If you are running several services on a single Docker host, you have SOA on a laptop: one restart takes everything down.

---

**Prev:** [[15 - Sharding and Correlation ID]] · **Index:** [[00 - Index]] · **Next:** [[17 - Inter-Service Communication]]

#microservices/soa
