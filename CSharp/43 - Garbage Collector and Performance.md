---
title: Garbage Collector and Performance
chapter: 43
section: Runtime, Memory and Interviews
tags:
  - csharp
  - gc
  - performance
created: 2026-11-14
---

> [!abstract] Chapter 43 — Runtime, Memory and Interviews
> How the **generational GC** works, how to **find bottlenecks**, and three cheap ways to make C# faster.

# 43 — Garbage Collector and Performance

## The generations of the .NET garbage collector

> [!question] What are the different generations in the .NET garbage collector, and why is this generational model important?
> .NET uses a **generational garbage collector** with three generations — **Gen 0**, **Gen 1** and **Gen 2**. Objects are categorised based on their **lifetime**:

| Generation | Lifetime | Collected |
| ---------- | -------- | --------- |
| **Gen 0** | **short-lived** objects (temporary variables) | **frequently** |
| **Gen 1** | **medium-lived** objects | less often |
| **Gen 2** | **long-lived** objects (static data, caches) | rarely (full GC) |

> [!quote] Why it matters
> The generational model **optimises performance** by collecting **short-lived objects frequently** while **avoiding frequent collections of long-lived objects**.

```text
new object ──► Gen 0 ──(survives)──► Gen 1 ──(survives)──► Gen 2
               fast, small             medium              slow, full heap
```

> [!info] The Large Object Heap (LOH)
> Objects **≥ 85 KB** go straight to the **LOH**, which is collected with Gen 2. Big arrays are therefore expensive — pool them.

## Identifying performance bottlenecks

> [!question] How do you identify performance bottlenecks in a C# application?
> Bottlenecks can be identified using **profiling tools** such as **Visual Studio Profiler**, **dotTrace** or **PerfView**. These tools provide detailed insight into **CPU usage, memory allocation, garbage collection and I/O operations**, helping to **pinpoint the slowest parts** of the application.

| Tool | Best for |
| ---- | -------- |
| **Visual Studio Profiler** | CPU & memory, easy entry point |
| **dotTrace / dotMemory** (JetBrains) | deep CPU & allocation analysis |
| **PerfView** | ETW traces, GC and JIT level |
| **BenchmarkDotNet** | micro-benchmarks with statistics |
| `dotnet-counters` / `dotnet-trace` | live production diagnostics |

> [!tip] Measure first
> "Premature optimisation is the root of all evil." Profile → find the **top 3** hotspots → fix → measure again. Optimising code that is 1 % of the runtime is wasted effort.

## Memory pooling

> [!question] What is memory pooling, and how can it be used to optimise performance in C#?
> **Memory pooling** involves **reusing objects or memory buffers** instead of **frequently allocating and deallocating** them. **`ArrayPool<T>`** and **`ObjectPool<T>`** in .NET are examples of pooling mechanisms that can **reduce the pressure on the garbage collector** and **improve performance in high-allocation scenarios**.

```csharp
var pool = ArrayPool<byte>.Shared;
byte[] buffer = pool.Rent(1024);

try
{
    // use buffer
}
finally
{
    pool.Return(buffer, clearArray: true);     // ALWAYS return
}
```

## readonly fields and performance

> [!question] What are the benefits of using `readonly` fields in terms of performance optimisation?
> Marking fields as **`readonly`** allows the compiler to **optimise them more aggressively**, since it guarantees that the value **won't change after initialisation**. This can lead to **better performance**, especially when the field is **frequently accessed**.

| Tool | Effect |
| ---- | ------ |
| `readonly` field | no defensive copies, better inlining, thread-safe publication |
| `readonly struct` | no defensive copies when passed `in` |
| `sealed` class | devirtualisation of calls |
| `Span<T>` / `stackalloc` | no heap allocation for small buffers |
| `StringBuilder` | avoid O(n²) string concatenation |
| `static readonly` vs `const` | see [[20 - Expression-Bodied Members and const]] |

> [!info] Related
> [[38 - Runtime vs Compile Time]] · [[45 - Static in Memory]] · [[40 - Lock, Covariance and Contravariance]]

---

**Prev:** [[42 - params, in and Copy Semantics]] · **Next:** [[44 - Interview Questions]]

#csharp/performance
