---
title: Tight Coupling and the DI Design Pattern
chapter: 3
section: Coupling and Injection Types
tags:
  - dependency-injection
  - tight-coupling
  - loose-coupling
  - design-pattern
  - inversion-of-control
created: 2026-11-15
---

> [!abstract] Chapter 3 — Coupling and Injection Types
> **Dependency Injection** is a design pattern used to **reduce the tight coupling between software components**. It is the pattern that implements **Inversion of Control (IoC)**.

# 3 — Tight Coupling and the DI Design Pattern

## The definition

> [!quote] From the source
> **Tight Coupling:** *Dependency Injection Design Pattern is used to reduce the Tight Coupling between the Software Components.*
> **Dependency Injection (DI)** *is a design pattern used to implement **IoC (Inversion of Control)***.

## What tight coupling costs

> [!danger] Symptoms of tight coupling
> - The class cannot be **unit-tested** without the real dependency (a database, a web service, a file system).
> - Changing the dependency's **constructor** breaks every class that calls `new` on it.
> - The dependency's **lifetime** cannot be controlled — you get leaks or duplicated state.
> - Two modules must be **deployed together**, even if one of them never changes.

> [!example] Tightly coupled — the client builds its own dependency
> ```csharp
> public class OrderService
> {
>     public void Place(Order order)
>     {
>         var mailer = new SmtpMailer("smtp.example.com", 587);   // ❌ hard-wired
>         mailer.Send(order.CustomerEmail, "Order placed");
>     }
> }
> ```

> [!example] Loosely coupled — the dependency is injected
> ```csharp
> public class OrderService
> {
>     private readonly IMailer _mailer;
>
>     public OrderService(IMailer mailer) => _mailer = mailer;    // ✅ abstraction only
>
>     public void Place(Order order) =>
>         _mailer.Send(order.CustomerEmail, "Order placed");
> }
> ```

| Aspect | Tight coupling | Loose coupling via DI |
| ------ | -------------- | --------------------- |
| Dependency knowledge | concrete class + its constructor | an interface |
| Testability | needs the real infrastructure | fake / mock injected |
| Replacing an implementation | edit every caller | change one registration line |
| Lifetime | owned ad-hoc by the client | managed by the container |
| Direction | client → implementation | container → client |

> [!info] The role of the abstraction
> DI alone does not decouple anything: `OrderService(IMailer mailer)` still needs someone to supply an `IMailer`. The decoupling comes from the fact that the **only thing the class knows is the interface** — the mapping `IMailer → SmtpMailer` lives in the composition root, not in the business class.

> [!tip] Composition root
> Register everything in **one place** — in ASP.NET Core that is `Program.cs`:
> ```csharp
> builder.Services.AddScoped<IMailer, SmtpMailer>();
> builder.Services.AddScoped<OrderService>();
> ```

> [!info] Next
> The three ways the dependency can arrive: [[04 - Types of Dependency Injection]].

---

**Prev:** [[02 - Inversion of Control and IoC Containers]] · **Index:** [[00 - Index]] · **Next:** [[04 - Types of Dependency Injection]]

#dependency-injection/coupling
