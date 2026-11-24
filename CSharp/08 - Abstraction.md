---
title: Abstraction
chapter: 8
section: The Four Pillars of OOP
tags:
  - csharp
  - oop
  - abstraction
created: 2026-11-14
---

> [!abstract] Chapter 08 — The Four Pillars of OOP
> **Abstraction** keeps the idea and throws away the noise: the mental model, the `abstract` keyword, and the balance between power and reuse.

# 08 — Abstraction

> [!quote] Definition
> Abstraction is about **capturing the core idea of an object** and **ignoring the details or specifics**.

## Part 01 — The mental model

In programming we use abstraction to **order our thoughts** and **design the system**. It is one of the main foundations of object-oriented programming.

> [!example] "Think of a person"
> If I say *"a person"*, you understand me — even though I did not say **which** person. I did not describe them: not man or woman, tall or short. You may have imagined a specific person, but I do not need to know the person you imagined, because **you know the concept of a person**.
>
> You understand the abstract concept *"person"* because you have met enough real people to build the concept. That is abstraction: instead of one particular example, we focus on the **essential features** of things.

> [!info] What abstraction automatically removes
> Your mental pattern of a person may include a name, a gender and a height — but it probably does *not* include a scent, a taste or decorations. Those details are irrelevant to the concept, so the mind drops them. (If I had described a **cookie**, taste and decoration *would* be relevant — context decides what is essential.)

> [!tip] This is what a class is
> Abstraction means the idea or concept of a person **completely separate from any particular instance**. That is exactly what we do when we create a **class**: we do not create a separate class for every person in the program — we create **one** `Person` class that describes them all.

## Part 02 — The `abstract` keyword

C# has the **`abstract`** keyword that formalises this concept. If a class is **not** explicitly abstract, it is described as **concrete**.

| Kind | Can be instantiated? | Purpose |
| ---- | -------------------- | ------- |
| **Abstract class** | ❌ No | Base for other classes; may hold incomplete implementation. |
| **Concrete class** | ✅ Yes | Complete; can be used to create objects. |

> [!example] `Stream` is abstract
> Base or superclasses are often abstract. The superclass **`Stream`** is abstract; its subclasses **`FileStream`** and **`MemoryStream`** are **concrete**.

Only **concrete** classes can be used to create objects. Abstract classes can only be used as the **base** for other classes, because they are **missing some implementation**.

```csharp
public abstract class Shape
{
    public abstract double Area();          // no body — subclasses must supply it

    public override string ToString() => $"{GetType().Name}: {Area():0.##}";
}

public class Circle : Shape               // concrete
{
    public double Radius { get; init; }
    public override double Area() => Math.PI * Radius * Radius;
}
```

> [!warning] The balance is tricky
> If you make a class **more abstract**, **more classes** will be able to inherit from it — but at the same time there is **less functionality to share**. Too abstract = an empty contract everyone must re-implement; too concrete = nothing can extend it.

> [!question] Abstract class or interface?
> Answered in detail in [[22 - Classes and Abstract Classes#Abstract class vs interface|Abstract class vs interface]].

---

**Prev:** [[07 - OOP Four Pillars]] · **Next:** [[09 - Encapsulation]]

#csharp/oop/abstraction
