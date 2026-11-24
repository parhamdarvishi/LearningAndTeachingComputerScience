---
title: What is DDD
chapter: 3
section: Foundations
tags:
  - ddd
  - foundations
  - definition
created: 2026-11-14
---

> [!abstract] Chapter 03 — Foundations
> DDD is a **software design approach** whose single focus is **getting the relationships right** — between the model and the business, between the language and the code, between the teams.

# 03 — What is Domain-Driven Design?

## The one-sentence definition

> **DDD is a software design approach that focuses on modeling the software to match the domain — the subject area the software is intended for.**

## The focus

> [!important] The focus of DDD is to **fix the relationships**
> Not to fix the code, not to fix the architecture, not to fix the process. DDD's focus is to make the **relationships correct**:
> - relationship between **business people and developers**;
> - relationship between the **language** and the **model**;
> - relationship between the **model** and the **code**;
> - relationship between **bounded contexts**.

## The three questions

Every DDD discussion returns to the same three questions, always in this order:

| Order | Question               | What it produces                                        |
| :---: | ---------------------- | ------------------------------------------------------- |
|   1   | **What** (*chee chiz*) | The domain, the subdomains, the model                   |
|   2   | **Why** (*chera*)      | The business value, the core domain, the priority       |
|   3   | **How** (*chegune*)    | The patterns: aggregates, events, services, integration |

> [!warning] The classic mistake
> Teams jump straight to **How** — "we need CQRS, aggregates and MediatR" — before answering **What** and **Why**. Tactical patterns applied to the wrong or unimportant problem produce a beautiful, expensive model of nothing.

## What DDD is not

| DDD is | DDD is not |
| ------ | ---------- |
| A **design approach / philosophy** | A framework or a library |
| A way of **modelling** the business | A folder structure (Domain / Application / Infrastructure) |
| A collaboration **method** with domain experts | Something a single architect can do alone |
| A response to **complexity** | A default for every project (see [[30 - Transaction Script]]) |

## Positioning

> [!info] Where DDD sits
> DDD sits **above** architecture. It does not tell you whether to use microservices, monolith or serverless; it tells you **where the boundaries are** and **what to put inside them**. See [[04 - DDD vs Microservices]] and [[21 - Integration of Bounded Contexts]].

---

**Prev:** [[02 - History]] · **Index:** [[00 - Index]] · **Next:** [[04 - DDD vs Microservices]]
