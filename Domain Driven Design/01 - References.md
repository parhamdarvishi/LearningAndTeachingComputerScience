---
title: References
chapter: 1
section: Foundations
tags:
  - ddd
  - foundations
  - references
created: 2026-11-14
---

> [!abstract] Chapter 01 — Foundations
> The books, repositories and sites that the whole material is built on — the primary sources of Domain-Driven Design.

# 01 — References

## Books

| # | Book | Author | Role in this material |
| :-: | ---- | ------ | --------------------- |
| 1 | **Domain-Driven Design — Tackling Complexity in the Heart of Software** | Eric Evans | **The** book. The source of the strategic *and* tactical vocabulary (Ubiquitous Language, Bounded Context, Entity, Value Object, Aggregate, Domain Event) — often called *the Blue Book*. |
| 2 | **Patterns, Principles and Practices of Domain-Driven Design** | Scott Millett & Nick Tune | The practical companion. Shows how the patterns are applied in real C# / .NET codebases. |
| 3 | **Patterns of Enterprise Application Architecture** | Martin Fowler | The origin of **Transaction Script**, **Active Record**, **Domain Model**, ORM and layering — the "how to implement business logic" side of the story. |

> [!info] Why three books, not one
> Evans gives you the **design approach** (what / why), Millett & Tune give you the **implementation**, and Fowler gives you the **patterns of enterprise application architecture** that DDD sits on top of. Reading DDD without Fowler leaves you without the alternatives you are choosing between.

## Sites and repositories

| Resource                | What it is                                                                                                               |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `www.dddheuristics.com` | A catalogue of DDD **heuristics** — short, practical rules of thumb for modelling, splitting contexts and naming things. |
| **ddd-crew** (GitHub)   | Community-driven **visual tools**: Context Map canvas, Bounded Context canvas, Domain Storytelling worksheets.           |
|                         |                                                                                                                          |

> [!tip] How to use the heuristics site
> Use `dddheuristics.com` as a **checklist while modelling**, not as reading material. When a model feels "almost right", one of the heuristics usually names the missing piece.

> [!quote] The subtitle is the thesis
> *"Tackling Complexity in the Heart of Software"* — everything in DDD exists to manage **complexity in the core of the software**, not complexity in the tools, the frameworks or the infrastructure.

## Terminology map

Two naming traditions appear in the source material; both are correct, they simply come from different books.

| Concept | Evans (DDD) | Fowler (PoEAA) |
| ------- | ----------- | -------------- |
| Rich object model with behaviour | **Domain Model** | **Domain Model** |
| Row-as-object mapping | — | **Active Record** |
| One procedure per use case | — | **Transaction Script** |
| Language of the business | **Ubiquitous Language** | — |
| Model boundary | **Bounded Context** | — |

---

**Index:** [[00 - Index]] · **Next:** [[02 - History]]
