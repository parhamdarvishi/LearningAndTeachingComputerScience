---
title: Modularity
chapter: 5
section: Foundations
tags:
  - architecture
  - foundations
  - modularity
  - cohesion
  - coupling
  - connascence
created: 2026-11-15
---

> [!abstract] Chapter 5 — Foundations
> **Modularity** is the ability to split a system into parts that can be understood, changed and reused independently. It is measured by three forces: **cohesion** (how related the parts are *inside* a module), **coupling** (how much modules depend on each other) and **connascence** (which changes force which other changes).

# 5 — Modularity

## Cohesion

> [!important] Definition
> **Cohesion** is the measure of **how related the parts are to one another**.
>
> A **module** is one where **all the parts should be packaged together**.

High cohesion means everything inside a module belongs to the same *reason* — one concept, one responsibility, one reason to change. Low cohesion means the module is a grab-bag.

## Coupling

**Coupling** is the degree to which one module **depends on** another. Coupling can never be zero — modules must collaborate, otherwise the system does nothing — but it can be *controlled*.

| | High cohesion | Low cohesion |
| --- | --- | --- |
| **Low coupling** | ✅ the goal | acceptable |
| **High coupling** | fragile but tidy | ❌ the worst place to be |

> [!tip] The direction of the trade-off
> Push **cohesion up**, push **coupling down** and keep them **balanced**: a module that is too cohesive in isolation becomes so large that it couples to everything else.

## Connascence

> [!important] Definition
> **Connascence:** two components are **connascent** if a change in one would **require the other to be modified** in order to maintain the overall correctness of the system.

Connascence is coupling *as seen through change*: it answers *"if I edit this file, what else must I edit today?"*

```text
   Without connascence            With connascence
   ────────────────────           ────────────────
     ┌────┐   ┌────┐                ┌────┐◄──────┐
     │ A  │   │ B  │                │ A  │       │ change in A
     └────┘   └────┘                └────┘       │ forces a change
      independent                  ┌────┐───────┘ in B
                                   │ B  │
                                   └────┘
```

> [!example] Everyday connascence
> A shared *magic string*, a duplicated business rule, a database column name hard-coded in three services, or two classes that must always be deployed together.

> [!info] Next
> The forces above are what the `-ilities` of architecture operate on → [[06 - Architecture Characteristics]].

---

**Prev:** [[04 - Technical Breadth vs Technical Depth]] · **Index:** [[00 - Index]] · **Next:** [[06 - Architecture Characteristics]]

#architecture/foundations
