---
title: Laws of Software Architecture
chapter: 16
section: The Architect Role
tags:
  - architecture
  - laws
  - trade-offs
created: 2026-11-15
---

> [!abstract] Chapter 16 — The Architect Role
> **First Law:** Everything in software architecture is a **trade-off**. **Second Law:** **Why** is more important than **how**. Don't try to find the *best* design — strive for the **least worst combination of trade-offs**.

# 16 — Laws of Software Architecture

## The two laws

> [!important] The laws
> **First Law:** Everything in software architecture is a **trade-off**.
> **Second Law:** **Why** is more important than **how**.

## First law — everything is a trade-off

> [!quote] From the source
> Don't try to find **the best design** in software architecture; instead, strive for the **least worst combination of trade-offs**.

| Choice | You gain | You pay |
| ------ | -------- | ------- |
| Microservices | Independent deploys, scale | Network latency, ops cost |
| Shared database | Simple queries, consistency | Coupling, schema coordination |
| Synchronous calls | Simple to reason about | Availability chain (**[[33 - Resilience, Service Discovery and Scaling]]**) |
| Async messaging | Decoupling, performance | Eventual consistency, harder debugging |

> [!tip] No "best" style
> Any statement of the form *"X is better than Y"* is incomplete. The complete statement is *"X is better than Y **for these characteristics**, and worse **for those**"* — see [[08 - Architecture Style Catalog]].

## Second law — why over how

Recording **how** something was built is easy; recording **why** it was built that way is what saves the next team. This is the whole reason decision records exist:

> [!example] A decision record
> **Context:** the reporting service needs current order data.
> **Alternatives:** shared database view · sync REST call · domain event subscription.
> **Choice:** domain event subscription (async).
> **Impact:** eventual consistency in reports; no runtime coupling to the orders service.

Full schema → [[30 - Good Decision Attributes]].

> [!info] Next
> The one thing every architecture serves → [[17 - The Importance of Data in Architecture]].

---

**Prev:** [[15 - Expectations of an Architect]] · **Index:** [[00 - Index]] · **Next:** [[17 - The Importance of Data in Architecture]]

#architecture/laws
