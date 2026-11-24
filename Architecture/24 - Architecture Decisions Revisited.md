---
title: Architecture Decisions Revisited
chapter: 24
section: History and Evolution
tags:
  - architecture
  - architecture-decision
  - design-principles
  - trade-offs
created: 2026-11-15
---

> [!abstract] Chapter 24 — History and Evolution
> Architecture is a **set of trade-offs**. You cannot force every team to implement every rule — you write the rules, but it is the architect who decides **how much** is enforced, in proportion to the team. Then the **technical team** arrives with **design principles** that show *how* a characteristic will really be achieved.

# 24 — Architecture Decisions Revisited

## Trade-offs, not absolutes

> [!quote] From the source
> As an architect you are **not obliged to implement every single item** — that is a series of **trade-offs**. You can write the rules and the laws, but in general it is the architect who decides the proportion relative to the team.

| Situation | Reasonable stance |
| --------- | ----------------- |
| Large, experienced teams | Enforce rules through automated fitness functions |
| Small or junior teams | Fewer rules, more coaching |
| Legacy constraints | Accept documented variances → [[14 - Asynchronous Capabilities and Variance]] |

## Where design principles fit

> [!quote] From the source
> Now suppose you choose an architecture for a given characteristic. **How do you show that this characteristic will be implemented correctly and completely?**
>
> This is where the **technical team** arrives with **design principles** that **guarantee reaching that characteristic**. For example: microservice architecture with **performance** in mind — the team shows how it will be achieved.

```text
   Architect:  "This system must be performant."      ← characteristic
        │
        ▼
   Team:       "Here is how we guarantee it:"          ← design principles
               • async messaging between services
               • local caches, no chatty calls
               • p95 < 200 ms measured in CI
```

> [!important] Division of labour
> The architect states **what must be true**; the technical team states **how it will be kept true**, using design principles. Neither can do the other's half.

> [!info] Next
> How the layered style evolved to support interfaces and adapters → [[25 - Layered Architecture Revisited]].

---

**Prev:** [[23 - Architecture Characteristics Revisited]] · **Index:** [[00 - Index]] · **Next:** [[25 - Layered Architecture Revisited]]

#architecture/decisions
