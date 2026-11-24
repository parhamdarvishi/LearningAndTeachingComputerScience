---
title: Supporting Subdomain
chapter: 11
section: The Domain
tags:
  - ddd
  - domain
  - supporting-subdomain
created: 2026-11-14
---

> [!abstract] Chapter 11 — The Domain
> **Important, but not the point.** Supporting subdomains keep the core running; they must be designed well, but they are not where competitive advantage lives.

# 11 — Supporting Subdomain

## Definition

> [!quote] Supporting Subdomain
> These are **important to the business but are not the primary focus**. They need to be well designed and implemented but do not necessarily provide a competitive advantage like the Core Domain does. They may still be **unique to the business**, but they are **not as central to its strategy**.

## Characteristics

> [!info] Features
> - It contains capabilities that **support the main functionality of the system**, but the capability itself was **not designed directly to deliver the core value** to the customer or the business.
> - These capabilities **matter in some businesses** and matter **less in others**.
> - They usually **help the other parts indirectly**, so that the system as a whole works well.

## Examples

| Supporting subdomain | Why it is supporting, not core |
| -------------------- | ------------------------------ |
| **Customer Support** (live chat, phone) | Essential for interacting with customers and solving their problems, but it does not directly create or sell the product |
| **HR Management** (staff, payroll, attendance, admin) | Important, but not part of the main business processes such as sales or production |
| **Customer Feedback / Survey** | Helps improve the service, but does not directly sell or operate the business |

## How to build it

> [!quote] The pragmatic view
> Applications that are **simple CRUD** — basic data, **input channels for information** — but the sophistication is not necessary.
>
> Examples: simple admin panels, data-entry forms, reports whose only job is to move data from a person into the database.

| Aspect | Guidance |
| ------ | -------- |
| Design level | **Simple and clean**, not elaborate. CRUD is usually enough. |
| Testing | Test the rules that matter; do not build a domain layer for a form |
| People | Mid-level developers — the best people belong in the Core ([[09 - Core Subdomain]]) |
| Reuse | Often better to build a small internal tool than to model a business |

> [!tip] Supporting is where you use [[30 - Transaction Script]]
> A supporting subdomain with low complexity and clear use cases is **the textbook case** for a transaction script: one procedure per use case, no aggregates, no events. See also [[29 - Implementing Business Logic]].

> [!warning] Supporting that quietly becomes Core
> If a "supporting" area starts to differentiate the business (customers begin choosing you because of it), it must be **reclassified and re-invested in** — the model should be upgraded, not the label.

## The three types side by side

| | Core | Supporting | Generic |
| --- | --- | --- | --- |
| Competitive advantage | ✅ Yes | ⚠️ Rarely | ❌ No |
| Necessary | ✅ | ✅ | ✅ |
| Unique to the business | Usually | Often | Rarely |
| Complexity | High | Low–medium | High but stable |
| Build or buy | **Build well** | **Build simply** | **Buy** |
| Investment | Maximum | Moderate | Minimum |
| Typical pattern | Rich domain model, aggregates | Transaction Script / CRUD | Off-the-shelf + ACL |

---

**Prev:** [[10 - Generic Subdomain]] · **Index:** [[00 - Index]] · **Next:** [[12 - Subdomain Distilling]]
