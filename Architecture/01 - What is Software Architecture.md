---
title: What is Software Architecture
chapter: 1
section: Foundations
tags:
  - architecture
  - foundations
  - definition
created: 2026-11-15
---

> [!abstract] Chapter 1 — Foundations
> There is **no single path** for software architecture, and the industry does not have a good definition of it. The working definition of this material is made of **four dimensions**: **structure**, **architecture characteristics**, **architecture decisions** and **design principles**. Saying *"it is a microservices architecture"* only describes the **structure** — not the architecture.

# 1 — What is Software Architecture

## There is no path

> [!quote] The opening statement
> There is **NO path** for software architecture. The industry does not have a good definition of software architecture.
>
> **Ralph Johnson:** *"Architecture is about the important stuff… whatever that is."*

The material deliberately starts from many **fragments** instead of one textbook definition — big design up front, the *last 10% up front* trap, anti-patterns, fitness functions, appropriate coupling, evolutionary architecture, enterprise integration patterns, service-based / service-oriented / space-based / microservice styles, and so on. They are all attempts to answer the same question from different angles.

## Two classic definitions

| # | Definition | What it emphasises |
| :-: | ---------- | ------------------ |
| 1 | Software architecture as the **blueprint of the system**. | The *drawing* — what the parts are and how they fit together. |
| 2 | Software architecture as a **roadmap for developing the system**. | The *journey* — where the team is going and in what order. |

> [!info] Soft *ware* — the etymology
> **Soft** ⇒ *easy to change*. **Ware** ⇒ *product*.
> Architecture is the part of the product that stays **expensive to change**, which is exactly why it must be decided early and justified carefully.

## The four dimensions

```text
                ┌──────────────────────────────────────────┐
                │            SOFTWARE ARCHITECTURE         │
                ├──────────────────┬───────────────────────┤
                │  1. STRUCTURE    │ 2. ARCHITECTURE       │
                │  components,     │    CHARACTERISTICS    │
                │  styles, layers  │  -ilities (ops, ...)  │
                ├──────────────────┼───────────────────────┤
                │  3. ARCHITECTURE │ 4. DESIGN             │
                │     DECISIONS    │    PRINCIPLES         │
                │  rules & laws    │  guidelines for teams │
                └──────────────────┴───────────────────────┘
```

| Dimension | Question it answers | Covered in |
| --------- | ------------------- | ---------- |
| **Structure** | *What are the components and the style?* | [[08 - Architecture Style Catalog]] |
| **Architecture characteristics** | *Which `-ilities` must the system satisfy?* | [[06 - Architecture Characteristics]] |
| **Architecture decisions** | *Which rules must nobody break?* | [[02 - Architecture Decisions]] |
| **Design principles** | *What guidance shapes day-to-day choices?* | [[02 - Architecture Decisions]] |

## "What is your architecture?"

> [!question] The classic interview answer
> *"It's a microservices architecture."*
>
> Here the architect is **only talking about the structure** of the system, **not the architecture** of the system. Knowledge of the **architecture characteristics**, **architecture decisions** and **design principles** is **also needed** to fully understand the architecture of the system.

> [!warning] The trap
> Naming a style is the easiest — and the least informative — part of the answer. Two teams can both say *"microservices"* and end up with completely different architectures, because their **characteristics**, **decisions** and **principles** differ.

> [!tip] A better answer
> *"It is a **service-based** structure, optimised for **scalability** and **availability**, with the decision that **only the business and services layer may access the persistence layer**, and the principle that **services communicate asynchronously whenever possible**."*

> [!info] Next
> The first dimension that goes beyond structure is decided by rules → [[02 - Architecture Decisions]].

---

**Index:** [[00 - Index]] · **Next:** [[02 - Architecture Decisions]]

#architecture/foundations
