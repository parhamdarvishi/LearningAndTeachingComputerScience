---
title: Architecture Characteristics
chapter: 6
section: Foundations
tags:
  - architecture
  - characteristics
  - ilities
  - criteria
created: 2026-11-15
---

> [!abstract] Chapter 6 — Characteristics
> A software solution consists of **domain requirements** *and* **architecture characteristics**. An architecture characteristic must meet **three criteria**: it specifies a **non-domain design consideration**, it **influences some structural aspect** of the design, and it is **critical or important to application success**.

# 6 — Architecture Characteristics

## Why they exist

> [!quote] From the source
> A software solution consists of **both domain requirements and architecture characteristics**.

**Domain requirements** describe *what* the business wants (*"a customer can place an order"*). **Architecture characteristics** describe *how well* the system must do everything (*"it must survive a node failure"*, *"it must stay fast under load"*). Neither is optional.

## The three criteria

> [!important] An architecture characteristic meets three criteria
> 1. **Specifies a non-domain design consideration.**
> 2. **Influences some structural aspect of the design.**
> 3. **Is critical or important to application success.**

| # | Criterion | Test it with |
| :-: | --------- | ------------ |
| 1 | Non-domain | *Is this about the business or about the system?* |
| 2 | Structural impact | *Would ignoring it change components, boundaries or deployment?* |
| 3 | Critical to success | *Would the project fail without it?* |

> [!example] Applying the test
> *"The UI must be dark mode"* → **not** an architecture characteristic (domain/UX, no structural impact, not critical).
> *"The system must remain available during a database failover"* → **is** an architecture characteristic (non-domain, forces replication and failover components, business-critical).

## Types of characteristics

| Type | Short description | Note |
| ---- | ----------------- | ---- |
| **Operational** | How the system *behaves at runtime* | [[07 - Architecture Characteristics Types]] |
| **Structural** | How the system is *built, installed and evolved* | [[07 - Architecture Characteristics Types]] |
| **Cross-cutting** | Concerns that cut *across* every layer | [[07 - Architecture Characteristics Types]] |

> [!warning] Vague characteristics are useless
> *"The system must be fast"* cannot be designed or tested. **"95th percentile response time under 200 ms at 5 000 concurrent users"** can. Make every characteristic **measurable** — see [[14 - Asynchronous Capabilities and Variance]] for what happens when it cannot be met.

> [!info] Next
> The full list of `-ilities`, grouped by type → [[07 - Architecture Characteristics Types]].

---

**Prev:** [[05 - Modularity]] · **Index:** [[00 - Index]] · **Next:** [[07 - Architecture Characteristics Types]]

#architecture/characteristics
