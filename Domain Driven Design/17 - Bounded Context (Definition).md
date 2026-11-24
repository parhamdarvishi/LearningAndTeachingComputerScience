---
title: Bounded Context (Definition)
chapter: 17
section: Bounded Context
tags:
  - ddd
  - bounded-context
  - definition
created: 2026-11-14
---

> [!abstract] Chapter 17 — Bounded Context
> A Bounded Context is a **boundary** inside which one domain model is defined and applicable — giving terms, rules and concepts a **precise meaning only within that context**.

# 17 — Bounded Context (Definition)

## The definition

> [!quote] Bounded Context
> A **Bounded Context** is a *boundary* within which a particular **domain model is defined and applicable**. It provides a **clear scope** for a model, ensuring that **terms, rules and concepts have a precise meaning only within that context**.

Three words carry the whole weight:

| Word | Meaning | Practical consequence |
| ---- | ------- | --------------------- |
| **Boundary** | There is an inside and an outside | Outside, the model is not valid — do not leak it |
| **Applicable** | The model is true *here* | A different context may have a different model of the same thing |
| **Precise meaning** | One word, one concept, inside | Ambiguity inside a BC is a bug |

## The anatomy of a boundary

```text
        ┌───────────── Bounded Context ─────────────┐
        │                                           │
        │  Ubiquitous Language  (one vocabulary)    │
        │  Domain Model         (one model)         │
        │  Team                 (one owner)         │
        │  Data                 (owned, not shared) │
        │                                           │
        └───────────────┬───────────────────────────┘
                        │  integration contract
                        ▼
                 other Bounded Contexts
                 → [[21 - Integration of Bounded Contexts]]
```

## The practical rules

> [!important] Inside a Bounded Context
> - **One model.** All terms in the UL have exactly one meaning.
> - **One owner.** The model is not changed by people outside the context.
> - **No shared database** with another context — integration goes through a **contract**, not a table.
> - **Its own architecture.** A BC may be a rich DDD model, a transaction script, or a bought product — the choice is per context ([[29 - Implementing Business Logic]]).

> [!warning] What "leaking" looks like
> An `Order` aggregate that holds a `WarehouseProduct` entity from another context. Now the two models are welded together, and any change on either side breaks the other. Fix: hold the **identifier** only ([[41 - Golden Rules]]), and translate at the boundary ([[25 - Anti-Corruption Layer]]).

## Canvas for a single context

The ddd-crew **Bounded Context Canvas** is a one-page summary that forces every context to be explicit about:

| Section | Question |
| ------- | -------- |
| Name | What do we call this context? |
| Purpose | Why does it exist? |
| Ubiquitous Language | Which words are **ours**? |
| Business rules | Which invariants do we protect? |
| Inbound communication | Who calls us, with what message? |
| Outbound communication | Whom do we call, and with what? |
| Business decisions | What can be decided **here**? |
| Assumptions & metrics | What would tell us this context is wrong? |

> [!tip] The canvas is the review artefact
> Reviewing a canvas with domain experts takes thirty minutes and catches more boundary mistakes than a month of code review.

---

**Prev:** [[16 - Bounded Context (Part 1)]] · **Index:** [[00 - Index]] · **Next:** [[18 - Bounded Context Criteria]]
