---
title: Bounded Context vs Subdomain
chapter: 20
section: Bounded Context
tags:
  - ddd
  - bounded-context
  - subdomain
created: 2026-11-14
---

> [!abstract] Chapter 20 — Bounded Context
> The distinction that most teams get wrong: a **subdomain is a problem** (what the business is), a **Bounded Context is a solution** (where a model applies). Neither implies the other.

# 20 — Bounded Context vs Subdomain

## The one-table summary

| | **Subdomain** | **Bounded Context** |
| --- | ------------- | ------------------- |
| World | **Problem space** | **Solution space** |
| Answers | *What part of the business is this?* | *Where does this model apply?* |
| Discovered by | Analysing the business with domain experts | Designing the software |
| Changes when | The business changes | The model or team changes |
| Count | One per business area | ≥ 1 per area actually implemented |
| Owned by | The business | A specific team |
| Has a language? | Only conceptually | **Yes — a Ubiquitous Language** |
| Has code? | No | **Yes** |

## Cardinality

```text
 Subdomains (problem)            Bounded Contexts (solution)
 ─────────────────────           ───────────────────────────
   A ────────────────────────►   A'        (1 : 1 — lucky)
   B ──────────┬─────────────►   B1
               └─────────────►   B2        (1 : N — split)
   C ──────────┐
   D ──────────┴─────────────►   CD        (N : 1 — merged)
```

> [!important] No one-to-one guarantee
> The set of subdomains and the set of Bounded Contexts are **independent**:
> - a subdomain may be **implemented by several** contexts (e.g. one Core split by team);
> - **several subdomains may share one** context (e.g. three tiny supporting areas in one module);
> - sometimes they happen to align **1 : 1**, and that is simply convenient.

## The classic example

> [!example] "Product" in the warehouse and in sales
> The same word, two meanings, two contexts:
>
> | Aspect | Warehouse | Sales |
> | ------ | --------- | ----- |
> | Identity | SKU + batch | Catalogue item |
> | Key state | Location, quantity | Price, discount, availability |
> | Rule | Cannot go negative | Cannot be sold below cost |
> | Change frequency | Every scan | Every campaign |
>
> One subdomain ("sell things and ship them") may generate **two bounded contexts** because the language differs — this is hint #1 in [[18 - Bounded Context Criteria]].

## Why conflating them hurts

| Mistake | Consequence |
| ------- | ----------- |
| "One subdomain = one service" | Splits that follow the org chart instead of the language |
| "One BC = one subdomain" | Areas that should be merged end up with duplicated models |
| Using the words interchangeably | The team argues about structure instead of about meaning |

> [!tip] The sentence to remember
> **A subdomain is a question; a Bounded Context is an answer.** The question is asked by the business, the answer is written by the team, and there is no obligation for the answer to be the same shape as the question.

## Where the two lists live

| Artefact | Contains |
| -------- | -------- |
| Core Domain chart | Subdomains classified as Core / Supporting / Generic ([[08 - Subdomains]]) |
| **Context Map** | Bounded Contexts **and their integration patterns** ([[21 - Integration of Bounded Contexts]]) |
| Bounded Context canvas | One context in detail ([[17 - Bounded Context (Definition)]]) |

---

**Prev:** [[19 - Bounded Context (Martin Fowler)]] · **Index:** [[00 - Index]] · **Next:** [[21 - Integration of Bounded Contexts]]
