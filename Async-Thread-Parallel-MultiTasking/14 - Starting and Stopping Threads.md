---
title: Starting and Stopping Threads
chapter: 14
section: Threads
tags:
  - async
  - thread
  - cancellation
  - interview
created: 2026-11-15
---

> [!abstract] Chapter 14 — Threads
> There is **`Thread.Start()`** — and there is no `Thread.Stop()`. Stopping is **cooperative**: a flag or a **`CancellationToken`**.

# 14 — Starting and Stopping Threads

## Question

> [!quote] From the source
> **How do you start and stop threads in .NET?**
>
> Threads in .NET are started using the `Thread.Start()` method. However, there is no direct method to stop a thread. Instead, you should implement a cooperative cancellation mechanism using flags or a `CancellationToken`.

## Starting

| Way | API | Notes |
| --- | --- | --- |
| Raw thread | `new Thread(Work).Start()` | full control, expensive, **foreground** by default |
| Thread pool | `ThreadPool.QueueUserWorkItem(...)` | cheap, **background**, no return value |
| Task | `Task.Run(Work)` | preferred — composable, awaitable, pooled |
| Async | `await SomeAsync(...)` | no thread created at all while waiting |

## Stopping — the cooperative contract

```csharp
// ✅ signal, do not abort
using var cts = new CancellationTokenSource();

var thread = new Thread(() => Loop(cts.Token)) { IsBackground = true };
thread.Start();

Console.ReadLine();
cts.Cancel();          // ask
thread.Join();         // wait for the loop to leave politely

static void Loop(CancellationToken token)
{
    while (!token.IsCancellationRequested)   // ← the checkpoint
    {
        DoOneUnitOfWork(token);              // pass the token further down
    }
}
```

> [!danger] Never use `Thread.Abort()`
> `Thread.Abort` (and `Thread.Suspend` / `Thread.Resume`) raise a `ThreadAbortException` **at an arbitrary instruction** — possibly in the middle of a `lock`, leaving shared state corrupted. `Thread.Abort` throws `PlatformNotSupportedException` on .NET Core / .NET 5+.

> [!warning] A flag is only *half* cooperative
> A plain `volatile bool` flag works for a loop that checks it — but it cannot interrupt a **blocked** call (a `Socket.Receive`, a `Thread.Sleep(Timeout.Infinite)`). A `CancellationToken` can: it combines a flag, *and* it can wake up waiting operations (`WaitHandle`, `Task.Delay(ct)`, async I/O). That is why it is the recommended mechanism.

> [!tip] The modern version
> Prefer `async Task` + `CancellationToken` over `Thread` + flag: no thread is parked while waiting, cancellation propagates through every awaited call, and `OperationCanceledException` is the single, well-defined exit path. See [[17 - Async Await in CSharp]] and [[23 - Thread Sleep vs Task Delay]].

---

**Prev:** [[13 - Foreground and Background Threads]] · **Index:** [[00 - Index]] · **Next:** [[15 - Thread Priorities]]

#async/threads
