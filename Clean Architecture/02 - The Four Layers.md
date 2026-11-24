---
title: The Four Layers
chapter: 2
section: Foundations
tags:
  - clean-architecture
  - layers
  - presentation
  - application
  - domain
  - infrastructure
created: 2026-11-14
---

> [!abstract] Chapter 2 — Foundations
> The **four layers** and their responsibilities: **Presentation** shows data and interprets user commands, **Application** coordinates tasks and stays thin, **Domain** owns the business rules and the business state, **Infrastructure** provides the generic technical capabilities.

# 2 — The Four Layers

## Responsibilities

| Layer | Responsibility |
| ----- | -------------- |
| **User Interface**<br>*(aka Presentation Layer)* | Responsible for **showing information to the user** and **interpreting the user's commands**. The external actor might sometimes be **another computer system** rather than a human user. |
| **Application Layer** | Defines the **jobs the software is supposed to do** and directs the expressive domain objects to work out problems. The tasks this layer is responsible for are **meaningful to the business** or **necessary for interaction with the application layers of other systems**. This layer is **kept thin**: it does **not** contain business rules or knowledge — it only **coordinates tasks** and **delegates work to collaborations of domain objects in the next layer down**. It does **not** have state that reflects the business situation, but it **can** have state that reflects the **progress of a task** for the user or the program. |
| **Domain Layer**<br>*(aka Model Layer)* | Responsible for **representing concepts of the business**, **information about the business situation**, and **business rules**. State that reflects the business situation is **controlled and used here**, even though the technical details of storing it are delegated to the infrastructure. This layer is **the heart of business software**. |
| **Infrastructure Layer** | Provides **generic technical capabilities that support the higher layers**: message sending for the application, persistence for the domain, drawing widgets for the UI, etc. The infrastructure layer may also support the **pattern of interactions between the four layers** through an **architectural framework**. |

## Reading the table

> [!info] Three useful contrasts
> - **Domain vs Application:** the Domain *knows* the rules; the Application *knows the order of the steps*.
> - **Application vs Infrastructure:** the Application says *"send a confirmation e-mail"*; the Infrastructure knows *how*.
> - **Presentation vs Application:** the Presentation *shapes the input/output*; the Application *decides what the operation means*.

> [!warning] The thin Application layer
> "Thin" does **not** mean "empty". It means **no business rules live there**: if a condition can change when the business changes, it belongs in the **Domain**. The Application layer only **orchestrates** — load, call, save, return.

## The classic Uncle Bob diagram

> [!quote] The Clean Architecture
> ```text
>        ┌─────────────────────────────────────────────────────────┐
>        │  Frameworks & Drivers                                   │
>        │      ┌───────────────────────────────────────────┐      │
>        │      │  Interface Adapters  (Controllers,        │      │
>        │      │      Gateways, Presenters)                │      │
>        │      │      ┌───────────────────────────────┐    │      │
>        │      │      │  Application Business Rules   │    │      │
>        │      │      │      (Use Cases)              │    │      │
>        │      │      │      ┌─────────────────────┐  │    │      │
>        │      │      │      │  Enterprise         │  │    │      │
>        │      │      │      │  Business Rules     │  │    │      │
>        │      │      │      │  (Entities)         │  │    │      │
>        │      │      │      └─────────────────────┘  │    │      │
>        │      │      └───────────────────────────────┘    │      │
>        │      └───────────────────────────────────────────┘      │
>        └─────────────────────────────────────────────────────────┘
>             Web ──► Controller ──► Input Port ──► Use Case ──► Entity
> ```
> The material's picture-turned-text version of the same figure: **Web, Controllers, Use Cases, Enterprise Business Rules, Application Business Rules, Interface Adapters, Frameworks & Drivers, Interfaces, Controller, Input Port, Use Case, Use Case Output Port.**

> [!tip] The mapping to this codebase's four layers
> | Uncle Bob ring | This material's layer |
> | -------------- | --------------------- |
> | Enterprise Business Rules | **Domain** |
> | Application Business Rules | **Application** |
> | Interface Adapters | **Presentation** (controllers) + adapters in **Infrastructure** |
> | Frameworks & Drivers | **Infrastructure** |

> [!info] Where each layer is detailed
> Domain → [[05 - Domain Layer]] · Application → [[12 - Application Layer]] · Infrastructure → [[14 - Infrastructure Layer]] · Presentation → [[15 - Presentation Layer]].

---

**Prev:** [[01 - What is Clean Architecture]] · **Index:** [[00 - Index]] · **Next:** [[03 - Advantages and Disadvantages]]

#clean-architecture/layers
