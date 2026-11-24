---
title: Implementing Business Logic
chapter: 29
section: Implementing Business Logic
tags:
  - ddd
  - business-logic
  - persistence
created: 2026-11-14
---

> [!abstract] Chapter 29 — Implementing Business Logic
> Three ways to put business logic into code — **Transaction Script**, **Active Record**, **Domain Model** — and the rule for choosing between them: **complexity**.

# 29 — Implementing Business Logic

## The three options

> [!important] The catalogue
> 1. **Transaction Script** — one procedure per use case → [[30 - Transaction Script]]
> 2. **Active Record** — a class per row, that knows how to save itself → [[32 - Active Record]]
> 3. **Domain Model** — a rich object graph with behaviour and invariants → [[33 - Domain Model]]

Their origin is Martin Fowler's *Patterns of Enterprise Application Architecture*; DDD adds the **vocabulary** (Entity, Value Object, Aggregate) and the **strategic** context (which context deserves which).

## Choosing by complexity

```text
   complexity  ▲
               │                            ┌──────────────────────┐
               │                            │  Domain Model        │
               │                            │  (tactical DDD)      │
               │        ┌───────────────────┴──────────────────────┘
               │        │  Active Record  (ORM object per row)
               │  ┌─────┴──────────────────────────────────────────┐
               │  │  Transaction Script  (one proc per use case)   │
               └──┴────────────────────────────────────────────────┴──►
                                                              time / size
```

| Complexity | Correct choice | Why |
| ---------- | -------------- | --- |
| Low, stable | **Transaction Script** | Nothing to protect; a procedure is honest |
| Low, CRUD with an ORM | **Active Record** | The object *is* the row; saves boilerplate |
| High, rich rules, core business | **Domain Model** | Invariants must be enforced in one place |

## The rule

> [!warning] The rule that forbids shortcuts
> Until we were talking about implementing **Business Logic**, the ways we learned were fine — **those models apply when our complexity is low**. From here on, **when the complexity of the problem increases, we must change the way we implement the model**.

| Symptom | Meaning | Action |
| ------- | ------- | ------ |
| The same rule appears in three services | No single owner of the invariant | Move to a Domain Model |
| A "service" class with 2 000 lines | Procedural logic in disguise | Split or redesign |
| Bugs after every small change | Implicit rules | Make the model explicit |
| Public setters everywhere | Anemic model | Encapsulate ([[37 - Value Objects in Clean Architecture]]) |

## Two vocabularies, one idea

> [!quote] The naming
> Under this literature and these patterns we know **Eric Evans** and the term **Tactical Domain-Driven Design**. In the software world, following **Martin Fowler**, we know the concept as **Domain Model**.
>
> **Both namings and references about the concepts are correct.**

| Evans (strategic + tactical DDD) | Fowler (PoEAA) |
| -------------------------------- | -------------- |
| Entity | Domain object with identity |
| Value Object | (Fowler: *Value Object* / *Money* patterns) |
| Aggregate | Unit of consistency around a root |
| Domain Service | Service object / *Service Layer* neighbour |
| Repository | Repository / *Data Mapper* |

> [!tip] Use the vocabulary of your audience
> Business people understand *Tactical Domain-Driven Design*; .NET architects often understand *Domain Model + Repository + EF Core*. They describe the same shape of code — do not waste a meeting arguing about the label.

---

**Prev:** [[28 - Life Cycle of Domain Objects]] · **Index:** [[00 - Index]] · **Next:** [[30 - Transaction Script]]
