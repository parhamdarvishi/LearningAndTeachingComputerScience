---
title: Async Await in CSharp
chapter: 17
section: Asynchrony in CSharp
tags:
  - async
  - await
  - csharp
created: 2026-11-15
---

> [!abstract] Chapter 17 — Asynchrony in CSharp
> **`async` / `await`** arrived in **C# 5.0**. It lets your code be **concurrent without blocking the calling thread** — the thread is released while it waits, instead of being parked.

# 17 — Async Await in CSharp

## Origin

> [!quote] From the source
> **Async/Await in C#** — introduced in **C# 5.0**.
>
> **Asynchronous programming** is a programming technique that allows code to be executed concurrently **without blocking the execution of the calling thread**.

## What that means mechanically

```text
  Synchronous call                        Asynchronous call

  caller ──► LongProcess()                caller ──► LongProcess()  (returns a Task)
             │                                        │
             │  thread BLOCKED 4 s                    │  thread RELEASED
             │  (nobody else can use it)              │  └── goes back to the pool
             │                                        │
             ◄── returns                             ◄── returns immediately
                                                      later: continuation resumes
```

> [!info] `async` does not create a thread
> `async` marks a method as a **state machine** (the compiler rewrites it). `await` **suspends** that state machine and **returns the current thread** to the caller / pool. That is why async is about **scalability** (fewer threads waiting) and not about “more speed”. For the compiler-level view see [[CSharp/31 - async await and foreach Internals|async await and foreach Internals]].

| | **Sync** | **Async** |
| --- | --- | --- |
| Thread during the wait | **blocked** | **free** |
| Cost of 1000 concurrent waits | ~1000 threads | ~a handful of threads |
| Return type | `void` / `T` | `Task` / `Task<T>` / `ValueTask` |
| Errors | thrown directly | stored in the `Task`, rethrown at `await` |

> [!tip] The one rule
> **async all the way.** Mixing `.Result` / `.Wait()` at the top of an async chain blocks a thread and can deadlock — see [[24 - Thread Safety and Race Conditions]] for the shared-state side, and [[18 - Asynchronous Program Example]] for the runnable comparison.

---

**Prev:** [[16 - Thread-Local Variables]] · **Index:** [[00 - Index]] · **Next:** [[18 - Asynchronous Program Example]]

#async/async-await
