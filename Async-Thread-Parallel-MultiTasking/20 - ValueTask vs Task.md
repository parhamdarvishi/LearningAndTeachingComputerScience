---
title: ValueTask vs Task
chapter: 20
section: Asynchrony in CSharp
tags:
  - async
  - task
  - valuetask
  - performance
created: 2026-11-15
---

> [!abstract] Chapter 20 — Asynchrony in CSharp
> `ValueTask` is a **struct** version of `Task` that avoids a heap allocation when the result is already available — a performance tool with strict usage rules.

# 20 — ValueTask vs Task

## The heading in the source

> [!quote] From the source
> The source carries the heading **`ValueTask<T>` vs `Task<T>`**; this note answers it explicitly.

## Question

> [!quote] From the source
> **What is the purpose of `ValueTask` in asynchronous programming, and when should it be used instead of `Task`?**
>
> `ValueTask` is a struct-based alternative to `Task` that can improve performance when the result is available **synchronously**. It should be used when the operation completes **synchronously most of the time**, as it avoids heap allocations associated with `Task`.

## Comparison

| | **`Task<T>`** | **`ValueTask<T>`** |
| --- | ------------- | ------------------ |
| Kind | **class** (reference type) | **struct** (value type) |
| Allocation when completed synchronously | **one allocation** + state machine | **zero** (result stored inline) |
| Can be awaited twice? | **yes** | **no** — await **once** only |
| Can be stored / cached / shared? | yes | **no** — it may wrap a pooled source |
| Combine with `Task.WhenAll`? | yes | **no** — convert with `.AsTask()` first |
| Safe default | ✅ | ⚠️ only in hot paths |

```csharp
// Task<T>: allocates even when the value is already there
public Task<int> GetCachedAsync(string key) =>
    _cache.TryGetValue(key, out var v)
        ? Task.FromResult(v)          // ← heap allocation for every hit
        : LoadFromDatabaseAsync(key);

// ValueTask<T>: no allocation on the synchronous path
public ValueTask<int> GetCachedAsyncFast(string key) =>
    _cache.TryGetValue(key, out var v)
        ? new ValueTask<int>(v)       // ← inline, zero allocation
        : new ValueTask<int>(LoadFromDatabaseAsync(key));
```

> [!danger] The rules of `ValueTask`
> 1. **`await` it exactly once.** A second `await` may observe a recycled buffer or throw.
> 2. **Do not** store it in a field, cache it, or return the same instance to two callers.
> 3. **Do not** call `.Result` / `.GetAwaiter().GetResult()` on it unless you know it is completed.
> 4. Need any of the above? Call **`.AsTask()`** and use the `Task` from then on.

> [!info] Why the allocation matters at all
> On a hot path that hits a cache thousands of times per second, `Task.FromResult` produces **thousands of objects per second** that the GC must collect. `ValueTask` removes that garbage. On a cold path — one call per request — the allocation is noise, and the extra rules are pure risk. **Default to `Task`.**

> [!tip] Where the BCL uses it
> `Channel<T>.ReadAsync`, `IAsyncEnumerator<T>.MoveNextAsync`, `Socket.ReceiveAsync` overloads and `Stream.ReadAsync` on some implementations return `ValueTask`/`ValueTask<int>` — precisely because they very often complete synchronously.

> [!warning] Not the same as `.ConfigureAwait(false)`
> People often reach for `ValueTask` to “speed up async”. Unless you have **measured** the allocations, the win is negligible and the risk is real. Profile first (`dotnet-counters`, `dotnet-trace`).

---

**Prev:** [[19 - Async Task and Async Task of T]] · **Index:** [[00 - Index]] · **Next:** [[21 - Multithreading in .NET and the Task Class]]

#async/async-await
