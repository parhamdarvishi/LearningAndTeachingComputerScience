---
title: What is Clean Architecture
chapter: 1
section: Foundations
tags:
  - clean-architecture
  - architecture-pattern
  - architecture-style
  - layers
created: 2026-11-14
---

> [!abstract] Chapter 1 — Foundations
> **Pattern** (problem + context → solution) versus **style** (a structure you apply). **Clean Architecture** is a **layered architecture** that splits the project into four layers — **Domain**, **Application**, **Infrastructure**, **Presentation** — and the pattern goes further than that: it is a *style* as much as a *pattern*.

# 1 — What is Clean Architecture

## Pattern vs Style

Two words are used almost interchangeably in the material, but they answer different questions:

| Term | Formula | Question it answers | Example |
| ---- | ------- | ------------------- | ------- |
| **Architecture Pattern** | `{ problem, context } → architecture approach` | *I hit a specific problem in this context — what is the solution?* | CQRS, Repository, Unit of Work |
| **Architecture Style** | `architecture structure` | *How is the whole project shaped?* | Layered, Clean, Hexagonal, Vertical-Slice |

> [!quote] The pattern, in one sentence
> We ran into a specific problem in a certain space and started looking for a solution. On that road we use a **pattern** to solve it in that area.
>
> **Clean Architecture** may go **beyond a pattern** in places — but in the end it is still an **architecture approach**: it tells you how the solution is *structured*, not just which class to write.

> [!tip] Practical reading
> Use it as a **pattern** when you ask *"how do I keep the database out of my business rules?"*.
> Use it as a **style** when you ask *"how should the four projects of this solution depend on each other?"*.
> Clean Architecture answers both, which is why the material keeps the two words side by side.

## The layered architecture

> [!important] Definition
> **Clean Architecture** is a **layered architecture** that splits the project into four layers:
> **● Domain · ● Application · ● Infrastructure · ● Presentation**

```text
        ┌───────────────────────────────────────────────┐
        │  Presentation   (UI / Web API)                │  ← entry point
        ├───────────────────────────────────────────────┤
        │  Infrastructure (EF Core, e-mail, queues)     │  ← adapters
        ├───────────────────────────────────────────────┤
        │  Application    (use cases, contracts)        │  ← orchestration
        ├───────────────────────────────────────────────┤
        │  Domain         (entities, value objects,     │  ← the core,
        │                  aggregates, rules)           │    no dependencies
        └───────────────────────────────────────────────┘
```

The next chapter describes each layer in detail: [[02 - The Four Layers]].

> [!info] The full picture
> The original diagram of the material — *The Clean Architecture, Controllers, Use Cases, Enterprise Business Rules, Application Business Rules, Interface Adapters, Frameworks & Drivers, Input Port, Use Case* — is reproduced in [[02 - The Four Layers#The classic Uncle Bob diagram]].

> [!info] Next
> Which layers exist, and what is each one responsible for? → [[02 - The Four Layers]].

---

**Index:** [[00 - Index]] · **Next:** [[02 - The Four Layers]]

#clean-architecture/foundations
