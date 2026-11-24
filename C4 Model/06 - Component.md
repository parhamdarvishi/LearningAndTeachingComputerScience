---
title: Component
chapter: 6
section: Components
tags:
  - c4-model
  - component
  - interface
created: 2026-11-15
---

> [!abstract] Chapter 6 — Components
> A **component** is a **grouping of related functionality encapsulated behind a well-defined interface**. Components are **not separately deployable** — the **container** is the deployable unit, and all components inside a container run in the same process space.

# 6 — Component

## The definition

> [!quote] Verbatim
> The word "component" is a hugely overloaded term in the software development industry but, in the C4 model, **a component is a grouping of related functionality encapsulated behind a well-defined interface**. **If you're using a language like Java or C#, the simplest way to think of a component is that it's a collection of implementation classes behind an interface.**

## What "component" gives you

| Property | Value |
| -------- | ----- |
| **Scope** | Inside **one** container |
| **Shape** | A **grouping of related functionality** |
| **Boundary** | A **well-defined interface** |
| **Deployability** | **Not** separately deployable |
| **Process** | Runs **inside the container's process** |
| **Implementation** (OOP) | **A collection of classes and interfaces** |

> [!danger] Warning: components are not deployable units
> With the C4 model, components are **not** separately deployable units. Instead, it's the **container** that's the deployable unit. In other words, **all components inside a container execute in the same process space**.

> [!warning] Packaging is an orthogonal concern
> Aspects such as **how components are packaged** — **one component vs many components per JAR file, DLL, shared library, etc** — is an **orthogonal concern**. The C4 component diagram shows components and their relationships; it deliberately does **not** show which assembly, project or package they live in.

## Relationships inside a container

```text
┌─────────────────────────── API Application [Container] ───────────────────────────┐
│                                                                                    │
│  ┌────────────────────┐   uses    ┌──────────────────────────┐                     │
│  │ Sign In Component  │──────────►│ Security Component       │                     │
│  └─────────┬──────────┘           └──────────────────────────┘                     │
│            │ uses                                                                  │
│            ▼                                                                       │
│  ┌────────────────────┐   uses    ┌──────────────────────────┐                     │
│  │ Accounts Component │──────────►│ E-mail Component         │                     │
│  └─────────┬──────────┘           └──────────────────────────┘                     │
│            │ reads / writes                                                        │
└────────────┼───────────────────────────────────────────────────────────────────────┘
             ▼
      [Database]  — a different container
```

> [!tip] How to find components
> Group by **responsibility inside one container**, not by technical layer. "Accounts", "Payments", "Security", "Notification" are components; "Controllers", "Services", "Repositories" are **layers** — they are *not* components, because every feature spans all of them.

> [!example] In a clean-architecture container
> The **Domain** holds the rules, the **Application** holds the use cases, **Infrastructure** holds the technical adapters, **Presentation** holds the entry points. A component in the C4 sense usually groups **a vertical slice** of those layers — e.g. "Accounts" = accounts entity + accounts use cases + accounts adapter.

> [!info] Next
> How components relate to the programming language → [[07 - Component vs Code]].

---

**Prev:** [[05 - Container - Questions and Answers]] · **Index:** [[00 - Index]] · **Next:** [[07 - Component vs Code]]

#c4-model/component
