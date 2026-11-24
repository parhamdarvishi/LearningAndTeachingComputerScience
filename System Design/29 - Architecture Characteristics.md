---
title: Architecture Characteristics
chapter: 29
section: Architecture Foundations
tags:
  - system-design
  - architecture
  - ilities
created: 2026-11-15
---

> [!abstract] Chapter 28 — Architecture Foundations
> A software solution consists of **both domain requirements and architecture characteristics**. The characteristics — the `-ilities` — come in three groups: **operational**, **structural** and **cross-cutting**. This chapter keeps the full catalogue from the material and the mapping from **domain concerns** to characteristics.

# 29 — Architecture Characteristics

> [!quote] The starting point
> A software solution consists of **both domain requirements and architecture characteristics**.

## Operational characteristics

> [!info] How the system runs
> ● **Availability** — ● **Continuity** — ● **Performance** — ● **Recoverability** — ● **Reliability / Safety** — ● **Robustness** — ● **Scalability**

| Characteristic | Meaning |
| -------------- | ------- |
| **Availability** | the system answers when asked |
| **Continuity** | it keeps operating through disruption (business continuity) |
| **Performance** | it answers within the latency / throughput budget |
| **Recoverability** | it comes back after a failure — fast enough (**RTO**) and with acceptable data loss (**RPO**) |
| **Reliability / Safety** | it gives correct answers and fails safely |
| **Robustness** | it handles invalid input and hostile load without collapsing |
| **Scalability** | it grows with load without redesign |

## Structural characteristics

> [!info] How the system is built and changed
> ● **Configurability** — ● **Extensibility** — ● **Installability** — ● **Reuse** — ● **Localization** — ● **Maintainability** — ● **Portability** — ● **Supportability** — ● **Upgradeability**

| Characteristic | Meaning |
| -------------- | ------- |
| **Configurability** | behaviour changes by configuration, not code |
| **Extensibility** | new capabilities are added without rewriting |
| **Installability** | it can be deployed and installed reliably |
| **Reuse** | common parts are shared across products |
| **Localization** | languages, formats, RTL/LTR, regional rules |
| **Maintainability** | the team can understand and change it |
| **Portability** | it runs on another platform/cloud |
| **Supportability** | operations can diagnose it |
| **Upgradeability** | versions can be rolled forward and back |

## Cross-cutting characteristics

> [!info] How the system behaves for users and the law
> ● **Accessibility** — ● **Archivability** — ● **Authentication** — ● **Authorization** — ● **Legal** — ● **Privacy** — ● **Security** — ● **Supportability** — ● **Usability**

| Characteristic | Meaning |
| -------------- | ------- |
| **Accessibility** | usable by people with disabilities |
| **Archivability** | data can be retained and retrieved for the required period |
| **Authentication** | identity is proven |
| **Authorization** | rights are granted per role and resource |
| **Legal** | regulatory constraints are met |
| **Privacy** | personal data is minimised and protected |
| **Security** | the system resists attack and exfiltration |
| **Supportability** | the support organisation can help users |
| **Usability** | users can complete tasks efficiently |

## Extracting characteristics from domain concerns

> [!quote] The method
> Understanding the **key domain goals** and the **domain situation** allows an architect to **translate domain concerns into `-ilities`**, which then form the basis for **correct and justifiable architecture decisions**.

| Domain concern | → Architecture characteristics |
| -------------- | ------------------------------ |
| **Mergers and acquisition** | Interoperability, scalability, adaptability, extensibility |
| **Time to market** | Agility, testability, deployability |
| **User satisfaction** | Performance, availability, fault tolerance, testability, agility, security |
| **Competitive advantage** | Agility, testability, deployability, scalability, availability, fault tolerance |
| **Time and budget** | Simplicity, feasibility |

> [!tip] The 7 ± 2 rule
> A design can realistically optimise for **a handful** of characteristics. List them, rank them, and say which ones you are **deliberately sacrificing**. Twelve `-ilities` in a slide means none of them is real.

> [!info] Next
> How characteristics are packaged into a named style → [[30 - Architecture Style]].

---

**Index:** [[00 - Index]] · **Prev:** [[28 - Introduction to Architecture]] · **Next:** [[30 - Architecture Style]]

#system-design/architecture
