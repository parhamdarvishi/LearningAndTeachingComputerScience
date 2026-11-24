---
title: Architecture vs Design
chapter: 19
section: History and Evolution
tags:
  - architecture
  - design
  - nfr
  - architecture-characteristic
created: 2026-11-15
---

> [!abstract] Chapter 19 — History and Evolution
> In the past the architect knew the **business**, the **domain**, the **scope** and the **NFRs** — and designed the system from that knowledge. Today the architect points at the **structure** — how components communicate — and then the team starts building: **architecture is the whole, design is the detail**.

# 19 — Architecture vs Design

## The historical architect

> [!quote] How it used to work
> In the past the architect entered the project and knew the **business**, knew the **domain**, knew the **scope**, and knew the **NFRs**. Based on that understanding, the architect designed the system.
>
> This process is called **architecture**: arriving at the **architecture characteristics**.

## The modern split

> [!quote] Structure first, rules next
> At the next stage the architect points at the **structure** of the architecture — whether it is **monolithic** or **microservices**, for example — and how the **components** communicate with each other.
>
> Then, after the choice, the architect starts to **create the rules and build the components**.

| | Architecture | Design |
| --- | --- | --- |
| Scope | The whole | The parts |
| Decisions | Structural, expensive to reverse | Local, cheap to change |
| Owner | Architect | Developer (guided by the architect) |
| Artifacts | styles, characteristics, decisions, principles | classes, modules, patterns |

## The gap that had to be closed

> [!warning] The historical problem
> In the past there was **no connection between the architect and the developer**: the architect looked at the **big picture** and the developer worked on the **details** (design). Nothing carried the architect's intent into the code.

The modern answer is **collaboration** — see [[03 - Architectural Thinking]]. Architecture and design are not two ranks; they are two **zoom levels** of the same conversation.

```text
   Architecture  ──────────────────────────────────►
   (zoom out)                                        (zoom in)
                     Design  ──────────────────────►
```

> [!info] Next
> The vocabulary of that gap → [[20 - Architecture Pattern vs Architecture Style]].

---

**Prev:** [[18 - Software Architecture History]] · **Index:** [[00 - Index]] · **Next:** [[20 - Architecture Pattern vs Architecture Style]]

#architecture/history
