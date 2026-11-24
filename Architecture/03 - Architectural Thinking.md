---
title: Architectural Thinking
chapter: 3
section: Foundations
tags:
  - architecture
  - foundations
  - architectural-thinking
created: 2026-11-15
---

> [!abstract] Chapter 3 — Foundations
> **Architectural thinking** has four parts: knowing the difference between **architecture and design** and how to **collaborate** with development teams; having **technical breadth** while keeping a level of **technical depth**; understanding and reconciling **trade-offs**; and understanding how **business drivers** translate into architectural concerns.

# 3 — Architectural Thinking

## The four facets

> [!quote] The four facets, from the source
> **● First**, it's understanding the difference between **architecture and design** and knowing how to **collaborate with development teams** to make architecture work.
>
> - **Second**, it's about having a **wide breadth of technical knowledge** while still maintaining a certain level of **technical depth**, allowing the architect to see solutions and possibilities that others do not see.
> - **Third**, it's about understanding, analyzing, and reconciling **tradeoffs** between various solutions and technologies.
> - **Finally**, it's about understanding the importance of **business drivers** and how they translate to architectural concerns.

| # | Facet | In one question |
| :-: | ----- | --------------- |
| 1 | Architecture vs design + collaboration | *Where does my job end and the developer's start?* |
| 2 | Breadth + depth | *Can I still see possibilities others cannot?* |
| 3 | Trade-offs | *What do I lose by choosing this?* |
| 4 | Business drivers | *Why does the business care?* |

```text
   Business drivers
        │
        ▼
  Architectural concerns ──► trade-offs ──► decisions
        ▲                                     │
        └──── collaborators (developers) ◄─────┘
```

## Architecture versus design

**Architecture** is the *big picture*: structure, characteristics, decisions, principles — the parts that are **expensive to change**. **Design** is everything else: the fine-grained, local decisions that can be changed cheaply and that developers make every day.

> [!warning] The historical mistake
> In the past there was **no connection** between the architect and the developer: the architect worked at the level of the whole, the developer worked at the level of details — and nobody carried the intent across the gap. Modern architectural thinking closes that gap through **collaboration**.

> [!info] Next
> Facet 2 — breadth versus depth — has its own note: [[04 - Technical Breadth vs Technical Depth]].

---

**Prev:** [[02 - Architecture Decisions]] · **Index:** [[00 - Index]] · **Next:** [[04 - Technical Breadth vs Technical Depth]]

#architecture/foundations
