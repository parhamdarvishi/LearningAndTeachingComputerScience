---
title: History
chapter: 2
section: Foundations
tags:
  - ddd
  - foundations
  - history
created: 2026-11-14
---

> [!abstract] Chapter 02 — Foundations
> Where DDD came from: the **software crisis**, the gap between **software knowledge** and **technology**, and why the *domain* is the right place to look for the answer.

# 02 — History

## The origin

Domain-Driven Design emerged as an **approach** in **2003**, with the publication of Eric Evans' book. It was a reaction to a specific and recurring problem:

> [!quote] The software crisis
> The **software crisis** was a problem in the area of the **domain** — the part of software that is **knowledge and technology**. This is the subject that most often causes software to fail.

## The core observation

**The software crisis has a direct relationship with a lack of correct communication.**

Projects rarely fail because the compiler is slow or the framework is old. They fail because:

- the people who understand the business and the people who write the code **do not speak the same language**;
- that language drifts, silently, until the software models something **nobody asked for**;
- the misunderstanding is discovered late — often after delivery — when correcting it is expensive.

> [!warning] Failure mode to watch for
> Every team believes it understands the requirement. The failure is not "we did not know" — it is **"we each knew something different"**. That is a communication failure, and it is invisible until it becomes a bug.

## Fuzzy but not ambiguous

> **Fuzzy but not ambiguous.**

This is the target state of a domain model. The business *is* fuzzy — nobody has a perfect, final definition of "order" or "customer". But the model must not be **ambiguous**: each term must have exactly **one meaning inside one boundary**.

| State | Meaning | Outcome |
| ----- | ------- | ------- |
| Precise & unambiguous | Ideal but rarely achievable in the business | — |
| **Fuzzy but not ambiguous** | ✅ Acceptable: terms are approximate but consistent | Workable model |
| Fuzzy and ambiguous | ❌ Same word, two meanings, one model | Defects, rework, distrust |

> [!tip] Rule of thumb
> Allow fuzziness in **detail**; never allow ambiguity in **meaning**. If a word could mean two things, either split the model (a new Bounded Context) or rename the concept.

## The concept of complexity

As the title of the main reference says, the most important word in it is **complexity** — complexity *of a problem statement*.

### When do we have complexity in software?

> [!info] The four sources of complexity
> - **Many elements** — the model has a large number of parts.
> - **Different rules per element** — the elements do not obey the same set of rules.
> - **Relationships between elements** — the parts interact, and interactions multiply faster than parts.
> - **Language** — the language itself is one of the sources of complexity (a shared vocabulary that fits the domain is the hardest thing to build).
> - **Point of view** — sometimes complexity comes purely from the **angle** you look at the problem from. Two teams can describe the same business as simple or impossible depending on where they stand.

> [!example] Same business, two viewpoints
> For the **warehouse** team, "product" means a stock-keeping unit with a location and a quantity. For the **sales** team, "product" means something with a price, a discount and a market segment. Same word, two models — see [[20 - Bounded Context vs Subdomain]].

---

**Prev:** [[01 - References]] · **Index:** [[00 - Index]] · **Next:** [[03 - What is DDD]]
