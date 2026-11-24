---
title: Layered Architecture Style
chapter: 9
section: Core Architectural Styles
tags:
  - architecture
  - architecture-style
  - layered
  - n-tiered
  - layers-of-isolation
created: 2026-11-15
---

> [!abstract] Chapter 9 — Core Architectural Styles
> The **layered architecture** (also known as **n-tiered**) is one of the most common architecture styles. Its strengths are **simplicity, familiarity and low cost**; its weakness is that a request must walk down every layer, and layers can leak.

# 9 — Layered Architecture Style

## The style

> [!important] Definition
> The **layered architecture**, also known as the **n-tiered** architecture style, is one of the most common architecture styles.

Components are organised into **logical horizontal layers**, with each layer performing a **specific role** within the application (such as *presentation logic* or *business logic*).

```text
   ┌──────────────────────────────────────────────┐
   │  Presentation Layer                          │  UI, controllers, view models
   ├──────────────────────────────────────────────┤
   │  Business Layer                              │  domain logic, use cases
   ├──────────────────────────────────────────────┤
   │  Persistence Layer                           │  repositories, data access
   ├──────────────────────────────────────────────┤
   │  Database Layer                              │  storage
   └──────────────────────────────────────────────┘
             ▲ requests travel top-down
```

## Strengths

| Strength | Why |
| -------- | --- |
| **Simplicity** | Easy to learn, easy to explain to new developers. |
| **Familiarity** | Almost every framework is *already* layered. |
| **Low cost** | Few moving parts, cheap to build and operate. |

> [!success] When it is a good choice
> Internal business applications, CRUD-heavy systems, small teams, and any product where **time to market** and **simplicity** are the top characteristics.

## Layers of isolation

> [!important] Definition
> Each layer can be either **closed** or **open**. A **closed layer** means that as a request moves top-down from layer to layer, the request **cannot skip any layers** — it must go through the layer immediately below it to get to the next layer.

| Layer type | Behaviour | Effect |
| ---------- | --------- | ------ |
| **Closed** | Must pass through the layer below | Isolation — changes stay contained |
| **Open** | May be skipped | Performance — fewer hops, more coupling |

> [!example] An open layer
> Marking the *business* layer **open** lets the presentation layer bypass it and call persistence directly — faster, but now UI code can drift into data logic.

> [!warning] What goes wrong
> In practice *"everything infrastructure-related ends up in the lowest layer"*, and the **business layer becomes tightly coupled to data access**. The data access implementation cannot be replaced without touching business code. The fix is a design principle: put the **interface** where it is used and the **implementation** in the outer layer.

> [!info] Next
> The other fundamental monolithic style → [[10 - Pipeline Architecture Style]].

---

**Prev:** [[08 - Architecture Style Catalog]] · **Index:** [[00 - Index]] · **Next:** [[10 - Pipeline Architecture Style]]

#architecture/styles
