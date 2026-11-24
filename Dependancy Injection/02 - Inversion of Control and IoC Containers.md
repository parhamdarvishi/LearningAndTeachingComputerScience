---
title: Inversion of Control and IoC Containers
chapter: 2
section: Foundations
tags:
  - dependency-injection
  - inversion-of-control
  - dip
  - ioc-container
created: 2026-11-15
---

> [!abstract] Chapter 2 — Foundations
> **Inversion of Control** moves the decision *"who creates and calls what"* out of your class and into a **container**. The class no longer says `new DependencyA()`; the container hands it the dependency.

# 2 — Inversion of Control and IoC Containers

## The classic (non-inverted) version

> [!quote] The picture the source draws
> `MyClass` **creates** `DependencyA` itself — it is coupled to the concrete class and to the act of construction.

> [!example] Before — the class is in control
> ```csharp
> public class MyClass
> {
>     private readonly DependencyA _dependency;
>
>     public MyClass()
>     {
>         _dependency = new DependencyA();   // ❌ the class controls creation
>     }
> }
> ```

## The inverted version

> [!important] Control is inverted
> The dependency is **given** to the class from the outside. The class only knows *what it needs*, never *how to build it*.

> [!example] After — the container is in control
> ```csharp
> public class MyClass
> {
>     private readonly IDependencyA _dependency;
>
>     public MyClass(IDependencyA dependency)   // ✅ injected from outside
>     {
>         _dependency = dependency;
>     }
> }
> ```

| | Traditional control | Inverted control (IoC) |
| --- | --- | --- |
| Who creates the dependency? | the class (`new`) | the **container / injector** |
| What does the class know? | the concrete type | an **abstraction** (`IDependencyA`) |
| Replaceable in a test? | ❌ needs the real class | ✅ a fake / mock is passed in |
| Lifetime whose job is it? | nobody — it leaks | the container (`AddScoped`, …) |
| Direction of the arrow | class → dependency (concrete) | container → class |

## IoC and DIP are not the same thing

> [!info] Two different ideas, often confused
> - **IoC (Inversion of Control)** is a *mechanism*: the framework calls your code, and the container builds the graph. It can be achieved by DI, by a factory, by events, or by a template method.
> - **DIP (Dependency Inversion Principle)** is a *principle*: high-level policy must not depend on low-level detail; **both** depend on abstractions.
>   `MyClass` depending on `IDependencyA` instead of `DependencyA` is the DIP part; the container *satisfying* that dependency is the IoC part.

> [!tip] Rule of thumb
> DI without an abstraction gives you IoC but **not** DIP — you still cannot substitute the implementation. The two are normally used together: **abstraction in the constructor + registration in the container**.

> [!warning] Don't invert into a Service Locator
> Pulling dependencies from the container inside the class (`provider.GetService<T>()`) inverts control but **hides** the dependencies. Prefer constructor injection, which shows them in the public signature.

```text
   IoC (mechanism)                      DIP (principle)
   ─────────────────                    ───────────────────────────
   "someone else builds        +        "only abstractions cross the
    and calls my code"                  boundary: IDependencyA, not DependencyA"
                \                      /
                 └────►  DI (pattern) ◄────┘
                          constructor / setter / method
```

> [!info] Next
> What goes wrong *without* them: [[03 - Tight Coupling and the DI Design Pattern]].

---

**Prev:** [[01 - Dependency Injection Principles]] · **Index:** [[00 - Index]] · **Next:** [[03 - Tight Coupling and the DI Design Pattern]]

#dependency-injection/foundations
