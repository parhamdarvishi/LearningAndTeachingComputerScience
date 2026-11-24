---
title: Why System Design Matters
chapter: 2
section: Foundations
tags:
  - system-design
  - foundations
  - definition
created: 2026-11-15
---

> [!abstract] Chapter 2 — Foundations
> **System Design** is the process of defining the **structure**, **components**, **interfaces** and **data flow** of a software system so that it meets specific requirements. It is the **blueprint** of how the system will work **before** the actual implementation.

# 2 — Why System Design Matters

## The definition

> [!quote] Definition
> **System Design** is the process of defining the **structure**, **components**, **interfaces**, and **data flow** of a software system to meet specific requirements.
>
> It is essentially the **blueprint** of how the system will work **before** actual implementation.

```text
        requirement ──► design (blueprint) ──► implementation ──► running system
                          │
                          ├── structure      (what the parts are)
                          ├── components     (services, stores, workers)
                          ├── interfaces     (APIs, contracts, events)
                          └── data flow      (who talks to whom, in what order)
```

## Why it matters

| Reason | What goes wrong without it |
| ------ | -------------------------- |
| **Cost of change** | Structural mistakes are the **most expensive** to fix — far more than any code fix. |
| **Shared understanding** | Stakeholders and developers disagree about what is being built until the diagram exists. |
| **Non-functional requirements** | Scalability, availability and latency are *decided by the design*, not added later. |
| **Risk** | Bottlenecks, single points of failure and unbounded queues are visible **on paper** first. |
| **Delivery** | Team boundaries, deployment units and the technology stack all follow the design. |

> [!tip] The one-sentence test
> If you cannot draw the system **on one slide** — the client, the entry point, the services, the stores and the asynchronous paths — you do not have a design yet.

## Objectives of system design

> [!info] What the blueprint optimises for
> A good design tries to reach **several objectives at the same time**, and trades them against each other explicitly:
>
> - **Practicality** — it can actually be built by this team, with this budget.
> - **Efficiency** — it does not waste requests, compute, storage or people.
> - **Accuracy** — the data the system reports is correct.
> - **Reliability** — it keeps working when a part fails.
> - **Scalability** — it survives growth in users, data and traffic.
> - **Optimization** — the effort goes where the load is, not everywhere.

## Where design sits — HLD and LLD

System design is delivered in two levels of abstraction:

| Feature | High-Level Design (HLD) | Low-Level Design (LLD) |
| ------- | ----------------------- | ---------------------- |
| **Focus** | **What** to build? | **How** to build it? |
| **Details** | Broad system overview | Detailed technical specifications |
| **Used by** | Architects, senior developers | Developers, testers |
| **Diagrams** | System architecture diagrams | Code-level diagrams |
| **Components** | System modules, component interactions, technology stack, design patterns and principles | Class diagrams and functions, database schema, API specifications, code logic |

> [!important] HLD — *What, not How*
> **HLD** serves as the **architectural blueprint**: it identifies the major components (databases, microservices, APIs), defines how they communicate, specifies the **technology stack** (languages, frameworks, cloud services) and establishes the **patterns and principles** that keep the system maintainable and scalable.
>
> **LLD** starts *once HLD is finalised*: it defines the objects, methods and their interactions, the tables, columns and relationships, the endpoints, request parameters and response structures, and finally the data flow and algorithmic operations.

> [!warning] The classic failure mode
> Writing **LLD before HLD** — picking the ORM and the table columns while nobody has agreed on the components. The schema becomes the architecture by accident, and the system inherits every shortcut taken at the class level.

## The reference documents around the design

### Business Requirement Document (BRD)

> [!info] BRD — the *business* layer above the design
> **BRD** is a formal document that states the **business needs** of a project **clearly, structurally and in a way all stakeholders can agree on**.
>
> - It answers one question: **“What exactly does the business want — and why?”**
> - It focuses on **business needs**, *not* on the technical details of the implementation.
> - Its audience is managers, business analysts, the client, stakeholders and the delivery teams.
> - It is the primary reference for **scope**, design, development and testing.

### BRD vs. Problem Statement

| Aspect | Business Requirement Document (BRD) | Problem Statement |
| ------ | ----------------------------------- | ----------------- |
| **Question** | *What does the business want, and why?* | *What hurts today, and where?* |
| **Owner** | Business / client side | Engineering / product side |
| **Content** | Needs, scope, constraints, acceptance criteria | The observed symptom, the affected users, the evidence |
| **Output** | Agreed scope that design must satisfy | The problem the design must solve |
| **Used for** | Contracts, prioritisation, testing | Framing, root-cause work, choosing the design |

> [!tip] Order of work
> **Problem statement → BRD → HLD → LLD → implementation.** Each step narrows the solution space; skipping a step means re-deciding it later at a higher cost.

> [!info] Next
> The qualities a design must protect are collected in one place → [[03 - Key Principles of System Design]].

---

**Index:** [[00 - Index]] · **Prev:** [[01 - System Design Syllabus]] · **Next:** [[03 - Key Principles of System Design]]

#system-design/foundations
