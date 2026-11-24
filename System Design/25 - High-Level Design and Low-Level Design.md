---
title: High-Level Design and Low-Level Design
chapter: 25
section: Requirements
tags:
  - system-design
  - hld
  - lld
created: 2026-11-15
---

> [!abstract] Chapter 24 — Requirements
> The same system is designed twice: **HLD** answers **what** to build (modules, interactions, stack, patterns) and **LLD** answers **how** to build it (classes, schema, endpoints, algorithms). This chapter keeps both definitions, the comparison table and the deliverable list of each.

# 25 — HLD and LLD

## High-Level Design (HLD)

> [!quote] Definition
> **HLD** serves as the **architectural blueprint** of a software system. It provides a broad overview of the system, helping stakeholders and developers understand its core structure.

| Key component | Content |
| ------------- | ------- |
| **System modules** | identifies the major components: databases, microservices, APIs |
| **Component interactions** | defines how the different modules communicate |
| **Technology stack** | programming languages, frameworks, cloud services (e.g. Python, Java, AWS) |
| **Design patterns & principles** | best practices for maintainability and scalability |

> [!important] HLD is *What, not How*
> The correct altitude for HLD is a diagram a product owner can follow: the boxes, the arrows, the data stores and the traffic path — not the class names.

## Low-Level Design (LLD)

> [!quote] Definition
> Once HLD is finalised, **LLD** dives into the specifics, detailing the implementation of each component.

| Key component | Content |
| ------------- | ------- |
| **Class diagrams & functions** | objects, methods and their interactions |
| **Database schema** | tables, columns and relationships |
| **API specifications** | endpoints, request parameters, response structures |
| **Code logic** | data flow and algorithmic operations |

## Side by side

| Feature | High-Level Design (HLD) | Low-Level Design (LLD) |
| ------- | ----------------------- | ---------------------- |
| **Focus** | What to build? | How to build it? |
| **Details** | Broad system overview | Detailed technical specifications |
| **Used by** | Architects, senior developers | Developers, testers |
| **Diagrams** | System architecture diagrams | Code-level diagrams |

## The design workflow

```text
 requirements ──► HLD ──► review ──► LLD ──► implementation ──► review against HLD
      ▲                                  │                        │
      └──────── feedback / change ───────┴────────────────────────┘
```

> [!warning] Two failure modes
> - **HLD forever** — beautiful diagrams, no schema, the team invents the LLD per developer.
> - **LLD first** — the table design becomes the system design, and every module choice is accidental.

> [!tip] One-page HLD checklist
> Clients · entry point (gateway/CDN) · services and their single responsibility · data stores per service · synchronous vs. asynchronous paths · external providers · failure and retry behaviour · scaling unit.

> [!info] Next
> The end-to-end picture of a system → [[26 - System Architecture Diagram]].

---

**Index:** [[00 - Index]] · **Prev:** [[24 - Requirements Engineering - The Crypto Exchange Scenario]] · **Next:** [[26 - System Architecture Diagram]]

#system-design/requirements
