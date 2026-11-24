---
title: Static
chapter: 16
section: Classes and Members
tags:
  - csharp
  - static
created: 2026-11-14
---

> [!abstract] Chapter 16 — Classes and Members
> What `static` means, and the six places you can write it.

# 16 — Static

> [!info] Meaning depends on context
> The Persian note in the source says **"static" takes its meaning from the environment in which it is used** — on a class it means "no instance", on a member it means "shared by all instances".

> [!quote] Definition
> The use of **`static`** is generally related to creating elements that are **shared among all instances of a class**, or that are **accessible without creating an instance** of the class. It is used to create **utility classes**, maintain **global data**, or define **constants**.

## Where `static` can be used

| Form | Meaning |
| ---- | ------- |
| **Static class** | cannot be instantiated, cannot be inherited; holds only static members. |
| **Static member** (field) | one value shared by every instance. |
| **Static constructor** | runs **once**, before the type is used. |
| **Static method** | called on the type, not on an object. |
| **Static property** | type-level property. |
| **Static variable / constant** | type-level storage or compile-time constant. |

```csharp
public static class MathHelper                 // static class
{
    public static double Pi = 3.14159;         // static field (mutable — be careful)
    public const  double E  = 2.71828;         // constant

    static MathHelper() { }                    // static constructor

    public static double CircleArea(double r)  // static method
        => Pi * r * r;

    public static int Calls { get; private set; }   // static property
}
```

## Instance vs static — the mental model

| | Instance member | Static member |
| --- | --------------- | ------------- |
| Belongs to | **each object** | the **type** |
| Access | `obj.Member` | `Type.Member` |
| Lives in | the object on the heap | the type's static storage |
| Number of copies | one per object | exactly **one** |
| Can touch instance members? | ✅ | ❌ (no `this`) |

> [!warning] Common mistakes
> - A **static field is shared state**: two objects writing to it overwrite each other — this is a frequent source of bugs (and of thread-safety problems, see [[40 - Lock, Covariance and Contravariance#Lock|lock]]).
> - A static method **cannot** use `this` or instance members.
> - A **static class** cannot be instantiated or inherited — it exists purely for utilities.

> [!info] Related chapters
> [[18 - Static Constructors]] · [[45 - Static in Memory]] · [[23 - Partial, Sealed and Static Classes]]

---

**Prev:** [[15 - Method Overloading]] · **Next:** [[17 - Constructors]]

#csharp/static
