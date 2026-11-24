---
title: Immutable Types
chapter: 33
section: Data Types and Parameters
tags:
  - csharp
  - immutable
  - record
created: 2026-11-14
---

> [!abstract] Chapter 33 — Data Types and Parameters
> What **mutable** and **immutable** mean, and why immutable objects make code safer and faster to reason about.

# 33 — Immutable Types

## Mutable vs immutable

> [!quote] Definition
> **Mutable** and **immutable** are English words that mean **"can change"** and **"cannot change"** respectively. The meaning is the same in C#: **mutable** types are those whose data members **can be changed after the instance is created**, while **immutable** types are those whose data members **cannot be changed after the instance is created**.

Translated from the Persian source:

> [!info] Immutable in plain words
> **Immutable** means **"unchangeable"**. Once an object (instance) has been created, **we cannot change the values inside it**.

## Where immutability helps

| Benefit | Why |
| ------- | --- |
| **More safety** | The data is not changed after construction, so nobody can corrupt it later. |
| **Easier debugging** | You are sure the object does not change — its value *is* its state, always. |
| **Better for multi-threaded code** | When data never changes, there are far fewer conflicts between threads — no locks needed to read. |

```csharp
public record Money(decimal Amount, string Currency);      // immutable by default
var price = new Money(100m, "USD");

var discounted = price with { Amount = 90m };              // a NEW object
// price is still 100 USD — nothing was mutated
```

## How to write an immutable type in C#

```csharp
public sealed class Temperature
{
    public double Celsius { get; }

    public Temperature(double celsius) => Celsius = celsius;

    public Temperature ToFahrenheit() =>
        new Temperature(Celsius * 9 / 5 + 32);
}
```

| Technique | Effect |
| --------- | ------ |
| `get`-only / `init`-only properties | no setter after construction |
| `readonly` fields | assigned only in the constructor |
| `readonly struct` | guarantees no mutation, ever |
| `record` (positional) | init-only properties + value equality |
| Collections returning `IReadOnlyList<T>` | caller cannot add/remove |

> [!warning] Immutability is shallow by default
> An immutable object can still hold a **reference to a mutable** object. A `readonly List<Customer>` field stops you from *replacing* the list, but `list.Add(...)` still works. For true immutability use `ImmutableList<T>` / `ImmutableDictionary<TKey,TValue>` from `System.Collections.Immutable`, or expose `IReadOnlyList<T>`.

| Mutable | Immutable counterpart |
| ------- | --------------------- |
| `List<T>` | `ImmutableList<T>` / `IReadOnlyList<T>` |
| `Dictionary<TKey,TValue>` | `ImmutableDictionary<TKey,TValue>` |
| `HashSet<T>` | `ImmutableHashSet<T>` |
| class with setters | `record` with `init` |
| `string` — already immutable ✅ | — |

> [!tip] The `record` + `with` workflow
> This is why `with` exists: instead of mutating an object, you produce a **modified copy**. The compiler-generated `record` gives you that for free — see [[32 - Tuples and Records]].

> [!info] Also read
> [[13 - Interfaces and Required Members]] for `init` and `required`, and [[40 - Lock, Covariance and Contravariance]] for why immutability reduces the need for `lock`.

---

**Prev:** [[32 - Tuples and Records]] · **Next:** [[34 - Parameter Passing]]

#csharp/immutability
