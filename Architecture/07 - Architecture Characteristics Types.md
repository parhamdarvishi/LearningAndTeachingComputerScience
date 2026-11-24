---
title: Architecture Characteristics Types
chapter: 7
section: Characteristics and Styles
tags:
  - architecture
  - characteristics
  - operational
  - structural
  - cross-cutting
created: 2026-11-15
---

> [!abstract] Chapter 7 — Characteristics and Styles
> Architecture characteristics come in three families — **operational**, **structural** and **cross-cutting** — and they are usually derived from **business drivers** and **domain concerns** (mergers, time to market, user satisfaction, cost).

# 7 — Architecture Characteristics Types

## Operational

Runtime behaviour of the system:

| Characteristic | Meaning |
| -------------- | ------- |
| **Availability** | The system answers requests when it should. |
| **Continuity** (`-ility`) | Service is maintained through change and failure. |
| **Performance** | Work is done within the expected time budget. |
| **Recoverability** | The system returns to a healthy state after failure. |
| **Reliability / Safety** | It does what it must, without dangerous surprises. |
| **Robustness** | It copes with invalid input and hostile conditions. |
| **Scalability** | Capacity grows with load. |

## Structural

How the system is assembled, installed and evolved:

| Characteristic | Meaning |
| -------------- | ------- |
| **Configurability** | Behaviour changes through configuration, not code. |
| **Extensibility** | New capabilities can be added without rework. |
| **Installability** | The system can be deployed on the target environment. |
| **Reuse** | Components can serve more than one purpose. |
| **Localization** | Languages, formats and regional rules are supported. |
| **Maintainability** | The code can be understood and changed. |
| **Portability** | It can move between platforms. |
| **Supportability** | Operations can diagnose and fix it. |
| **Upgradeability** | New versions can be rolled out safely. |

## Cross-cutting

Concerns that are spread across every layer:

| Characteristic | Meaning |
| -------------- | ------- |
| **Accessibility** | Usable by people with different abilities. |
| **Archivability** | Data can be retained and retired properly. |
| **Authentication** | *Who* is calling. |
| **Authorization** | *What* the caller may do. |
| **Legal** | Regulatory and contractual constraints. |
| **Privacy** | Personal data is handled lawfully. |
| **Security** | The system resists attack. |
| **Supportability** | The system can be operated and debugged. |
| **Usability** | It is easy to use correctly. |

## Extracting characteristics from domain concerns

> [!important] The method
> Understanding the key **domain goals** and **domain situation** allows an architect to translate those domain concerns to **`-ilities`**, which then forms the basis for **correct and justifiable architecture decisions**.

| Domain concern | Architecture characteristics |
| -------------- | ---------------------------- |
| Mergers and acquisition | Interoperability, scalability, adaptability, extensibility |
| Time to market | Agility, testability, deployability |
| User satisfaction | Performance, availability, fault tolerance, testability, agility, security |
| Competitive advantage | Agility, testability, deployability, scalability, availability, fault tolerance |
| Time and budget | Simplicity, feasibility |

> [!tip] Read the right-hand column as a shopping list
> *"Mergers and acquisition"* is not an `-ility` — but it immediately suggests **interoperability** and **adaptability**. This table is the bridge from business language to architecture language.

> [!info] Next
> Once the characteristics are known, a **style** must be chosen to satisfy them → [[08 - Architecture Style Catalog]].

---

**Prev:** [[06 - Architecture Characteristics]] · **Index:** [[00 - Index]] · **Next:** [[08 - Architecture Style Catalog]]

#architecture/characteristics
