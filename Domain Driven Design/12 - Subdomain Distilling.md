---
title: Subdomain Distilling
chapter: 12
section: The Domain
tags:
  - ddd
  - domain
  - distilling
  - problem-space
created: 2026-11-14
---

> [!abstract] Chapter 12 — The Domain
> **Distilling** the subdomains: to identify domains you must first recognise their **boundaries** — and to do that you have to be sure you are solving the right problem.

# 12 — Subdomain Distilling

## The principle

> [!quote] Distilling subdomains
> To be able to **identify** the domains, we must first **recognise the boundary** of each domain.

Distilling is the act of **boiling the business down**: removing the parts that do not matter and naming the parts that do, until what remains is the Core ([[09 - Core Subdomain]]) and the boundaries around it.

```text
Business  (everything the company does)
   │  filter: what differentiates us?
   ▼
Core Domain  +  Supporting  +  Generic
   │  filter: where do the words change meaning?
   ▼
Bounded Contexts   → [[16 - Bounded Context (Part 1)]]
```

## What is "the problem"?

> [!info] What is the problem?
> It is the thing that **helps you decide correctly and manage resources**. It may concern the **whole Domain**, or it may be **only a part of it**.

Naming the problem precisely is what allows you to say *"this subdomain is in scope and that one is not"*. Without it, everything is in scope, and therefore nothing is.

## The two failure modes

There are **two** things that go wrong with a problem:

> [!warning] Two wrong answers
> 1. **A wrong solution to a right problem** — the analysis was correct, the implementation was not. Recoverable: fix the code.
> 2. **A solution to a problem that was not correctly identified** (or was identified wrongly) — the analysis was wrong, so *the code cannot be fixed*, it can only be deleted. **Far more expensive.**

| Failure | Root cause | Cost |
| ------- | ---------- | ---- |
| Wrong solution, right problem | Implementation | Medium — refactor |
| Right solution, wrong problem | Misunderstanding | **Very high** — rebuild |

> [!tip] Spend the time up front
> The cheapest moment to identify the problem is **before** the code exists. Distilling is slow, conversational work — workshops, domain storytelling, event storming — and it is the highest-leverage activity in DDD.

## Practical distillation techniques

| Technique | What you get |
| --------- | ------------ |
| **Domain storytelling** (ddd-crew) | A picture of who does what, in the business's own words |
| **Event storming** | The events of the domain, and the boundaries where vocabulary changes |
| **Core Domain chart** | Subdomains placed on the value / complexity axes → [[08 - Subdomains]] |
| **Bounded Context canvas** (ddd-crew) | A one-page contract for each context → [[17 - Bounded Context (Definition)]] |

> [!info] The output of distilling
> Distilling does **not** produce a diagram of classes. It produces **a short list**: the Core, the Supporting and Generic areas, and a sentence per area explaining **why** it is classified that way.

---

**Prev:** [[11 - Supporting Subdomain]] · **Index:** [[00 - Index]] · **Next:** [[13 - Communication with Domain Experts]]
