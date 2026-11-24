---
title: Monolithic vs Microservice Deployment
chapter: 14
section: Deployment & Distributed Concerns
tags:
  - microservices
  - deployment
  - architecture
created: 2026-11-15
---

> [!abstract] Chapter 14 — Deployment & Distributed Concerns
> The difference is not only *how you package* the code — it is **what a release means** and **how you scale**.

# 14 — Monolithic vs Microservice Deployment

## The two approaches

> [!info] Monolithic deployment approach
> A traditional application has **most of its functionality within a few processes**, componentized with **layers and libraries**. It **scales by cloning the app** on multiple servers / VMs.

> [!info] Microservices application approach
> A microservice application **segregates functionality into separate smaller services**. It **scales out by deploying each service independently**, with multiple instances across servers / VMs.

```text
          Monolith (clone the whole app)        Microservices (scale per service)
        ┌───────────────────────────────┐    ┌──────────┐ ┌──────────┐ ┌──────────┐
        │        App instance           │    │ Orders   │ │ Orders   │ │ Search   │
        │  UI │ Orders │ Search │ Bill  │    │ svc ×2   │ │ svc ×2   │ │ svc ×8   │
        │      one process, one image   │    │          │ └──────────┘ └──────────┘
        └───────────────────────────────┘    └──────────┘
         Scale out = N copies of everything  Scale out = more copies of the hot service
```

## Side by side

| Dimension | Monolithic deployment | Microservice deployment |
| --------- | --------------------- | ----------------------- |
| **Packaging** | One process, layers and libraries | Many small processes, each a deployable service |
| **Scaling** | Clone the app on more servers / VMs | Deploy more instances of the one service that needs it |
| **Release unit** | The whole application | One service |
| **Blast radius of a bad release** | Everything | One capability (if isolation is real) |
| **Deployment machinery** | Simple: copy and restart | Needs an orchestrator, service discovery, health checks, pipelines |
| **Freshness of dependencies** | All libraries version together | Each service upgrades on its own schedule |
| **Granularity** | Coarse | Fine-grained — with a higher operational *density* cost |

> [!important] The density trade-off
> Fine-grained services give you **independent scaling and deployment**, but they also mean **many more processes to run, monitor, secure and pay for**. Microservices are an **operational investment** that only pays back when independent deployment and targeted scaling are genuinely blocked in the monolith.

> [!warning] "Microservices" with one pipeline
> If all services are always released together, in lockstep, from one pipeline and one shared database, you have **monolithic deployment with network calls in the middle**. The deployment model, not the folder layout, decides which one you built.

> [!tip] Where Docker and an orchestrator fit
> Containers solve packaging — everything the service needs is inside the image. **Clustering / orchestration** (Kubernetes, Docker Swarm, Azure Container Apps) solves the rest: scheduling, scaling, health checks, service discovery and rolling upgrades. See [[17 - Inter-Service Communication]] and the Docker folder.

---

**Prev:** [[13 - Data Integration]] · **Index:** [[00 - Index]] · **Next:** [[15 - Sharding and Correlation ID]]

#microservices/deployment
