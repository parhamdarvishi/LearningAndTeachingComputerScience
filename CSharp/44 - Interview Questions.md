---
title: Interview Questions
chapter: 44
section: Runtime, Memory and Interviews
tags:
  - csharp
  - interview
created: 2026-11-14
---

> [!abstract] Chapter 44 — Runtime, Memory and Interviews
> A single page of the **questions this material answers** — with a one-line answer and a link to the full note.

# 44 — Interview Questions

> [!tip] How to use this page
> Read the question, answer it **out loud** in two sentences, then follow the link only if you were unsure.

## Language & OOP

> [!question] What is the difference between `abstract` classes and `interfaces`, and when would you use each?
> An abstract class can provide **implementation + abstract members**; an interface defines a **contract** (with optional default implementations since C# 8). Use an abstract class for **shared behaviour**, an interface for a **capability**.
> → [[22 - Classes and Abstract Classes#Abstract class vs interface]]

> [!question] What is the difference between overloading and overriding?
> **Overloading** = same name, different parameters, resolved at **compile time**. **Overriding** = same signature, new implementation, resolved at **runtime**.
> → [[15 - Method Overloading]] · [[35 - Packages, virtual and override]]

> [!question] What is the difference between `const` and `readonly`?
> `const` is a **compile-time** constant baked into the callers; `readonly` is a **runtime** constant assigned at declaration or in a constructor.
> → [[20 - Expression-Bodied Members and const]]

> [!question] What is the difference between a value type and a reference type?
> Value types (`int`, `struct`, `enum`) copy the **value**; reference types (`class`, `array`, `record class`) copy the **reference**. Objects live on the heap.
> → [[05 - Class and Object#Objects are reference types]]

> [!question] What is the difference between a `record` and a `class`?
> A `record` has **value equality**, prints its members, and supports `with`; use it for **immutable data models**. A `class` is for **identity and behaviour**.
> → [[32 - Tuples and Records]]

## Runtime & memory

> [!question] What is the difference between `Task` and `Thread`?
> `Task` is a high-level, thread-pool based abstraction with **continuations, return values and cancellation**; `Thread` is a raw OS thread. Prefer `Task`.
> → [[41 - Disposable, Volatile and Async Streams#Task vs Thread]]

> [!question] What is `IDisposable` and what is `using` for?
> `IDisposable` releases **unmanaged resources**; `using` guarantees `Dispose()` is called at the end of the scope.
> → [[41 - Disposable, Volatile and Async Streams#IDisposable and the using statement]]

> [!question] What is the `volatile` keyword for?
> It forces **reads and writes of a field to go to memory** (visibility across threads) — it does **not** make compound operations atomic.
> → [[41 - Disposable, Volatile and Async Streams#The volatile keyword]]

> [!question] What are asynchronous streams?
> **C# 8** `IAsyncEnumerable<T>` + `await foreach` — process items **as they are produced** instead of waiting for the whole collection.
> → [[41 - Disposable, Volatile and Async Streams#Asynchronous streams]]

> [!question] What are the GC generations and why do they exist?
> **Gen 0/1/2** by object lifetime — collect short-lived objects frequently, long-lived ones rarely. Cheap collections, better throughput.
> → [[43 - Garbage Collector and Performance]]

## Design & performance

> [!question] What is covariance and contravariance?
> **Covariance** (`out`) lets a more-derived output type be used; **contravariance** (`in`) lets a less-derived input type be used. They apply to **generics, delegates and interfaces**.
> → [[40 - Lock, Covariance and Contravariance#Covariance and contravariance]]

> [!question] What is a shallow copy vs a deep copy?
> Shallow copies the **top-level object** (nested references are shared); deep copies the **whole graph**. Note: `with` on a record is **shallow**.
> → [[42 - params, in and Copy Semantics#Shallow copy vs deep copy]]

> [!question] What is memory pooling?
> Reusing buffers instead of allocating/deallocating — `ArrayPool<T>`, `ObjectPool<T>` — which **lowers GC pressure** in high-allocation code.
> → [[43 - Garbage Collector and Performance#Memory pooling]]

> [!question] How do you find performance bottlenecks?
> With **profiling tools** (VS Profiler, dotTrace, PerfView) measuring **CPU, allocations, GC and I/O** — measure before you optimise.
> → [[43 - Garbage Collector and Performance#Identifying performance bottlenecks]]

> [!question] What are the benefits of `readonly` fields for performance?
> They let the compiler optimise more aggressively (no defensive copies, better inlining) — especially when the field is **frequently accessed**.
> → [[43 - Garbage Collector and Performance#readonly fields and performance]]

## SOLID

> [!question] Explain SOLID in one line each.
> **SRP** one reason to change · **OCP** extend, don't modify · **LSP** subtype must be substitutable · **ISP** small interfaces · **DIP** depend on abstractions.
> → [[39 - SOLID Principles]]

---

**Prev:** [[43 - Garbage Collector and Performance]] · **Next:** [[45 - Static in Memory]]

#csharp/interview
