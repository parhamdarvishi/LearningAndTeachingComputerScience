---
title: Key Principles of System Design
chapter: 3
section: Foundations
tags:
  - system-design
  - foundations
  - principles
created: 2026-11-15
---

> [!abstract] Chapter 3 — Foundations
> Five principles carry almost every design conversation: **scalability** (grow without redesign), **availability** (the service answers), **reliability** (the answer is right), **maintainability** (the team can still change it), and **fault tolerance** (a broken part does not break the system). They are *related*, but they are **not synonyms** — and they are constantly traded against each other.

# 3 — Key Principles of System Design

## The five principles

| Principle | Question it answers | Measured as | Typical lever |
| --------- | ------------------- | ----------- | ------------- |
| **Scalability** | Can it handle more load? | throughput ↑ with resources ↑ | horizontal scaling, sharding, caching, async |
| **Availability** | Does it answer *at all*? | `uptime %` (99.9 %, 99.99 %) | redundancy, failover, health checks |
| **Reliability** | Is the answer *correct*? | error rate, data loss, MTBF | replication, transactions, idempotency |
| **Maintainability** | Can we keep changing it? | lead time, change failure rate | modularity, clear boundaries, tests |
| **Fault tolerance** | Does one failure stay one failure? | blast radius | isolation, bulkheads, circuit breakers |

## Scalability

> [!info] Definition
> The ability of a system to handle **growth** — in users, requests, data or tenants — **without a redesign**.

- **Vertical (scale up)** — a bigger machine. Simple, but bounded by hardware price and size.
- **Horizontal (scale out)** — more machines. Requires statelessness, load balancing and data partitioning.

> [!warning] Scaling the wrong thing
> Making the **application** tier horizontally scalable while the **database** stays a single box just moves the bottleneck. Full detail: [[40 - Scaling - Vertical and Horizontal]].

## Availability

> [!info] Definition
> The proportion of time the system is **able to serve requests** — the promise that a request gets a response.

| Target | Downtime per year | Downtime per month |
| ------ | ----------------- | ------------------ |
| 99 % | ≈ 3.65 days | ≈ 7.2 hours |
| 99.9 % | ≈ 8.77 hours | ≈ 43.8 minutes |
| 99.99 % | ≈ 52.6 minutes | ≈ 4.4 minutes |
| 99.999 % | ≈ 5.26 minutes | ≈ 26 seconds |

Availability is designed with **redundancy** (no single point of failure), **failover** (automatic promotion of a standby) and **degradation** (a smaller feature set instead of an outage).

## Reliability

> [!info] Definition
> The probability that the system performs its function **correctly** for a given period — no wrong answers, no lost writes, no silent corruption.

Availability and reliability are independent: a system can be **available but unreliable** (it answers, quickly, with the wrong balance) or **reliable but unavailable** (the data is safe, the service is down). Consistency guarantees live here — see [[13 - CAP Theorem and Consistency Models]].

## Maintainability

> [!info] Definition
> The cost of **understanding and changing** the system: modular boundaries, documentation, testability, observability and deploy ability.

Maintainability is what keeps the other four achievable after year one. It is the reason for the `-ilities` catalogue in [[29 - Architecture Characteristics]] and for the modularity discussion in the Architecture notes.

## Fault tolerance

> [!info] Definition
> The ability to **continue operating** when a component fails, and to recover gracefully rather than catastrophically.

- **Redundancy** — the same data or function exists in more than one place.
- **Graceful degradation** — serve a reduced experience instead of nothing.
- **Detection** — health checks, timeouts, heartbeats.
- **Automatic handling** — circuit breakers, retries with backoff, fallback.

> [!important] Fault vs. failure
> A **fault** is a defect or a dead node. A **failure** is the user-visible loss of service. Fault tolerance is the discipline of stopping the first from becoming the second — the whole subject of [[43 - Cracks Propagate]].

## How the five interact

```text
                 scalability
                     │  more machines
                     ▼
   availability ◄── redundancy ──► fault tolerance
        │                              │
        │ answers                      │ isolates
        ▼                              ▼
    reliability  ◄─── correctness ─── data (consistency)
        │
        ▼
   maintainability  ── keeps all of the above affordable over years
```

> [!question] Interview framing
> *“Which two of these does your design optimise for, and what did you give up?”* — that sentence is a better answer than a list of buzzwords. A design that claims all five is usually undocumented in all five.

> [!info] Next
> The structural choices that produce these qualities → [[04 - Architectural Styles - Monolith, Microservices, Serverless]].

---

**Index:** [[00 - Index]] · **Prev:** [[02 - Why System Design Matters]] · **Next:** [[04 - Architectural Styles - Monolith, Microservices, Serverless]]

#system-design/foundations
