---
title: Bounded Context (Part 1)
chapter: 16
section: Bounded Context
tags:
  - ddd
  - bounded-context
  - problem-space
  - solution-space
created: 2026-11-14
---

> [!abstract] Chapter 16 — Bounded Context
> **Subdomains live in the problem space; Bounded Contexts live in the solution space.** The mapping between the two is **not one-to-one** — and a Bounded Context is an autonomous unit with its own team, source, architecture and language.

# 16 — Bounded Context (Part 1)

## Problem space vs solution space

> [!info] The two worlds
> - In the **Problem Space** we identify the parts that belong to the **Subdomains**.
> - In the **Solution Space** — once we want to offer a solution — we meet the concept of the **Bounded Context**.

```text
 ┌──────────────── Problem space ────────────────┐
 │  Business Domain                              │
 │    ├── Subdomain A   (Core)                   │
 │    ├── Subdomain B   (Supporting)             │
 │    └── Subdomain C   (Generic)                │
 └───────────────────┬───────────────────────────┘
                     │  design (NOT 1:1)
 ┌───────────────────▼─── Solution space ────────┐
 │  Bounded Context 1   Bounded Context 2   ...  │
 └───────────────────────────────────────────────┘
```

## The three rules

> [!important] Rules of Bounded Context
> - **There is no one-to-one correspondence** between subdomains and bounded contexts. It *may* happen that they match one-to-one — but that is a coincidence, not a rule.
> - **A BC is an autonomous unit** with **its own team, source code, architecture and language**.
> - A BC **can** be broken into smaller parts (services) — but experience shows that this makes **support and maintenance harder**.

| Misconception | Reality |
| ------------- | ------- |
| One subdomain = one bounded context | Often true, never guaranteed |
| One bounded context = one deployable service | Optional — a BC may be a module or several services |
| A BC is a folder in the solution | A BC is a **boundary of meaning**; folders are just one way to represent it |
| Splitting a BC into services is progress | Usually it converts one understandable model into several coupled ones |

> [!warning] Splitting costs
> Every split creates a **contract** — and every contract must be versioned, tested, documented and kept in sync. If two parts of the model change together, they belong in the same Bounded Context, whatever the deployment diagram says.

## The real test of a boundary

> [!tip] The question that reveals a Bounded Context
> *"Does this word still mean the same thing on the other side of the line?"*
> If **yes**, the line is probably not a real boundary. If **no**, you have found one — see [[20 - Bounded Context vs Subdomain]].

## Consequences for the team

Since a BC is autonomous, the **team** is part of the boundary:

| Aspect | Owned by the BC |
| ------ | --------------- |
| Vocabulary | Its own Ubiquitous Language ([[14 - Ubiquitous Language]]) |
| Model | Its own entities, aggregates, value objects |
| Data | Its own storage; no shared tables with another BC |
| Deployment | Independent, if it is implemented as a service |
| Architecture | Chosen per context — they need not match |

> [!info] Next
> The full definition, criteria and Martin Fowler's view follow in [[17 - Bounded Context (Definition)]].

---

**Prev:** [[15 - What is a Model]] · **Index:** [[00 - Index]] · **Next:** [[17 - Bounded Context (Definition)]]
