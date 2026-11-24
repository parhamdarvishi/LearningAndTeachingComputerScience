---
title: Architecture Decisions
chapter: 2
section: Foundations
tags:
  - architecture
  - foundations
  - architecture-decision
  - design-principles
created: 2026-11-15
---

> [!abstract] Chapter 2 — Foundations
> **Architecture decisions** define the **rules** for how a system should be constructed. They are constraints the whole team must respect — for example *"only the business and services layer can access the persistence layer"*. **Design principles** are softer: they are *guidelines*, not laws.

# 2 — Architecture Decisions

## The definition

> [!important] Definition
> The next factor that defines software architecture is **architecture decisions**. Architecture decisions define the **rules for how a system should be constructed**.

```text
        ┌───────────────┐   ┌───────────────┐   ┌───────────────┐
        │ Presentation  │   │  Business /   │   │  Persistence  │
        │   Layer       │   │ Service Layer │   │    Layer      │
        └───────────────┘   └───────┬───────┘   └───────▲───────┘
                                    │                   │
                                    └───────────────────┘
              ✔ Only the business and services layer can access
                the persistence layer
```

> [!quote] The rule, verbatim from the source
> **Only the business and services layer can access the persistence layer.**

The presentation layer may **not** talk to the database directly — it must go through the business/service layer. This single sentence is an architecture decision: it constrains every future component, every developer and every pull request.

## Decisions vs principles

| Aspect | Architecture decision | Design principle |
| ------ | --------------------- | ---------------- |
| Nature | A **rule** — must / must not | A **guideline** — whenever possible |
| Owner | The architect | The architect, applied by the team |
| Example | *Only the business layer touches persistence.* | *Leverage async messaging between services to increase performance.* |
| If broken | The architecture is violated | A trade-off is documented |

> [!example] A principle, not a decision
> *"Whenever possible, leverage async messaging between services to increase performance."*
> The words **whenever possible** make it a **principle**: an async call is preferred, but a synchronous one is allowed when justified.

## Why they matter

> [!tip] Decisions are cheap to write and expensive to skip
> A one-line rule prevents months of *"who decided we can query the database from the controller?"* conversations. Write the rule down early, and record the **context**, the **alternatives** and the **impact** — see [[30 - Good Decision Attributes]].

> [!warning] Too many decisions
> Every decision removes freedom. Keep the list short and make each entry genuinely **architectural** — component boundaries, data ownership, communication style, deployment constraints — not framework trivia.

> [!info] Next
> Decisions do not happen in a vacuum: the architect needs a specific mindset to find them → [[03 - Architectural Thinking]].

---

**Prev:** [[01 - What is Software Architecture]] · **Index:** [[00 - Index]] · **Next:** [[03 - Architectural Thinking]]

#architecture/foundations
