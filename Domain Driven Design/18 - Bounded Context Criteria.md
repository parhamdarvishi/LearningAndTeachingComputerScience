---
title: Bounded Context Criteria
chapter: 18
section: Bounded Context
tags:
  - ddd
  - bounded-context
  - criteria
created: 2026-11-14
---

> [!abstract] Chapter 18 — Bounded Context
> Six practical criteria for deciding **where a Bounded Context starts and ends** — language, viewpoint, people, transactions, business values and the current organisation.

# 18 — Bounded Context Criteria

## The criteria

The source lists them as a checklist. Read it as *"if two areas differ on most of these, they are different contexts"*:

> [!important] Criteria for identifying a Bounded Context
> 1. **Specialised language** — the vocabulary changes.
> 2. **Viewpoint** — the same facts are seen differently.
> 3. **Different specialists** — different people are the experts.
> 4. **Transactions, processes and data** — different consistency needs.
> 5. **Business values** — different measures of success.
> 6. **The current structure of the organisation/company** — team boundaries.

## Each criterion in detail

| # | Criterion | Signal that a boundary exists | Example |
| :-: | --------- | ----------------------------- | ------- |
| 1 | **Language** | The same word needs a qualifier to stay unambiguous | "Product" in sales vs "Product" in the warehouse |
| 2 | **Viewpoint** | One side optimises speed, the other optimises accuracy | Sales wants instant prices; finance wants audited prices |
| 3 | **Specialists** | Different experts must be consulted | Merchandisers vs warehouse operators |
| 4 | **Transactions / processes / data** | The data changes at a different rate or must be atomic in a different scope | Order confirmation is atomic; stock levels are eventually consistent |
| 5 | **Business values** | Success means something different | Revenue per order vs stock accuracy |
| 6 | **Organisation** | The boundary already exists socially | Two teams, two budgets, two product owners |

## Applying the criteria

```text
For each pair of neighbouring areas, ask:

  language differs?          ─┐
  viewpoint differs?          │
  specialists differ?         ├──►  4 or more "yes"  →  separate contexts
  transactions differ?        │      2–3 "yes"       →  one context, two modules
  business values differ?     │      0–1 "yes"       →  same context
  organisation differs?       ─┘
```

> [!tip] Use the criteria as a vote, not a law
> A single "yes" rarely justifies a new context — splitting has a cost ([[16 - Bounded Context (Part 1)]]). Look for a **cluster** of criteria pointing the same way.

## Criterion 6 deserves special care

> [!warning] Organisation-driven boundaries are real boundaries
> Conway's law is descriptive, not prescriptive: if the organisation really has two teams with two roadmaps, trying to keep one model will produce constant merge conflicts and a shared, contested vocabulary. In that case the boundary already exists — **make it explicit** instead of fighting it.

> [!info] But do not let the org chart decide alone
> A boundary drawn **only** from the org chart can cut through a genuine invariant (e.g. an accounting rule that must hold across two departments). In that case the invariant wins: keep one context and fix the ownership.

## Size

> [!quote] Size is not a precise criterion
> Size **cannot be a precise criterion** for a Bounded Context, but it must be considered when deciding: if the context is **too big** we end up with a large source and constant **inter-context communication**; if it is **too small** it does not solve the problem on its own.
>
> Size is not the whole answer either: too small does not help, and too large means a big single source and permanent integration pain.

The right size is the **smallest boundary that still protects the invariants** and covers one coherent vocabulary.

---

**Prev:** [[17 - Bounded Context (Definition)]] · **Index:** [[00 - Index]] · **Next:** [[19 - Bounded Context (Martin Fowler)]]
