---
title: Disposable, Volatile and Async Streams
chapter: 41
section: Runtime, Memory and Interviews
tags:
  - csharp
  - disposable
  - threads
  - async-streams
created: 2026-11-14
---

> [!abstract] Chapter 41 — Runtime, Memory and Interviews
> Three runtime-level tools: **`Task` vs `Thread`**, **`IDisposable` + `using`**, **`volatile`** — and **`await foreach`**.

# 41 — Disposable, Volatile and Async Streams

## Task vs Thread

> [!question] What is the difference between `Task` and `Thread` in C#?
> A **`Task`** represents an **asynchronous operation** and is part of the **Task Parallel Library (TPL)**. Tasks are **higher-level abstractions over threads** and provide **better control** over asynchronous code execution. A **`Thread`** represents an **individual thread of execution**. Tasks are **preferred for background work**, as they are **more efficient** and offer more features such as **cancellation and continuation**.

| | `Task` | `Thread` |
| --- | ------ | -------- |
| Level | abstraction over the thread pool | raw OS-level thread |
| Cost | cheap to create many | expensive; one thread per unit |
| Returns a value | ✅ `Task<T>` | ❌ (needs manual plumbing) |
| Continuations | ✅ `ContinueWith` / `await` | ❌ |
| Cancellation | ✅ `CancellationToken` | ❌ (manual flags) |
| Exceptions | captured & rethrown on `await` | crash / manual handling |
| Recommended | ✅ for I/O and background work | only for long-running dedicated work (`IsBackground`, `Priority`) |

## IDisposable and the using statement

> [!question] What is `IDisposable` and the purpose of the `using` statement in C#?
> **`IDisposable`** is an interface that provides a **mechanism for releasing unmanaged resources**. The **`using`** statement ensures that **`Dispose` is called** on an object that implements `IDisposable`, typically to **release file handles, database connections or network resources**. The `using` block **automatically calls `Dispose` at the end of the block**.

```csharp
using var stream = File.OpenRead("data.bin");     // C# 8 using declaration
// Dispose() runs at the end of the enclosing scope — even if an exception is thrown

using (var reader = new StreamReader("data.csv"))  // classic form
{
    while (reader.ReadLine() is { } line)
        Console.WriteLine(line);
}   // reader.Dispose() here
```

> [!info] The full dispose pattern
> When you own a **native handle**, implement `IDisposable` **and** a finaliser:
> ```csharp
> public sealed class Handle : IDisposable
> {
>     private IntPtr _native = /* ... */;
>     private bool _disposed;
>
>     public void Dispose()
>     {
>         if (_disposed) return;
>         /* release managed + unmanaged */
>         _disposed = true;
>         GC.SuppressFinalize(this);
>     }
>
>     ~Handle() => Dispose();       // safety net only
> }
> ```
> `Dispose` **deterministic**, `Finalize` **non-deterministic** — see [[17 - Constructors#Dispose vs Finalize|Dispose vs Finalize]].

## The volatile keyword

> [!question] What is the `volatile` keyword in C#, and when would you use it?
> The **`volatile`** keyword is used on **fields** that are **accessed by multiple threads**. It ensures that the **most up-to-date value** of the variable is **always read** by the threads, preventing optimisations that might cause **stale values** to be used.

```csharp
private volatile bool _stop;

public void Run()
{
    while (!_stop)     // always re-reads the field, never caches it in a register
    {
        // work
    }
}

public void Stop() => _stop = true;
```

> [!warning] `volatile` is weaker than `lock`
> `volatile` only guarantees **visibility** of reads/writes — it does **not** make compound operations atomic (`_counter++` is still a race) and it does not protect multi-field invariants. Use `lock`, `Interlocked` or `Volatile.Read/Write` accordingly.

## Asynchronous streams

> [!question] What are asynchronous streams in C# and how do they work?
> **Asynchronous streams**, introduced in **C# 8.0**, allow you to **iterate over asynchronous data sources** using **`await foreach`**. They are useful when data is being **fetched or generated asynchronously** and you want to **process items as they become available**.

```csharp
public async IAsyncEnumerable<int> FetchPagesAsync(
    [EnumeratorCancellation] CancellationToken ct = default)
{
    for (int page = 0; page < 10; page++)
    {
        await Task.Delay(500, ct);          // asynchronous work per item
        yield return page;
    }
}

await foreach (var page in FetchPagesAsync().WithCancellation(ct))
{
    Console.WriteLine(page);                // each item as soon as it exists
}
```

| | `IEnumerable<T>` + `foreach` | `IAsyncEnumerable<T>` + `await foreach` |
| --- | ---------------------------- | --------------------------------------- |
| Item production | synchronous | asynchronous |
| Interface | `MoveNext()` | `MoveNextAsync()` |
| The method returns | `Task<IEnumerable<T>>` (all at once) | stream **as it is produced** |
| Cancellation | — | `CancellationToken` + `[EnumeratorCancellation]` |

> [!tip] Streaming beats materialising
> `Task<List<T>>` waits for **everything** before the caller sees anything. `IAsyncEnumerable<T>` lets the consumer start working on item 1 while item 100 is still loading — exactly the `foreach` contract of [[31 - async await and foreach Internals]], extended with `await`.

---

**Prev:** [[40 - Lock, Covariance and Contravariance]] · **Next:** [[42 - params, in and Copy Semantics]]

#csharp/runtime
