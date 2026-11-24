---
title: Dependency Injection Principles
chapter: 1
section: Foundations
tags:
  - dependency-injection
  - design-principle
  - design-pattern
  - inversion-of-control
created: 2026-11-15
---

> [!abstract] Chapter 1 — Foundations
> A **design principle** gives high-level guidelines; a **design pattern** is a reusable solution to a recurring problem. Dependency Injection lives on three levels at once: a **principle**, a **pattern**, and a **framework feature**.

# 1 — Dependency Injection Principles

## Principle or pattern?

> [!quote] The two definitions from the source
> **Design Principle:** Provides some high-level guidelines.
> **Design Pattern:** Reusable solutions to the problems.

| Term | What it is | Nature | Example in this material |
| ---- | ---------- | ------ | ------------------------ |
| **Design principle** | A guideline you follow while designing | advice, language-independent | *Inversion of Control*, *Dependency Inversion Principle* |
| **Design pattern** | A named, reusable solution to a concrete problem | recipe with a shape | *Dependency Injection*, *Service Locator* |
| **Framework** | Running code that calls your code | concrete tool | the built-in IoC container of ASP.NET Core |

> [!info] Why the distinction matters
> A **principle** can never be "implemented"; it can only be **respected** or **violated**. A **pattern** can be implemented in many different ways. This is why DI shows up in this material both as a *rule of design* (DIP) and as *working code* (`builder.Services.AddScoped<T>()`).

## The same idea appears at three levels

> [!example] The conceptual map of the whole material
> ```text
>   Inversion of Control (IoC)        ← mechanism   : who creates / calls?
>     └── Dependency Inversion Principle (DIP)  ← principle : depend on abstractions
>           └── Dependency Injection (DI)       ← pattern   : the dependency is pushed in
>                 └── IoC Container             ← framework : IServiceCollection + IServiceProvider
> ```

| Level | Question it answers | Covered in |
| ----- | ------------------- | ---------- |
| **IoC** | *Who* is in control of the flow — my class or the framework? | [[02 - Inversion of Control and IoC Containers]] |
| **DIP** | *What* should my class depend on — a concrete class or an abstraction? | [[02 - Inversion of Control and IoC Containers]] |
| **DI** | *How* does the dependency arrive — constructor, setter, method? | [[04 - Types of Dependency Injection]] |
| **Container** | *Where* is the mapping interface → implementation registered? | [[07 - Important Interfaces and Classes]] |

> [!tip] The one-sentence version
> **DI is a design pattern used to implement IoC**: instead of the client saying `new SqlLogger()`, the injector *hands* it an `ILogger`.

> [!info] Next
> The mechanism behind the pattern — and the principle it enforces: [[02 - Inversion of Control and IoC Containers]].

---

**Index:** [[00 - Index]] · **Next:** [[02 - Inversion of Control and IoC Containers]]

#dependency-injection/foundations
