---
title: Partial, Sealed and Static Classes
chapter: 23
section: Class Types and Extensibility
tags:
  - csharp
  - partial
  - sealed
  - static
created: 2026-11-14
---

> [!abstract] Chapter 23 — Class Types and Extensibility
> Three class flavours: **partial** (split across files), **sealed** (closed for inheritance), **static** (no instances at all).

# 23 — Partial, Sealed and Static Classes

## Partial class

> [!quote] Definition
> A **partial class** allows you to **divide its properties, methods and events into multiple source files**; at **compile time** these files are **combined into a single class**.

```csharp
// Customer.Properties.cs
public partial class Customer
{
    public required string FirstName { get; init; }
    public required string LastName  { get; init; }
}

// Customer.Methods.cs
public partial class Customer
{
    public string FullName => $"{FirstName} {LastName}";
    public void Save() => /* ... */;
}
```

### Key points

- You must use the **`partial`** keyword in **each part** of the class.
- The **name of every part** must be the same, but the **source file name** of each part can be different.
- All parts must be in the **same namespace**.
- Each part must be in the **same assembly / DLL** — you cannot create a partial class across two different class-library projects.
- Each part must have the **same accessibility**.
- If you apply **inheritance or an interface** to one part, the **whole class** gets it (all parts).
- If a part is **`sealed`**, the **entire class** is sealed.
- If a part is **`abstract`**, the **entire class** is abstract.
- *(The source states "inheritance cannot be applied to partial classes" — in C#, inheritance **is** applied to the type as a whole, which is what the next point clarifies.)*

> [!info] Where the compiler itself uses partial classes
> - **WinForms / WPF designer files** (`Form1.Designer.cs`) — your code + generated code.
> - **Source generators** — they add a second part to your class.
> - **`record`** types — the compiler emits an equality part.

## Sealed class

> [!quote] Definition
> **Sealed classes** are used to **restrict the inheritance feature** of object-oriented programming. Once a class is defined as a **sealed class**, it **cannot be inherited**.

### Key points

- A sealed class is created using the **`sealed`** keyword.
- **Access modifiers are not applied** to a sealed class itself *(i.e. `sealed` is combined with the class's own accessibility — `public sealed class`, never just `sealed`)*.
- To access sealed members, you must **create an object** of the class.

```csharp
public sealed class Money          // no class can derive from Money
{
    public decimal Amount { get; init; }
    public string Currency { get; init; } = "USD";
}
```

> [!tip] Why seal?
> Sealing **prevents accidental inheritance**, lets the JIT devirtualise calls, and documents intent. A `sealed override` **stops further overriding** of a virtual member — see [[35 - Packages, virtual and override]].

## Static class

> [!quote] Definition
> A **static class** contains **only static members** and **cannot be instantiated**. It is used to provide **utility functions or constants** accessible **without creating an object** of the class.

```csharp
public static class StringExtensions
{
    public static bool IsNullOrBlank(this string? value)
        => string.IsNullOrWhiteSpace(value);
}
```

| Restriction | Static class |
| ----------- | ------------ |
| Create an instance | ❌ |
| Inherit from it | ❌ |
| Inherit from another class | ❌ |
| Instance members | ❌ |
| Static constructor | ✅ |
| Interfaces | ❌ |

> [!info] Related
> [[16 - Static]] · [[45 - Static in Memory]]

---

**Prev:** [[22 - Classes and Abstract Classes]] · **Next:** [[24 - Extension Methods]]

#csharp/class
