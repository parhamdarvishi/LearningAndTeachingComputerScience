---
title: Layered Architecture Revisited
chapter: 25
section: History and Evolution
tags:
  - architecture
  - layered
  - data-centric
  - ports-and-adapters
created: 2026-11-15
---

> [!abstract] Chapter 25 — History and Evolution
> The classic layered design — **user interface → business → data access** — has two problems: **business is coupled to data access**, and it is **data-centric**. Flipping the dependency — an `IRepository` **interface** in the services layer and its **implementation** in the data access layer — removes it, and it is exactly the idea behind **ports and adapters**.

# 25 — Layered Architecture Revisited

## The classic layered design

```text
   User Interface  ──►  Business  ──►  Data Access  ──►  DB
                        Login/Access, logic
```

> [!warning] Problem 1 — business coupled to data access
> The main problem with **layered** design is that **anything infrastructure-related ends up in the layer below**, and the **business layer becomes coupled to the data access layer**.

> [!warning] Problem 2 — data-centric
> The second problem is **centrality of data**. In later architectures we want to move away from a **data-centric** design.

## The fix — invert the dependency

```text
   ┌──────────────────────┐        ┌──────────────────────┐
   │  Services Layer      │        │  Data Access Layer   │
   │                      │        │                      │
   │  IRepository   ◄─────┼────────┤  Repository :        │
   │  (interface)         │ impl.  │  IRepository         │
   └──────────────────────┘        └──────────────────────┘
```

> [!important] The result
> The dependency on **data access** is gone. The **interface** lives in the **services layer**, and the **implementation** lives in the **data access layer**. If tomorrow we want to replace the implementation, this happens **easily** — the business layer never changes.

> [!info] This is the **ports and adapters pattern** — or **Port and adapter pattern**. It is very similar to what [[26 - Hexagonal, Onion and Ports and Adapters|Hexagonal]] and Clean Architecture formalise.

| Before | After |
| ------ | ----- |
| Business → DataAccess (concrete) | Business → `IRepository` (abstraction) |
| Replacing the ORM touches business code | Replacing the implementation touches only the adapter |
| Data-centric | Domain-centric |

> [!tip] Say it in one sentence
> *Define the interface where it is **used**, implement it where it **belongs**.* That single rule is the whole fix.

> [!info] Next
> The same idea taken all the way to the centre → [[26 - Hexagonal, Onion and Ports and Adapters]].

---

**Prev:** [[24 - Architecture Decisions Revisited]] · **Index:** [[00 - Index]] · **Next:** [[26 - Hexagonal, Onion and Ports and Adapters]]

#architecture/layers
