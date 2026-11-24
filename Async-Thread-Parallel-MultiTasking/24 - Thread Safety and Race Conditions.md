---
title: Thread Safety and Race Conditions
chapter: 24
section: Synchronization and Safety
tags:
  - async
  - thread-safety
  - race-condition
  - interview
created: 2026-11-15
---

> [!abstract] Chapter 24 — Synchronization and Safety
> Thread safety issues appear when threads touch **shared state** without synchronization. This note covers the question and the first two defences: **`lock`** and **thread-safe collections**.

# 24 — Thread Safety and Race Conditions

## Question

> [!quote] From the source
> **What are thread safety issues, and how can they be prevented in .NET applications?**
>
> Thread safety issues occur when multiple threads access shared resources without proper synchronization, leading to **race conditions** or **corrupted state**. Thread safety can be ensured by using synchronization mechanisms like locks (the `lock` statement) or by using thread-safe collections.

## The classic broken counter

```csharp
private int _count;                      // shared

public void Increment() => _count++;     // ❌ not atomic

// resolved by the CPU as three steps:
//   read  _count  →  add 1  →  write _count
// two threads can read the same value and both write the same result.
```

```csharp
// ✅ 1. lock — mutual exclusion
private readonly object _gate = new();
private int _count;

public void Increment()
{
    lock (_gate) { _count++; }
}

// ✅ 2. Interlocked — lock-free for single operations
private int _count2;
public void Increment2() => Interlocked.Increment(ref _count2);
```

```csharp
// ✅ 3. thread-safe collections and types
private readonly ConcurrentDictionary<string, int> _hits = new();
private readonly ConcurrentQueue<Order> _queue = new();

public void Hit(string key) => _hits.AddOrUpdate(key, 1, (_, v) => v + 1);
```

## The three categories of problems

| Problem | What breaks | Typical defence |
| ------- | ----------- | --------------- |
| **Race condition** | the result depends on interleaving | `lock`, `Interlocked`, immutability |
| **Torn / corrupted state** | a reader sees half an update | `lock`, `volatile`, copy-on-write |
| **Stale read** | a thread never sees another's write | memory barriers, `volatile`, `Interlocked` |

> [!warning] `lock` is not free, and it does not compose
> - A lock inside a lock in the **opposite order** elsewhere is a **deadlock** — see [[26 - Deadlocks and SpinLock]].
> - You cannot `await` inside a `lock` (the compiler forbids it). Async code needs `SemaphoreSlim` — see [[25 - Threading Primitives Compared]].
> - The best fix is often **not to share**: give each task its own object, or make the object immutable.

> [!tip] The decision ladder
> 1. **No shared state** → nothing to do (best).
> 2. **Shared and immutable** → nothing to do.
> 3. **Single variable / counter** → `Interlocked`.
> 4. **A collection** → `Concurrent*` types.
> 5. **A multi-step invariant** → `lock` (sync) or `SemaphoreSlim` (async).
> 6. **Across processes** → `Mutex`, named `Semaphore` — see [[25 - Threading Primitives Compared]].

---

**Prev:** [[23 - Thread Sleep vs Task Delay]] · **Index:** [[00 - Index]] · **Next:** [[25 - Threading Primitives Compared]]

#async/synchronization
