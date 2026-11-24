---
title: Good Decision Attributes
chapter: 30
section: Microservices
tags:
  - architecture
  - architecture-decision
  - decision-record
  - team-topologies
created: 2026-11-15
---

> [!abstract] Chapter 30 — Microservices
> A good decision record has four attributes — **context**, **alternatives**, **choice** and **impact**. And two **key decisions** belong in every microservice design: **limit team size** (no more than **eight people**) and **define the principles for team membership** (cross-functional, value-adding only).

# 30 — Good Decision Attributes

## The four attributes

> [!important] Context
> **What is the challenge? What is the problem that we are trying to solve? What are the constraints?** A decision record should give us a **summary of these contextual elements** — that way we can understand the rationale for a decision and why it may need to be **updated**.

> [!important] Alternatives
> A decision **isn't a decision unless there is a choice to be made**. A good decision record should help us understand **what the choices are**. This helps us understand the context and the **"selection space"** at the time the decision was made.

> [!important] Choice
> At the heart of a decision is the **choice**. Every decision record needs to **document the choice that was made**.

> [!important] Impact
> Decisions have **consequences**, and a decision record should document the important ones. **What are the trade-offs? How will our decision choice impact the way we work, or other decisions that need to be made?**

| Attribute | Question | Failure mode if missing |
| --------- | -------- | ----------------------- |
| **Context** | *Why did we need to decide?* | Nobody dares to revisit it |
| **Alternatives** | *What else was possible?* | Looks like the only option existed |
| **Choice** | *What did we decide?* | The record is a discussion, not a decision |
| **Impact** | *What does it cost us?* | Surprises appear much later |

> [!example] Filled in
> **Context:** the order service and the report service both need order totals; each deploy of one breaks the other.
> **Alternatives:** shared database view · synchronous REST call · event subscription.
> **Choice:** the order service publishes `OrderPlaced` / `OrderUpdated`; reporting subscribes.
> **Impact:** reports become **eventually consistent**; the report service owns its own projection. See [[31 - Microservice Design Concerns]] for the sidecar option.

## Key decision — team size should be limited

> [!important] Key Decision: Team Size Should Be Limited
> The teams that perform work in our system should have **no more than eight people each**.

## Key decision — team membership principles

> [!important] Key Decision: Principles for Team Membership Should Be Defined
> Teams should be **cross-functional** and consist **only of members who can add value** to the team's deliverable, service or product.

> [!info] Service = software component
> A **service** is a **software component** — and the team that owns it owns it end to end.

| Rule | Why |
| ---- | --- |
| ≤ 8 people per team | Communication paths grow quadratically |
| Cross-functional | A team that can deliver without waiting on another team |
| Only value-adding members | Keeps the team small and accountable |
| Aligned to a service / component | Ownership maps to boundaries → [[31 - Microservice Design Concerns]] |

> [!tip] Conway's law, used deliberately
> Architecture tends to copy the communication structure of the organisation. Deciding **teams first** — step 1 of [[29 - Up and Running Steps]] — is how you get the architecture you want.

> [!info] Next
> The design concerns that follow from those decisions → [[31 - Microservice Design Concerns]].

---

**Prev:** [[29 - Up and Running Steps]] · **Index:** [[00 - Index]] · **Next:** [[31 - Microservice Design Concerns]]

#architecture/decisions
