---
title: Introduction to Architecture
chapter: 28
section: Architecture Foundations
tags:
  - system-design
  - architecture
  - technical-breadth
created: 2026-11-15
---

> [!abstract] Chapter 27 — Architecture Foundations
> The material briefly steps into software architecture before returning to system design: **structure is not architecture** — architecture = structure **+** architecture characteristics **+** decisions **+** design principles. It also covers **architecture vs. design**, **technical breadth vs. depth**, and **modularity**.

# 28 — Introduction to Architecture

## Structure is not architecture

> [!quote] The classic interview answer
> *“What is your architecture?”* — **“It's a microservices architecture.”**
>
> Here the architect is **only talking about the structure** of the system, **not the architecture** of the system. Knowledge of the **architecture characteristics**, **architecture decisions** and **design principles** is also needed to fully understand the architecture.

```text
        ARCHITECTURE
        ┌──────────────────────────────────────────────┐
        │  Structure            (components, styles)   │
        │  Architecture         (the -ilities it must  │
        │   characteristics       satisfy)             │
        │  Architecture         (rules nobody breaks)  │
        │   decisions                                  │
        │  Design principles    (daily guidance)       │
        └──────────────────────────────────────────────┘
                    STRUCTURE  ►  is only the first box
```

> [!example] A rule that is a decision, not a structure
> *“Only the **business and services layer** can access the **persistence layer**.”* — this is an **architecture decision** (a boundary), invisible in a component diagram but decisive for maintainability.

## Architecture vs. design

| | Architecture | Design |
| --- | ------------ | ------ |
| **Scope** | the whole system, long-lived | a module, a component, a feature |
| **Cost of change** | very high | low to moderate |
| **Concerns** | structure, characteristics, decisions, principles | classes, algorithms, patterns, contracts |
| **Owner** | architect (with the team) | developers |
| **Question** | *can this system meet its qualities?* | *does this component do its job well?* |

## Technical breadth vs. technical depth

> [!important] The architect's rule
> **As an architect, breadth is more important than depth.**

| | Depth | Breadth |
| --- | ----- | ------- |
| **Shape** | one column, very deep | a wide, shallow surface with a few deep spots |
| **Value** | solves today's problem perfectly | chooses the right problem and the right tool |
| **Risk** | blind to alternatives | shallow everywhere, no judgement |
| **Career** | specialist / expert | architect / tech lead |

> [!tip] The useful combination
> **Breadth to choose, depth to judge.** An architect needs enough depth in a few areas to call out nonsense — and enough breadth to know that an alternative exists.

## Modularity

> [!info] Definition
> **Modularity** is the property that a system is composed of parts with **clear boundaries**, so a part can be understood, changed, tested and replaced **without understanding the whole**.

- **Cohesion** — how strongly related the things inside a module are (want: high).
- **Coupling** — how much a module depends on others (want: low, and *appropriate*).
- **Encapsulation** — how much of a module's internals leak out (want: little).

> [!warning] Modularity in a monolith is a discipline, not a folder
> `Services/`, `Domain/`, `Infrastructure/` folders prove nothing. Modularity is enforced by **compile-time boundaries** (separate projects/packages), **tests** and **review** — otherwise the code slowly becomes a ball of mud with good folder names.

> [!info] Deeper material
> The full treatment of architecture, characteristics and styles is in the **[[00 - Index|Architecture]]** folder — start at `01 – What is Software Architecture`.

> [!info] Next
> The catalogue of `-ilities` → [[29 - Architecture Characteristics]].

---

**Index:** [[00 - Index]] · **Prev:** [[27 - Interview Questions Around System Design]] · **Next:** [[29 - Architecture Characteristics]]

#system-design/architecture
