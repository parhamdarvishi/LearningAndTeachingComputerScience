---
title: Up and Running Steps
chapter: 29
section: Microservices
tags:
  - architecture
  - microservices
  - seed
  - roadmap
created: 2026-11-15
---

> [!abstract] Chapter 29 — Microservices
> Microservices are **not** started with code. The order is: **team design → microservice design → data design → cloud platform → development → release and change**. The **SEED(S)** method (**Seven Essential Evolutions of Design**) gives the step-by-step path from **actors** to **implementing microservices**.

# 29 — Up and Running Steps

## The order of work

> [!important] Up and running steps
> 1. Team design
> 2. Microservice design
> 3. Data design
> 4. Cloud platform
> 5. Microservice development
> 6. Release and change

| Step | Question answered | Detail |
| ---- | ----------------- | ------ |
| 1 | *Who builds it?* | → [[30 - Good Decision Attributes]] |
| 2 | *What are the services?* | → [[31 - Microservice Design Concerns]] |
| 3 | *Who owns which data?* | → [[31 - Microservice Design Concerns]] |
| 4 | *Where does it run?* | Cloud platform, automation, environments |
| 5 | *How is it written?* | Per-service pipelines, contracts, tests |
| 6 | *How does it change safely?* | Versioning, rolling releases, observability |

> [!warning] Skipping step 1 or 3
> Teams and data ownership are the two things that **cannot be refactored cheaply** later. Starting with development almost always produces a **distributed monolith** — see [[12 - Service-Based Architecture Style]].

## SEED(S) — Seven Essential Evolutions of Design

> [!quote] The seven steps
> 1. **Identifying actors**
> 2. **Identifying jobs that actors have to do**
> 3. **Discovering interaction patterns** with sequence diagrams
> 4. **Deriving high-level actions and queries** based on jobs to be done (JTBDs) and the interaction patterns
> 5. **Describing each query and action as a specification**, with an open standard (such as the **OpenAPI Specification [OAS]** or **GraphQL schemas**)
> 6. **Getting feedback on the API specification**
> 7. **Implementing microservices**

```text
  Actors ──► Jobs (JTBD) ──► Interaction patterns ──► Actions & Queries
                                                          │
                                     OpenAPI / GraphQL ◄──┘
                                            │
                                     Feedback ──► Implement
```

> [!tip] Why the API comes before the implementation
> Steps 4–6 are a **contract-first** design: the specification is the boundary between teams, so it must be reviewed **before** anybody writes a service. That is what makes the services **independently deployable** in practice.

> [!example] A single actor
> **Actor:** customer. **Job:** track my order. **Interaction:** *customer → order tracking → courier status*. **Queries:** `GET /orders/{id}/status`. **Spec:** OAS document reviewed by the courier team → then implemented in the tracking service.

> [!info] Next
> What makes a decision record usable → [[30 - Good Decision Attributes]].

---

**Prev:** [[28 - Microservices]] · **Index:** [[00 - Index]] · **Next:** [[30 - Good Decision Attributes]]

#architecture/microservices
