---
title: What is the C4 Model
chapter: 1
section: Foundations
tags:
  - c4-model
  - foundations
  - notation
  - tooling
  - diagrams
created: 2026-11-15
---

> [!abstract] Chapter 1 — Foundations
> The C4 model is an **"abstraction-first" approach to diagramming software architecture**, built on a **small set of hierarchical abstractions** and a **small set of hierarchical diagrams**. It is **notation independent** and **tooling independent** — easy to learn, developer friendly.

# 1 — What is the C4 Model

## The four claims

| Claim | Meaning |
| ----- | ------- |
| **A set of hierarchical abstractions** | Software systems, containers, components and code. |
| **A set of hierarchical diagrams** | System context, containers, components and code. |
| **Notation independent** | Use UML, boxes-and-lines, C4-PlantUML, Mermaid, Structurizr — the model is the same. |
| **Tooling independent** | You are not locked to one editor or one vendor to draw the views. |

> [!quote] The definition, verbatim
> The C4 model is an **"abstraction-first" approach to diagramming software architecture**, based upon abstractions that reflect how software architects and developers think about and build software. The small set of abstractions and diagram types makes the C4 model easy to learn and use.

## The zoom metaphor

```text
        ┌───────────────────────────────────────────────────────────────┐
        │                      Software System                          │
        │   ┌───────────────────────────────────────────────────────┐   │
        │   │                  Container                            │   │
        │   │   ┌─────────────────────────────────────────────┐     │   │
        │   │   │              Component                      │     │   │
        │   │   │   ┌───────────────────────────────────┐     │     │   │
        │   │   │   │             Code                  │     │     │   │
        │   │   │   └───────────────────────────────────┘     │     │   │
        │   │   └─────────────────────────────────────────────┘     │   │
        │   └───────────────────────────────────────────────────────┘   │
        └───────────────────────────────────────────────────────────────┘

        Level 1     Level 2      Level 3       Level 4
        Context     Containers   Components    Code
        ───────────────────────────────────────────────►
                          zoom in
```

> [!info] Why "abstraction-first"
> You pick **who you are drawing for** — a non-technical stakeholder, a new developer, or yourself while debugging — and choose the **level** that answers their question. The level decides the abstraction, and the abstraction decides what belongs on the page. You do not start by choosing shapes and arrows.

> [!tip] The name
> **C4** = **C**ontext, **C**ontainers, **C**omponents, **C**ode — levels **1 to 4**, from the widest zoom to the narrowest. See [[11 - Style Snippet]] for the level colour key used in this folder.

## The four levels at a glance

| Level | Diagram | Audience | Question it answers |
| :---: | ------- | -------- | ------------------- |
| **1** | System context | Everybody, including non-technical people | Who uses the system, and what else does it talk to? |
| **2** | Container | Technical people, inside and outside the team | What are the deployable/runnable pieces and how do they communicate? |
| **3** | Component | Architects and developers | What are the major building blocks inside one container? |
| **4** | Code | Developers, when you really need it | What classes / interfaces implement one component? |

---

**Index:** [[00 - Index]] · **Next:** [[02 - Abstraction]]

#c4-model/foundations
