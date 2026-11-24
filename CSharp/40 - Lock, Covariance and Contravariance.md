---
title: Lock, Covariance and Contravariance
chapter: 40
section: Testing, Delegates and SOLID
tags:
  - csharp
  - concurrency
  - lock
  - variance
created: 2026-11-14
---

> [!abstract] Chapter 40 — Testing, Delegates and SOLID
> The **`lock`** statement for mutual exclusion — and **covariance / contravariance** in generics.

# 40 — Lock, Covariance and Contravariance

## Lock Keyword

> [!quote] Definition
> The **`lock`** statement in C# is used to ensure that a block of code is **executed by only one thread at a time**. It helps prevent **race conditions** by ensuring that only one thread can access the locked section of code. `lock` is typically used in scenarios where **shared resources** need to be accessed by **multiple threads simultaneously**.

```csharp
private readonly object _gate = new();
private int _counter;

public void Increment()
{
    lock (_gate)          // only one thread at a time
    {
        _counter++;       // read + write must be atomic as a unit
    }
}
```

> [!warning] The rules of `lock`
> - **Never lock on `this`, `typeof(T)`, or a `string`** — they can be shared outside your class, which invites deadlocks.
> - Lock on a dedicated **`private readonly object`** field.
> - `lock` is **re-entrant** for the same thread, but holds the lock for the **whole block** — keep the block short and never await/do I/O inside it.
> - `lock` (Monitor) works **in-process only** — it does not coordinate between machines or processes.

> [!tip] Prefer lock-free building blocks
> `Interlocked.Increment(ref _counter)`, `ConcurrentDictionary`, `ImmutableXxx`, and immutable types ([[33 - Immutable Types]]) remove the need for locks entirely in many designs.

## Covariance and contravariance

> [!question] What is covariance and contravariance in C#, and how do they apply to generics?
> **Covariance** allows a method to return a **more derived type** than originally specified, while **contravariance** allows a method to accept parameters that are **less derived** than originally specified. In C#, covariance and contravariance are used with **generics, delegates and interfaces**. They allow you to **implicitly convert types in inheritance hierarchies**.

| | **Covariance** | **Contravariance** |
| --- | -------------- | ------------------ |
| Direction | **narrowing** the output (more derived) | **widening** the input (less derived) |
| Keyword | **`out`** | **`in`** |
| Allows | `IEnumerable<Derived>` → `IEnumerable<Base>` | `Action<Base>` → `Action<Derived>` |
| Think | "produces" | "consumes" |

```csharp
IEnumerable<string> strings = new List<string>();
IEnumerable<object> objects = strings;          // ✅ covariance (IEnumerable<out T>)

Action<object>  handleObject  = o => Console.WriteLine(o);
Action<string>  handleString  = handleObject;   // ✅ contravariance (Action<in T>)

Func<string>  makeString = () => "x";
Func<object>  makeObject = makeString;          // ✅ covariance (Func<out TResult>)
```

> [!info] Where the variance keywords appear in the BCL
> | Declaration | Variance |
> | ----------- | -------- |
> | `IEnumerable<out T>` | covariant |
> | `Func<in T, …, out TResult>` | contravariant input, covariant output |
> | `Action<in T>` | contravariant |
> | `IComparer<in T>` | contravariant |
> | `IList<T>` | **invariant** (read **and** write → cannot be safe) |

> [!warning] Invariance is not a bug
> A container you can **write to** cannot be variant — otherwise `IList<object>` would let you put an `int` into a `IList<string>`.

---

**Prev:** [[39 - SOLID Principles]] · **Next:** [[41 - Disposable, Volatile and Async Streams]]

#csharp/concurrency
