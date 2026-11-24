---
title: Container, Component and Code Diagrams
chapter: 10
section: Diagrams
tags:
  - c4-model
  - diagrams
  - container-diagram
  - component-diagram
  - code-diagram
created: 2026-11-15
---

> [!abstract] Chapter 10 — Diagrams
> Levels **2 to 4**: the **container diagram** (and what it deliberately omits), the **component diagram** (and when it is worth drawing), and the **code diagram** (only when it adds value).

# 10 — Container, Component and Code Diagrams

## Container diagram — level 2

> [!quote] Note about the container diagram
> This diagram **says nothing about clustering, load balancers, replication, failover, etc** because it will likely **vary across different environments** (e.g. production, staging, development, etc). This information is better captured via one or more **deployment diagrams**.

```text
[Person: Customer]
        │
        ▼
┌────────────────────────────────────────────────────────────────────┐
│                    Internet Banking System                         │
│                                                                    │
│  [SPA]  ── makes API calls ──►  [API Application]  ── sends ──► [E-mail]  │
│                                        │ uses                      │
│                                        ▼                           │
│                                  [Database]  ◄── reads from        │
│                                        │                           │
└────────────────────────────────────────┼───────────────────────────┘
                                         │ gets account data
                                         ▼
                             [Mainframe Banking System]
```

> [!warning] The exclusions are the feature
> **No clustering, no load balancers, no replication, no failover.** They differ per environment and change quickly; putting them here means the diagram is wrong most of the time. If you need them, draw a **separate deployment diagram** per environment.

## Component diagram — level 3

> [!quote] Note about the component diagram
> **No, only create component diagrams if you feel they add value**, and consider **automating their creation** for long-lived documentation.

```text
┌──────────────── Internet Banking System — API Application [Container] ───────────────┐
│                                                                                       │
│  [Sign In Component] ──► [Security Component]                                          │
│         │ uses                  │ uses                                                 │
│         ▼                       ▼                                                      │
│  [Accounts Component] ──► [E-mail Component] ── sends e-mail ──► [E-mail System]        │
│         │ reads/writes                                                                 │
│         ▼                                                                              │
│  [Database]                                                                             │
│         │                                                                              │
│  [Mainframe Banking System] ◄── gets account data and makes payments                   │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

> [!info] Reading the example
> The material's component figure shows the **API Application** container opened up, with components talking to the **Database**, the **E-mail System** and the **Mainframe Banking System**, using the relations *"makes API calls to"*, *"reads from"*, *"sends e-mail"* and *"gets account data and makes payments"*.

> [!tip] "Does it add value?" test
> A component diagram adds value when it answers a question you *cannot* answer by listing folders: **which part is allowed to call which**, **where a change would ripple**, **where the risky coupling is**. If the diagram is just "everything calls everything", skip it.

## Code diagram — level 4

> [!quote] Note about the code diagram
> Draw it **only if it adds value** — and remember it duplicates the code, so automate it or accept that it will rot.

> [!danger] The cost of level 4
> The material's own figure for this level is an unreadable fragment — a fair warning. Code diagrams are the most expensive to keep and the least reused. Prefer **generated** class diagrams, or short hand-drawn sketches of one tricky area.

## Choosing a level

```text
 Who is the reader?
        │
        ├── Non-technical / new joiner ──────────►  Level 1  Context
        │
        ├── Developer, new to the system ────────►  Level 2  Container
        │
        ├── Architect / reviewer of one app ─────►  Level 3  Component
        │
        └── You, debugging one pattern ──────────►  Level 4  Code   (maybe)
```

> [!success] Default recipe
> **Level 1 and level 2 are almost always worth drawing.** Level 3 for the one or two containers that are genuinely complex. Level 4 almost never — the code *is* the level-4 diagram.

> [!info] Back to the start
> The model, the abstractions and the diagrams fit together → [[00 - Index]].

---

**Prev:** [[09 - System Context Diagram]] · **Index:** [[00 - Index]] · **Next:** [[11 - Style Snippet]]

#c4-model/diagrams
