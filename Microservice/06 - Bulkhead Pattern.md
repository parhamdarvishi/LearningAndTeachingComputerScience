---
title: Bulkhead Pattern
chapter: 6
section: Resilience Patterns
tags:
  - microservices
  - resilience
  - patterns
created: 2026-11-15
---

> [!abstract] Chapter 06 — Resilience Patterns
> Isolate resources into **separate pools**, so that an overload in one part of the system **cannot sink the whole ship**.

# 06 — Bulkhead Pattern

## The pattern

> [!quote] Bulkhead Pattern
> The Bulkhead pattern is an **architectural design principle** used in APIs and microservices to **isolate system components into separate pools of resources**. This prevents a failure or overload in one part of the system from causing a **cascading failure** that brings down the entire application, improving overall **resilience**. The name is inspired by the **watertight compartments**, or bulkheads, of a ship's hull, which contain flooding to a single section and prevent the vessel from sinking.

> This pattern is one of the **design patterns for system stability**.

## The concept, from ships to software

> [!info] Bulkhead concept
> On a ship, the hull is divided into **separate sections**, sealed from one another by **watertight metal walls** (bulkheads). If the hull is breached in one place:

- **only that compartment floods**,
- water **does not spread** to the other compartments,
- the **ship does not sink**.

Translated to software: one feature, tenant or client that burns all its resources exhausts **its own pool** and nothing else.

```text
   Ship (no bulkheads)                Ship (with bulkheads)
 ┌─────────────────────┐          ┌────┬────┬────┬────┐
 │ ███████████████████ │          │ ██ │    │    │    │  ◄ one breach floods
 │ ███ whole hull ███  │   ───►   ├────┼────┼────┼────┤    one compartment only
 │ ███████████████████ │          │    │    │    │    │
 └─────────────────────┘          └────┴────┴────┴────┘
        sinks                            stays afloat
```

## Partitions in a bulkhead

> [!example] What a partition looks like in practice
> - a **separate thread pool** per service,
> - a **separate connection pool** per important client,
> - a **separate database** per important tenant,
> - a separate **Kubernetes namespace**,
> - a separate **rate limit** per client.

| Partition | Isolates against | Typical blast radius without it |
| --------- | ---------------- | ------------------------------- |
| **Thread pool** per service | One slow dependency consuming every worker thread | The whole service stops responding |
| **Connection pool** per client | One noisy caller holding all DB connections | Everyone gets `timeout` |
| **Database** per tenant | One tenant's heavy query / lock escalation | All tenants degraded |
| **Kubernetes namespace** | Resource limits, quotas and noisy neighbours | One team starves another |
| **Rate limit** per client | Abuse and traffic spikes from a single caller | A single client DoSes your backend |

> [!important] The sizing trade-off
> Every partition **reserves** capacity, so partitions must be small enough to isolate and large enough to be useful. A thread pool of 2 in front of a slow dependency does not protect the system — it just makes that dependency permanently unavailable.

> [!tip] Bulkhead vs Circuit Breaker
> The **Bulkhead** limits how much damage a component can do **while it is failing**. The **Circuit Breaker** ([[07 - Circuit Breaker]]) stops calling it **once it has failed**. Production systems normally need both: bulkheads to contain, breakers to give up quickly.

> [!warning] Bulkheads behind a shared quota
> If all partitions ultimately share one hidden shared resource — one connection pool, one scheduler, one CPU limit — the bulkhead is decoration. Isolation only works while the resource you split is actually the bottleneck.

---

**Prev:** [[05 - Strangler Pattern]] · **Index:** [[00 - Index]] · **Next:** [[07 - Circuit Breaker]]

#microservices/resilience
