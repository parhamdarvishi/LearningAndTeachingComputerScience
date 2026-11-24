---
title: Software Design Principles
chapter: 3
section: Platform and Paradigms
tags:
  - csharp
  - design-principles
  - solid
created: 2026-11-14
---

> [!abstract] Chapter 03 — Platform and Paradigms
> The acronyms a professional developer must know: **SOLID**, **KISS**, **DRY**, **YAGNI** — and why **OOP** helps you keep them.

# 03 — Software Design Principles

## SOLID

> [!quote] SOLID
> SOLID stands for **Single Responsibility**, **Open-Closed**, **Liskov Substitution**, **Interface Segregation** and **Dependency Inversion**. These principles aim to make software designs more robust, scalable and maintainable by focusing on separation of concerns, modularity and loosely coupled components.

| Letter | Principle | One-liner |
| :----: | --------- | --------- |
| **S** | Single Responsibility | A class should have only one reason to change. |
| **O** | Open / Closed | Open for extension, closed for modification. |
| **L** | Liskov Substitution | A subtype must be usable wherever its base type is expected. |
| **I** | Interface Segregation | No client should be forced to depend on methods it does not use. |
| **D** | Dependency Inversion | Depend on abstractions, not on concretions. |

*(Worked examples for each letter are in [[39 - SOLID Principles]].)*

## KISS

> [!tip] Keep It Simple, Stupid
> Simplicity in software design leads to **easier maintenance, debugging and testing**. If two solutions work, the simpler one wins — it is the one that survives the next ten years.

## DRY

> [!tip] Don't Repeat Yourself
> Avoid **duplication of code**. Duplicated logic drifts apart: one copy is fixed, the other is forgotten — and the two versions become inconsistent. Extract the single source of truth.

## YAGNI

> [!warning] You Ain't Gonna Need It
> Avoid adding **unnecessary features or functionality**. Speculative code complicates the codebase, increases maintenance cost, and is usually never used the way it was imagined.

## Why OOP?

Object-oriented programming is one of the most popular and widely used paradigms. Compared to procedural programming:

- OOP is **faster and easier to execute**.
- OOP provides a **clear structure** for programs.
- OOP helps keep the C# code **DRY** — easier to maintain, modify and debug.
- OOP makes it possible to create **fully reusable applications** with less code and a shorter development time.

> [!info] Where these ideas come from
> The source material places these principles at the start of the OOP journey because every later topic — abstraction, inheritance, interfaces — exists to **serve** them.

---

**Prev:** [[02 - Programming Paradigms]] · **Next:** [[04 - How to Develop OOP Applications]]

#csharp/design-principles
