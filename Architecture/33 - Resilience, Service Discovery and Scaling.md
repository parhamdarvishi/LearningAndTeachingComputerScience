---
title: Resilience, Service Discovery and Scaling
chapter: 33
section: Microservices
tags:
  - architecture
  - microservices
  - sagas
  - circuit-breaker
  - service-discovery
  - scalability
  - elasticity
created: 2026-11-15
---

> [!abstract] Chapter 33 — Microservices
> The final set of distributed-system concerns: **transactions and sagas** (never span transactions between service calls — commit **local** transactions instead), the **fallacies** *"the network is reliable"* and *"latency is zero"* (**retries**, **circuit breakers**, **Polly**, **SLA**), **service discovery** through **DNS**, and the difference between **scalability** and **elasticity**.

# 33 — Resilience, Service Discovery and Scaling

## Transaction and Saga

> [!important] Transactions must be isolated
> Transactions must be **isolated** — but across services you cannot have a single ACID transaction.

> [!warning] The recommendation
> **Avoid transactions between your transactions wherever possible.** If you are forced to do it, **think about your granularity** (the *granularity* of your service boundaries).

> [!info] The saga rule
> In a **saga**, **each party commits its own local transaction**.

```text
   Order saga (each step = local transaction)
   ──────────────────────────────────────────
   1. Order    ── create order       ✔ committed
   2. Payment  ── charge card        ✔ committed
   3. Stock    ── reserve items      ✘ failed
                 └── compensation: refund payment  (reverse 2)
                 └── compensation: cancel order    (reverse 1)
```

| Concept | Meaning |
| ------- | ------- |
| **Local transaction** | One service, one database, ACID |
| **Saga** | A sequence of local transactions + **compensating** actions |
| **Granularity** | Bigger services = fewer cross-service steps |

> [!tip] Saga + choreography or orchestration
> A saga can be **orchestrated** (a saga orchestrator owns the steps) or **choreographed** (events drive the steps) → [[32 - Orchestration vs Choreography]].

## The network is reliable fallacy

> [!danger] Fallacy: The Network is Reliable!
> In the simplest case we just want a **REST** connection between two services.

| Pattern | Problem it solves |
| ------- | ----------------- |
| **Retry** | *What if the service is simply down?* Re-attempt the operation. |
| **Circuit Breaker** | *What if the service is down and we must not keep waiting?* Stop calling it. |
| **SLA** | We have an **X-second** budget in which to answer — and must keep it. |

> [!example] With Polly
> **Retry** and **Circuit Breaker** are implemented with the **Polly** package in .NET — retry policies, circuit-breaker policies and timeout policies composed into a pipeline.

## Circuit Breaker Pattern States

```text
        ┌──────────┐   failures exceed threshold   ┌───────────┐
        │  CLOSED  │ ─────────────────────────────►│   OPEN    │
        │ (normal) │                               │ (fast-fail)│
        └────▲─────┘                               └─────┬─────┘
             │ success                                   │ after timeout
        ┌────┴───────┐   trial call fails          ┌─────▼─────┐
        │ HALF-OPEN  │◄────────────────────────────│           │
        │ (probe)    │─────────────► OPEN          └───────────┘
        └────────────┘   trial call succeeds
              │
              └────────────► CLOSED
```

| State | Behaviour |
| ----- | --------- |
| **Closed** | Calls flow normally; failures are counted. |
| **Open** | Calls fail **immediately** — no waiting, resources preserved. |
| **Half-open** | A trial call decides: back to *closed* or back to *open*. |

## Latency is zero fallacy

> [!danger] Fallacy: Latency is zero
> Is that true? When we have a service call, **some time passes** for the call — and when **two services** are involved, do we know that time?
>
> Is **knowing** it useful? **Yes** — because in a **chain** of calls it is very important to know it.

> [!example] Why the average misleads
> If `A → B → C` and each call takes 100 ms on average, the chain costs ~200 ms for the median user — but the **p95** can be 1 s. The end-user SLA must be computed over the **whole chain**, not per hop.

## What is Service Discovery?

> [!important] Definition
> Service discovery is how a service finds the current **IP address and port** of another service in a **dynamic server-side environment**.

```text
   Service ──► DNS / registry ──► name → current IP:port ──► endpoint
              (like a database record: domain name + IP)
```

> [!info] The analogy from the source
> It is like a **database** where we have a **record of the domain name and an IP** — and we reach a **server**. In a dynamic environment the instance behind the name changes constantly, so the lookup must be dynamic too.

## Scalability vs Elasticity

| | **Scalability** | **Elasticity** |
| --- | --------------- | -------------- |
| Meaning | Capacity can **grow** with load | Capacity **grows and shrinks automatically** with load |
| Direction | One-way, long-term | Two-way, near real-time |
| Cost | Pay for peak | Pay for actual usage |

> [!note] Closing note
> This note ends the material. Everything before it — styles, characteristics, decisions, microservice design — exists so that these distributed mechanisms (sagas, circuit breakers, discovery, elasticity) are **chosen deliberately**, not copied from a template.

---

**Prev:** [[32 - Orchestration vs Choreography]] · **Index:** [[00 - Index]]

#architecture/distributed
