---
title: Expression-Bodied Members and const
chapter: 20
section: Classes and Members
tags:
  - csharp
  - syntax
  - const
  - readonly
created: 2026-11-14
---

> [!abstract] Chapter 20 — Classes and Members
> The `=>` shorthand, then **`const` vs `readonly`** — one of the most asked C# questions.

# 20 — Expression-Bodied Members and const

## Expression-bodied members

> [!quote] Definition
> Expression-bodied members allow **concise syntax** for methods, properties and other members when the implementation is a **single expression**. They simplify the code and enhance readability.

```csharp
public class Circle
{
    public double Radius { get; init; }

    public double Area => Math.PI * Radius * Radius;          // property
    public double Diameter() => Radius * 2;                   // method
    public void Shrink(double by) => Radius -= by; /* ... */  // works for void too
    public override string ToString() => $"Circle({Radius})"; // override
    public static Circle Unit => new() { Radius = 1 };        // static
}
```

| Member | Expression-bodied form |
| ------ | ---------------------- |
| Method | `public int Square(int x) => x * x;` |
| Property (get-only) | `public int Count => _items.Count;` |
| Property with accessors | `public int X { get => _x; init => _x = value; }` |
| Constructor | `public Point(int x, int y) => (_x, _y) = (x, y);` |
| Destructor | `~Point() => Console.WriteLine("bye");` |
| Indexer | `public int this[int i] => _items[i];` |

> [!tip] When **not** to use `=>`
> Use it only for a **single expression**. Multi-statement bodies, `try`/`catch`, loops and `if`/`else` chains belong in a normal `{ }` body.

## const

> [!quote] Definition
> **`const`** declares **immutable values which are known at compile time** and **do not change for the life of the program**.

```csharp
const double Pi = 3.14159;
```

### Restrictions

- You **cannot** use a constant for your **parameters**.
- You **cannot** use a constant for a **return value**.
- A constant **cannot refer to an object** (only compile-time primitives, `string`, `null`, and enums).
- To make a **field** constant, you must also name the declaring class when you use it.

```csharp
Console.WriteLine($"{bob.Name} is a {Person.Species}");   // Person.Species — class name required
```

## const vs readonly

> [!question] What is the difference between `const` and `readonly` in C#, and when would you use each?
> **`const`** is a **compile-time constant**: its value is fixed and known at compile time and cannot be modified. It must be **initialised at the time of declaration**.
> **`readonly`** is a **runtime constant**, which can be assigned either **at the time of declaration or inside a constructor**. `readonly` lets you set values **dynamically during object instantiation** but prevents modification afterwards.

| | `const` | `readonly` |
| --- | ------- | ---------- |
| Evaluated | compile time | runtime |
| Can be `static`? | implicitly static | both (`static readonly` or instance) |
| Allowed types | primitives, `string`, `enum`, `null` | **any** type |
| Can call a method for its value | ❌ | ✅ |
| Assigned in constructor | ❌ | ✅ |
| Stored per instance | no | yes (unless static) |
| Changing it in an assembly rebuilds callers | ✅ (value is baked into the consumer) | ❌ |

```csharp
public class Report
{
    public const string Title = "Sales";                  // compile-time
    public static readonly DateTime CreatedAt = DateTime.UtcNow;   // runtime
    public readonly Guid Id = Guid.NewGuid();             // per instance

    public Report() { /* Id may be reassigned here */ }
}
```

> [!danger] The `const` versioning trap
> Because `const` values are **copied into the consuming assembly** at compile time, changing a `public const` in a library does **not** affect already-compiled clients until they are **rebuilt**. For public API values, prefer `static readonly`.

---

**Prev:** [[19 - Properties, Indexers and Accessors]] · **Next:** [[21 - The this Keyword and JSON]]

#csharp/syntax
