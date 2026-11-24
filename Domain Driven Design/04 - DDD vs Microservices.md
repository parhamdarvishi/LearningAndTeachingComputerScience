---
title: DDD vs Microservices
chapter: 4
section: Foundations
tags:
  - ddd
  - foundations
  - microservices
  - architecture
created: 2026-11-14
---

> [!abstract] Chapter 04 — Foundations
> Two things that are constantly confused: **DDD is a design approach**, **microservices is an architectural style** — and the second one is far easier to adopt than the first.

# 04 — DDD vs Microservices

## Type and category

### Domain-Driven Design (DDD)

- **Type:** **Design approach / concept / philosophy**
- **Category:** a **conceptual approach** for designing software systems based on the business domain they aim to serve.

### Microservices

- **Type:** **Architectural style**
- **Category:** an **architecture** for structuring a software system.

## Definitions

> [!quote] What is DDD?
> DDD is a set of principles and practices aimed at designing software by closely aligning the software model with the business domain. The primary goal of DDD is to create a **shared understanding of the business logic** and to structure the system so that it reflects the real-world business domain as accurately as possible.

> [!quote] What is Microservices?
> Microservices is an architectural style in which a software system is divided into **small, independently deployable services**. Each service corresponds to a specific business functionality (user management, payment processing, …) and is typically built, deployed and maintained by a small, autonomous team.

## Side-by-side

| Aspect | **DDD** | **Microservices** |
| ------ | ------- | ----------------- |
| Type | Design approach / philosophy | Architectural style |
| Answers | **What** the model should be, **why**, and **where the boundaries are** | **How** the system is deployed and structured |
| Unit of division | **Bounded Context** (logical) | **Service** (physical / deployable) |
| Driven by | Business domain and language | Operational and organisational concerns |
| Failure if applied alone | Beautiful model, monolithic deployment | Distributed mess — services with no clear boundaries |
| Cost of adoption | High: requires domain experts and time | Low to start, high to operate |

## How DDD and Microservices relate

> [!important] DDD and microservices together
> DDD is often used **in the design phase of microservices**. DDD helps identify the **bounded contexts** — the logical boundaries of services — and microservices often align with these bounded contexts.
>
> So: **DDD provides the methodology to divide the domain into smaller parts**, and **microservices provide the architectural pattern to implement these smaller, independent services**.

```text
        DDD (design time)                 Microservices (run time)
   ┌──────────────────────┐          ┌──────────────────────────┐
   │  Domain              │          │  Service A   Service B   │
   │   ├── Subdomain A ───┼─────────►│  (owns its data)         │
   │   ├── Subdomain B ───┼─────────►│  Service C               │
   │   └── Subdomain C ───┼─────────►│                          │
   └──────────────────────┘          └──────────────────────────┘
```

> [!warning] The direction matters
> **DDD → microservices** works. **Microservices → DDD** does not: if you split first and model later, you get services whose boundaries were chosen by a deployment diagram instead of by the business. The result is a distributed monolith.

> [!tip] Practical rule
> If you cannot name the **bounded context** a service belongs to, you do not yet know why that service exists.

## Pattern vocabulary: strategic vs tactical

The DDD patterns themselves split in two groups:

| Group | Question it answers | Examples |
| ----- | ------------------- | -------- |
| **Strategic patterns** | **What** and **why** with respect to the business | Domain, Subdomain, Core Domain, Bounded Context, Ubiquitous Language, Context Map |
| **Tactical patterns** | **How** we implement it | Entity, Value Object, Aggregate, Domain Event, Domain Service, Repository |

> **Strategic patterns** — what and why relative to the business.
> **Tactical patterns** — how we do the implementation.

> [!info] The picture from Evans' book
> The strategic phase is **identifying the boundaries of subdomains** and **finding the ubiquitous language**, using the patterns from Evans' book. Both are about *discovering* — not about *writing code*.

---

**Prev:** [[03 - What is DDD]] · **Index:** [[00 - Index]] · **Next:** [[05 - Strategic vs Tactical Design]]
