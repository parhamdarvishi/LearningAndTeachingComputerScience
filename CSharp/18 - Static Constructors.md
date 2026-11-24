---
title: Static Constructors
chapter: 18
section: Classes and Members
tags:
  - csharp
  - static
  - constructor
created: 2026-11-14
---

> [!abstract] Chapter 18 — Classes and Members
> The constructor that runs **exactly once** per type — and exactly **when**.

# 18 — Static Constructors

## When to use a static constructor

Use one when you need to:

1. **Initialise static fields**.
2. **Run logic only once per type**.
3. **Enforce initialisation before first use**.

```csharp
public class Config
{
    public static readonly DateTime StartedAt;
    public static readonly string Machine;

    static Config()                        // no modifier, no parameters
    {
        StartedAt = DateTime.UtcNow;
        Machine   = Environment.MachineName;
    }
}
```

## When it runs

> [!info] A static constructor runs **before**
> - the **first access to any static member**,
> - the **first instance creation**,
> - the **first use of the type via reflection**.

> [!warning] Rules to remember
> - It has **no parameters**, **no access modifier**, and **cannot be called explicitly** — only the CLR calls it.
> - If it throws, the type is **permanently unusable** for the rest of the application domain (`TypeInitializationException`).
> - A static constructor **does not** make the class static: an ordinary class can have one.

```csharp
public class BadType
{
    static BadType() => throw new Exception("boom");
}

// new BadType()  →  always throws TypeInitializationException, forever
```

> [!tip] Prefer field initialisers when you can
> If the initialisation is a simple expression, `static readonly T _x = Create();` does the same job with less ceremony. Reach for a static constructor when you need **several coordinated statements** or **exception handling**.

> [!info] Related
> Instance constructors: [[17 - Constructors]]. Where static data lives: [[45 - Static in Memory]].

---

**Prev:** [[17 - Constructors]] · **Next:** [[19 - Properties, Indexers and Accessors]]

#csharp/static
