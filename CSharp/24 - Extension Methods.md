---
title: Extension Methods
chapter: 24
section: Class Types and Extensibility
tags:
  - csharp
  - extension-methods
created: 2026-11-14
---

> [!abstract] Chapter 24 — Class Types and Extensibility
> Adding methods to a type **without touching its source code** — and the three situations where you need it.

# 24 — Extension Methods

> [!quote] Definition
> In C#, the **extension method** concept allows you to **add new methods to an existing class or struct without modifying the source code** of the original type. You do **not** require any special permission from the original type, and there is **no need to re-compile** the original type. It was introduced in **C# 3.0**.

```csharp
public static class CustomerExtensions
{
    public static string ToDisplayName(this Customer customer)   // "this" marks the extended type
        => $"{customer.FirstName} {customer.LastName}".Trim();
}

var label = customer.ToDisplayName();     // looks like an instance method
```

## The rules

| Rule | Detail |
| ---- | ------ |
| Container | must be a **static class** |
| Method | must be **static** |
| First parameter | carries the **`this`** modifier and is the extended type |
| Access | only **public** members of the extended type are visible |
| Scope | available where the namespace of the static class is imported (`using`) |
| Precedence | an **instance method always wins** over an extension method with the same signature |
| `null` | an extension method can be called on a `null` reference — it does **not** throw by itself |

## When do we need extension methods?

Translated from the Persian source — the situations where you may want an extension method:

- **You have no access to the source code** of the class (third-party library, framework type, `string`, `DateTime`, `IEnumerable<T>`…).
- **The class is `sealed`**, so you cannot derive from it — but you still want to add a method to it.
- **You want to keep your own code out of the vendor type** — no sub-classing, no wrapper class.

```csharp
// The BCL is sealed and not editable — extensions are the only polite way in
public static class DateTimeExtensions
{
    public static bool IsWeekend(this DateTime value)
        => value.DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday;

    public static DateTime StartOfMonth(this DateTime value)
        => new(value.Year, value.Month, 1);
}
```

> [!warning] Extension methods are not virtual
> They are resolved **statically** (compile time) on the **declared** type of the variable, not the runtime type. `Base b = new Derived(); b.MyExtension();` always calls the version bound to `Base`.

> [!tip] Extension method or instance method?
> If you **own** the type → add a normal method. If you **do not own** the type, or the behaviour is a *utility* that belongs to the caller's domain → extension method. This is the mechanism LINQ itself is built on — see [[28 - LINQ]] and [[29 - LINQ API Enumerable and Queryable]].

---

**Prev:** [[23 - Partial, Sealed and Static Classes]] · **Next:** [[25 - Collections Overview]]

#csharp/extension-methods
