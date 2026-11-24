---
title: DDD Cycle
chapter: 45
section: Events and Services
tags:
  - ddd
  - cycle
  - knowledge-crunching
created: 2026-11-14
---

> [!abstract] Chapter 45 — Events and Services
> DDD is a **loop**, not a phase: knowledge crunching, design, code — and back. Each pass improves the model and the communication.

# 45 — DDD Cycle

## The loop

```text
             ┌────────────────────────────────────────────┐
             │                                            │
             ▼                                            │
   ┌──────────────────┐   ┌──────────────────┐   ┌────────┴─────────┐
   │ Knowledge        │──►│ Design &         │──►│ Code             │
   │ crunching        │   │ architecture     │   │ (model in action)│
   │ (domain experts  │   │ (model, contexts,│   │                  │
   │  + developers)   │   │  UL, aggregates) │   │                  │
   └──────────────────┘   └──────────────────┘   └────────┬─────────┘
             ▲                                            │
             └──────────────── feedback ──────────────────┘
```

## The three stages

| Stage | Activity | Output |
| ----- | -------- | ------ |
| **Knowledge crunching** | Conversations with domain experts; examples, events, rules | A shared vocabulary and a candidate model |
| **Design & architecture** | Boundaries, aggregates, integration patterns | Context map, aggregates, UL glossary |
| **Code** | The model in a language, with tests | Working software that speaks the UL |

> [!important] The feedback edge
> Code **teaches** you about the domain. The moment the model is implemented, the experts see it and correct it — which sends you back to knowledge crunching. Skipping the feedback edge is how a project ends up with a beautiful model of a business that does not exist.

## What the loop buys

| Benefit | How |
| ------- | --- |
| **Improved design** | Each iteration removes concepts that were not real |
| **Faster development** | The model and the vocabulary stop changing late |
| **Faster communication** | Developers and experts share one language ([[14 - Ubiquitous Language]]) |
| **Architecture right with Domain** | Boundaries are discovered, not guessed ([[17 - Bounded Context (Definition)]]) |

## The cyclical habit

> [!tip] Keep the loop short
> Small loops: a week-long modelling session, a code spike, a conversation with the expert, a correction. Long loops (analyse for six months, then build for a year) convert every misunderstanding into a rewrite.

> [!warning] The "we are done modelling" mistake
> Modelling ends when the business stops changing — which means it never ends. The goal is that the model can **absorb** change cheaply, not that it is final.

> [!info] Closing the material
> The loop connects every part of these notes: [[08 - Subdomains]] (what), [[14 - Ubiquitous Language]] (words), [[16 - Bounded Context (Part 1)]] (boundaries), [[38 - Aggregates]] (units of change), [[42 - Domain Events]] (communication).

---

**Prev:** [[44 - Complexity]] · **Index:** [[00 - Index]]
