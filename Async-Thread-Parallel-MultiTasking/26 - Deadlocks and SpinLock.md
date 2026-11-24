---
title: Deadlocks and SpinLock
chapter: 26
section: Synchronization and Safety
tags:
  - async
  - deadlock
  - spinlock
  - synchronization
created: 2026-11-15
---

> [!abstract] Chapter 26 — Synchronization and Safety
> The last chapter closes the loop: **deadlock** — how threads freeze each other — and **`SpinLock`**, the primitive that trades a sleep for burned CPU cycles.

# 26 — Deadlocks and SpinLock

## Deadlock

> [!quote] From the source
> **What is a deadlock, and how can it be avoided in .NET multithreading?**
>
> A deadlock occurs when two or more threads are **waiting indefinitely** for resources held by each other, causing the program to **freeze**. Deadlocks can be avoided by ensuring a **consistent locking order**, using **timeouts** (`Monitor.TryEnter`), or **avoiding nested locks**.

```text
  Thread A                            Thread B
  ──────────────────────────          ──────────────────────────
  lock (_x)   ← holds X               lock (_y)   ← holds Y
      │                                   │
      ▼                                   ▼
  lock (_y)   ← WAITS for Y   ⇄       lock (_x)   ← WAITS for X

                    nobody can move — deadlock
```

| Prevention | How |
| ---------- | --- |
| **Consistent lock ordering** | every code path acquires `_x` then `_y`, never the reverse |
| **Timeouts** | `Monitor.TryEnter(obj, timeout)` — back off and retry instead of waiting forever |
| **No nested locks** | one lock per critical section; the smaller the section, the better |
| **Lock-free** | `Interlocked`, `Concurrent*` collections, immutable data |
| **Async discipline** | never `.Result` / `.Wait()` on a task that needs the captured context |

> [!danger] The async deadlock — the one that bites in real applications
> In a UI app or classic ASP.NET, `SynchronizationContext` is captured. If you call `SomeAsyncMethod().Result` on the context thread, the continuation is queued **to that same thread**, and that thread is **blocked waiting for it**. Fix: `await` all the way, or `ConfigureAwait(false)` in library code.

```csharp
// ❌ classic deadlock
var data = GetDataAsync().Result;

// ✅
var data = await GetDataAsync();
```

## `SpinLock`

> [!quote] From the source (laconic)
> The source ends on the question **“What is a `SpinLock`, and when would you prefer it over traditional locking mechanisms?”** without an answer, so here it is:
>
> A **`SpinLock`** is a lightweight, **struct**-based mutual-exclusion primitive that **busy-waits** (spins) on a flag instead of putting the thread to sleep, so it never allocates a kernel wait handle and never causes a context switch on contention.

```csharp
private SpinLock _spin = new(enableThreadOwnerTracking: false);

public void Add(int value)
{
    bool taken = false;
    try
    {
        _spin.Enter(ref taken);
        _total += value;
    }
    finally
    {
        if (taken) _spin.Exit();
    }
}
```

| | **`lock` / `Monitor`** | **`SpinLock`** |
| --- | --- | --- |
| On contention | **blocks** the thread → context switch | **spins** in user mode |
| Best when | the critical section is long, or contention is rare-but-long | the section is **extremely short** (a few assignments) |
| Worst when | contention is very high (many switches) | the section is long (burns a whole core) |
| Heap allocation | lock object only | **none** — it is a struct |
| Re-entrant | ✅ | ❌ (and the struct must never be copied) |

> [!warning] Rules for `SpinLock`
> - Keep the critical section **tiny** — a handful of instructions.
> - **Never** `await`, do I/O, or call unknown code while holding it.
> - Never store it in a **readonly field** of a class you pass around — copying the struct copies the lock (compiler warning `CS0188` territory). The official pattern is a private field, used by reference.
> - It has no `Wait` / `Pulse` equivalent, and no cross-process capability.

> [!success] The folder in one line
> **Concurrency** is how you *structure* waiting, **parallelism** is how you *use* cores, and **synchronization** is the price you pay when the two meet shared state. Everything above the line is free; everything below it must be measured.

---

**Prev:** [[25 - Threading Primitives Compared]] · **Index:** [[00 - Index]] · **Next:** [[27 - Style Snippet]]

#async/synchronization
