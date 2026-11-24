---
title: Advantages and Disadvantages
chapter: 3
section: Foundations
tags:
  - clean-architecture
  - trade-offs
  - maintainability
  - testability
created: 2026-11-14
---

> [!abstract] Chapter 3 — Foundations
> What you **gain** — maintainability, patterns, DI, modularity, testability — and what you **pay** — abstraction and indirection, DI overhead, complexity, and AI tokens.

# 3 — Advantages and Disadvantages

## Advantages

> [!success] What Clean Architecture gives you
> - Code remains **maintainable and extensible** over time by **separating concerns**.
> - It **encourages the use of**
>   - **Design patterns**
>   - **Dependency injection**
>   - **Inversion of control**
> - **Modularity**
> - **Testability**

## Disadvantages

> [!danger] What Clean Architecture costs
> - **Increased abstraction and indirection**
> - **Dependency injection overhead**
> - **Increased complexity**
> - **AI tokens** — the *"AI tokens"* bullet of the source: more files, more layers and more boilerplate mean more context for a human to read and more tokens for a model to consume.

## The trade-off table

| Aspect | ✅ Advantage | ⚠️ The price you pay | Typical symptom |
| ------ | ----------- | -------------------- | --------------- |
| **Separation of concerns** | Each layer has one reason to change | More projects and more files | A small feature touches 4 projects |
| **Design patterns** | Known, testable solutions | Patterns used for their own sake | An interface with one implementation and no test double |
| **Dependency injection** | Loose coupling, replaceable parts | Composition-root overhead | `Program.cs` grows into a registration wall |
| **Inversion of control** | The core defines the ports | Indirection when reading the code | *"Ctrl-click"* jumps through three interfaces |
| **Modularity** | Compile-time boundaries | More project references to maintain | Boundary leaks the moment a `using` is added |
| **Testability** | Domain tests without a database | Test setup for the outer layers | Fixtures for pure business rules |
| **AI tokens / context** | — | Larger codebase surface | More files to read before touching a rule |

> [!warning] When the costs win
> If the application is a small **CRUD API** with no real business rules, Clean Architecture adds **ceremony without protection**. The value grows with the **amount and lifetime of the business rules** — not with the size of the code base.

> [!tip] Rule of thumb
> Adopt the **dependency direction** and the **Domain layer** first. Add the layers that pay for themselves: `Contracts` when another consumer appears ([[13 - Application Contracts]]), an `Infrastructure` adapter when a technology must be replaceable ([[14 - Infrastructure Layer]]).

> [!info] Next
> The one rule that makes the whole thing work: [[04 - The Dependency Rule]].

---

**Prev:** [[02 - The Four Layers]] · **Index:** [[00 - Index]] · **Next:** [[04 - The Dependency Rule]]

#clean-architecture/trade-offs
