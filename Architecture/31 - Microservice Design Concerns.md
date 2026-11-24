---
title: Microservice Design Concerns
chapter: 31
section: Microservices
tags:
  - architecture
  - microservices
  - data-isolation
  - api-layer
  - sidecar
created: 2026-11-15
---

> [!abstract] Chapter 31 — Microservices
> Three design concerns of microservices: **data isolation** (each service owns its data — no shared database), the **API layer** (optional, not part of the services' identity) and **operational reuse** (monitoring, logging — solved with a **sidecar** rather than a shared service).

# 31 — Microservice Design Concerns

## Data isolation

> [!important] Definition
> In previous architectures we had **one database**. In microservices, **ownership of data** belongs to the service: the data is **not spread around** — **each service's data is its own**.

```text
   Layered / service-based           Microservices
   ──────────────────────            ─────────────
   ┌───────┐ ┌───────┐                ┌───────┐ ┌───────┐
   │ Svc A │ │ Svc B │                │ Svc A │ │ Svc B │
   └───┬───┘ └───┬───┘                └───┬───┘ └───┬───┘
       └────┬────┘                        │         │
       ┌────▼────┐                    ┌───▼──┐  ┌───▼──┐
       │ Shared  │                    │ DB A │  │ DB B │
       │   DB    │                    └──────┘  └──────┘
       └─────────┘                     (owned)   (owned)
```

| Rule | Consequence |
| ---- | ----------- |
| One owner per dataset | No schema coordination across teams |
| Access through the service's API / events | The database is a private implementation detail |
| No cross-service joins | Reporting needs projections → [[27 - CQRS and MediatR]] |

> [!warning] The hard part
> Data isolation makes **transactions across services impossible** — which is exactly why sagas exist → [[33 - Resilience, Service Discovery and Scaling]].

## API Layer

> [!info] Definition
> This is an **optional** item — it may or may not exist, and it is **not part of the core identity** of the microservice architecture.
>
> *Can we have a **micro-frontend**?* That is **possible** — but it is **optional** as well.

| Concern | Optional? | Note |
| ------- | --------- | ---- |
| Service APIs | **No** | Each service must expose a contract |
| **API layer / gateway** | **Yes** | Routing, aggregation, cross-cutting concerns |
| **Micro-frontend** | **Yes** | Independent UI per team |

> [!tip] Optional means *decided*, not *ignored*
> If you add an API layer, record **why** (aggregation? auth? rate limiting?) in a decision record — otherwise it becomes a second monolith → [[30 - Good Decision Attributes]].

## Operational Reuse

> [!quote] The question
> We have a set of operations that must be reused — **monitoring**, **logging** and the like. *Is it correct to have a **shared process or service** for this type of requirement?*

> [!warning] Why not a shared service
> If you depend on another **service** for this, you become **dependent on that service** — and a connection or transaction has to be made to it as well. That is exactly the **distributed** space we were trying to avoid.

> [!success] The answer — SideCar pattern
> The **Sidecar pattern** is the middle ground here: the operation is implemented **alongside** the service, in the same **deployment** unit (same pod / host), so it shares the lifecycle without creating a runtime dependency on a remote service.

```text
   ┌───────────── Pod / deployment unit ─────────────┐
   │  ┌──────────────┐        ┌──────────────────┐  │
   │  │ App container│───────►│ Sidecar: logging │  │
   │  │  (service)   │        │ monitoring, proxy│  │
   │  └──────────────┘        └──────────────────┘  │
   └──────────────────────────────────────────────────┘
          no remote service dependency
```

| Approach | Coupling | Verdict |
| -------- | -------- | ------- |
| Shared central service | Runtime dependency | ❌ reintroduces the distributed problem |
| Copy-paste in every service | Duplication | ❌ drift |
| **Sidecar** | Deployment-level only | ✅ shared implementation, zero runtime dependency |

> [!example] Where you already see it
> Service meshes (sidecar proxies), log shippers, metrics exporters, TLS terminators.

> [!info] Next
> Who coordinates the flow → [[32 - Orchestration vs Choreography]].

---

**Prev:** [[30 - Good Decision Attributes]] · **Index:** [[00 - Index]] · **Next:** [[32 - Orchestration vs Choreography]]

#architecture/microservices
