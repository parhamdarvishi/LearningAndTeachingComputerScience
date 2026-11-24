---
title: Threading Primitives Compared
chapter: 25
section: Synchronization and Safety
tags:
  - async
  - lock
  - monitor
  - semaphore
  - interview
created: 2026-11-15
---

> [!abstract] Chapter 25 — Synchronization and Safety
> One comparison table for the whole family: **`lock`**, **`Monitor`**, **`Mutex`**, **`Semaphore`**, **`SemaphoreSlim`** — and the async-lock pattern that replaces `lock` in `async` code.

# 25 — Threading Primitives Compared

## `lock` vs `Monitor`

> [!quote] From the source
> **What is the difference between the `lock` statement and `Monitor` class in .NET?**
>
> The `lock` statement in C# is a **shorthand** for the `Monitor` class. Both are used for thread synchronization, but `Monitor` provides more control, such as trying to enter a lock **without blocking** (`Monitor.TryEnter`) and signaling with `Pulse` or `PulseAll`.

```csharp
lock (_gate) { /* body */ }               // is exactly:

Monitor.Enter(_gate);
try { /* body */ }
finally { Monitor.Exit(_gate); }

// Monitor-only features:
if (Monitor.TryEnter(_gate, TimeSpan.FromMilliseconds(100))) { try { … } finally { Monitor.Exit(_gate); } }
Monitor.Wait(_gate);   Monitor.Pulse(_gate);   Monitor.PulseAll(_gate);
```

## One by one

| Primitive | Scope | Re-entrant | Async-safe | Notes |
| --------- | ----- | ---------- | ---------- | ----- |
| **`lock`** | in-process | ✅ | ❌ | shorthand for `Monitor`; the default choice |
| **`Monitor`** | in-process | ✅ | ❌ | adds `TryEnter`, `Wait` / `Pulse` / `PulseAll` |
| **`Mutex`** | **cross-process** | ✅ | ❌ | named mutex; slower; OS handle |
| **`Semaphore`** | **cross-process** | — | ❌ | N permits; named semaphore |
| **`SemaphoreSlim`** | in-process | — | ✅ | N permits, **`WaitAsync`** — the async lock |
| **`ReaderWriterLockSlim`** | in-process | ✅ | ❌ | many readers **or** one writer |

## `lock` vs `Mutex`

> [!quote] From the source
> **What is the difference between the `lock` statement and `Mutex` in .NET?**
>
> The `lock` statement is a shorthand for `Monitor.Enter/Exit` and works only **within a single process**. A `Mutex`, on the other hand, can be used to synchronize access **across multiple processes**, not just threads within the same application.

## `Semaphore` vs `SemaphoreSlim`

> [!quote] From the source
> **What is the difference between `Semaphore` and `SemaphoreSlim` in .NET?**
>
> `Semaphore` can be used for **cross-process** synchronization, while `SemaphoreSlim` is optimized for **in-process** use and provides **better performance**. `SemaphoreSlim` should be preferred when you do not need to synchronize across processes.

## Async locks with `SemaphoreSlim`

> [!quote] From the source
> **What are async locks, and how can you implement them using `SemaphoreSlim` in .NET?**
>
> Async locks allow asynchronous methods to safely access shared resources. `SemaphoreSlim` is commonly used for async locking, allowing only a **specified number of threads** to access a resource at the same time.

```csharp
private static readonly SemaphoreSlim _gate = new(initialCount: 1, maxCount: 1);

public async Task<int> GetAsync()
{
    await _gate.WaitAsync();
    try
    {
        return await _cache.LoadOrComputeAsync();   // ← await is legal here
    }
    finally
    {
        _gate.Release();                            // ← always release
    }
}
```

> [!warning] `SemaphoreSlim` is not a `lock` with `await`
> - It is **not re-entrant**: acquiring it twice in the same flow deadlocks.
> - **Always** put `Release()` in `finally`.
> - If you can, do not lock across I/O at all — a lock held during a network call serialises every caller. Prefer `ConcurrentDictionary.GetOrAdd`, `Lazy<T>`, or a `Channel<T>` producer/consumer design.

> [!tip] `Interlocked` and `Volatile`
> For a single field, the lightest primitives are `Interlocked.Increment / CompareExchange` (atomic read-modify-write) and the `volatile` keyword (an acquire/release **memory barrier**, not atomicity). They are the building blocks of every other primitive in the table.

> [!info] Next
> What happens when primitives are used in the wrong order: [[26 - Deadlocks and SpinLock]].

---

**Prev:** [[24 - Thread Safety and Race Conditions]] · **Index:** [[00 - Index]] · **Next:** [[26 - Deadlocks and SpinLock]]

#async/synchronization
