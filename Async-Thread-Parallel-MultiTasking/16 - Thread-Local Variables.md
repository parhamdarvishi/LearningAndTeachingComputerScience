---
title: Thread-Local Variables
chapter: 16
section: Threads
tags:
  - async
  - thread
  - thread-local
  - interview
created: 2026-11-15
---

> [!abstract] Chapter 16 — Threads
> Thread-local storage removes a whole class of race conditions by giving **each thread its own copy** of a value — via `ThreadLocal<T>`, `[ThreadStatic]` or `AsyncLocal<T>`.

# 16 — Thread-Local Variables

## Question

> [!quote] From the source
> **What are thread-local variables, and how are they used in .NET?**
>
> Thread-local variables store data that is specific to each thread. In .NET, the `ThreadLocal<T>` class is used to create variables that are local to a thread, preventing access from other threads and avoiding synchronization issues.

## The three flavours

| API | Scope | Notes |
| --- | ----- | ----- |
| `ThreadLocal<T>` | one value per **thread** | disposable wrapper, supports lazy init via `new ThreadLocal<T>(() => …)` |
| `[ThreadStatic] static T` | one value per thread, static field | simpler; the initializer runs **only on the first thread** that touches it |
| `AsyncLocal<T>` | flows across **`await`** within an async flow | the correct choice for async code |

```csharp
// per-thread counter — no lock needed, because there is nothing shared
private static readonly ThreadLocal<int> _calls = new(() => 0);

void Work()
{
    _calls.Value++;                  // each thread sees its own number
    Console.WriteLine(_calls.Value);
}
```

```csharp
// [ThreadStatic] — note the trap: the initializer runs once, for one thread only
[ThreadStatic] private static int _counter = 42;   // other threads see 0, not 42
```

> [!danger] The trap that catches everybody
> `[ThreadStatic]` **does not** work the way a normal static field initializer reads. `= 42` runs on the *first* thread that touches the field; every other thread starts at `default(int)` → `0`. With `ThreadLocal<T>` you pass a factory and the value is created **per thread**.

> [!warning] Thread-local ≠ async-local
> With `async` / `await`, the continuation may resume on a **different** thread. A `ThreadLocal<T>` / `[ThreadStatic]` value therefore **disappears** across an `await`:

```csharp
[ThreadStatic] static int _tid;
static AsyncLocal<int> _flowId = new();

static async Task DemoAsync()
{
    _tid = 1;  _flowId.Value = 1;   // on thread A
    await Task.Delay(100);          // continuation may run on thread B
    Console.WriteLine(_tid);        // 0  ← lost (thread-local)
    Console.WriteLine(_flowId.Value);// 1  ← preserved (async-local)
}
```

> [!tip] When to use which
> - **Inside a purely synchronous thread** — e.g. a worker with its own buffer or RNG: `ThreadLocal<T>`.
> - **Across `async` calls** — correlation ids, ambient request context, logging scopes: `AsyncLocal<T>` (that is what `ILogger` scopes and `Activity`/`DiagnosticSource` use).
> - **Never** as a substitute for a lock when the value *should* be shared — see [[24 - Thread Safety and Race Conditions]].

> [!info] The upside worth remembering
> Thread-local state is the cheapest possible concurrency: no lock, no contention, no false sharing at the language level. It is the reason pooled objects often keep **per-thread** caches instead of a shared dictionary.

---

**Prev:** [[15 - Thread Priorities]] · **Index:** [[00 - Index]] · **Next:** [[17 - Async Await in CSharp]]

#async/threads
