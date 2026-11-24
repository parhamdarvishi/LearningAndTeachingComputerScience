---
title: Application Contracts
chapter: 13
section: Application Layer
tags:
  - clean-architecture
  - contracts
  - stable-dependency-principle
  - stable-abstraction-principle
created: 2026-11-14
---

> [!abstract] Chapter 13 — Application Layer
> Why an **`Application.Contracts`** layer appears next to `Application`: it is worth doing **only** if you know *why* — and there are **two reasons**: the **Stable Dependency Principle (SDP)** and the **Stable Abstraction Principle (SAP)**.

# 13 — Application Contracts

## The question

> [!quote] When does `Application.Contracts` appear?
> We see an `Application.Contracts` layer next to layers such as `Application`. This only has value **when we know why it was created** — for **two reasons**:
> - **Stable Dependency Principle (SDP)**
> - **Stable Abstraction Principle (SAP)**

## The two principles

| Principle | Statement | Consequence in this layout |
| --------- | --------- | -------------------------- |
| **Stable Dependency Principle (SDP)** | *Depend in the direction of stability* — a module should depend only on modules **more stable** than itself | The `Contracts` project is **small and rarely changes**, so everything may depend on it safely |
| **Stable Abstraction Principle (SAP)** | *A stable package should be abstract* — stability and abstractness grow together | `Contracts` is **stable**, so it must be made of **abstractions** (interfaces, DTOs, no logic) |

## Why it reduces the dependency on `Application`

> [!important] The purpose
> An `Application.Contracts` layer lets us **know** the dependency of the `Application` layer and **reduce** it — that is the technique we use.

```text
   without Contracts                     with Contracts
   ─────────────────                     ──────────────────────
   WebApi ──► Application                WebApi ──► Application.Contracts
             (full API surface)                       ▲
                                          Application ─┘  (implements it)
```

> [!info] What belongs in `Contracts`
> - **Request / response DTOs** consumed by the Presentation layer.
> - **Interfaces** the Application implements or needs (`IOrderService`).
> - **Integration-event contracts** shared with other systems.
> It contains **no behaviour**, no EF Core, no business logic — only shapes.

## When **not** to add it

> [!warning] The cost
> A separate project adds one more reference for everything and one more place to look. Add it when:
> - several consumers (Web API, a background worker, a second host) share the same request/response shapes, **or**
> - you want the Presentation layer to compile **without** seeing the Application internals.

> [!tip] The test of a healthy `Contracts` project
> It changes **less often** than `Application`. If `Contracts` changes on every feature, the DTOs are leaking the internal model — map them explicitly at the boundary.

> [!info] Related
> Package-stability metrics for this decision: [[16 - Stable Dependency and Stable Abstraction]] · the cohesion side: [[17 - Principle of Package Cohesion]].

---

**Prev:** [[12 - Application Layer]] · **Index:** [[00 - Index]] · **Next:** [[14 - Infrastructure Layer]]

#clean-architecture/contracts
