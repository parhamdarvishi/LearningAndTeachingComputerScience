---
title: Multithreading in .NET and the Task Class
chapter: 21
section: Multitasking with Task
tags:
  - async
  - task
  - multithreading
  - interview
created: 2026-11-15
---

> [!abstract] Chapter 21 — Multitasking with Task
> Two questions, one answer: how multithreading works in .NET, and how the **`Task`** class makes it manageable.

# 21 — Multithreading in .NET and the Task Class

## How multithreading works

> [!quote] From the source
> **How does multithreading work in .NET, and what are the key concepts behind it?**
>
> Multithreading in .NET allows an application to execute multiple threads simultaneously. Each thread runs independently, and threads can be created using the `Thread` class or through the `Task` class for higher-level concurrency management.

| Level | API | You manage |
| ----- | --- | ---------- |
| Raw | `Thread` | the thread's lifetime, affinity, foreground flag |
| Pooled work item | `ThreadPool.QueueUserWorkItem` | nothing — but no result, no `await` |
| **Task (recommended)** | `Task.Run`, `Task.Factory.StartNew` | the *task*, not the thread |
| Language | `async` / `await` | nothing thread-related at all |

## What the `Task` class adds

> [!quote] From the source
> **What is the `Task` class, and how does it simplify multithreading in .NET?**
>
> The `Task` class in .NET represents an asynchronous operation and simplifies multithreading by managing thread pools and providing higher-level abstractions for running tasks concurrently without directly managing threads. The `Task` class is used extensively with the `async`/`await` pattern.

```csharp
// raw threads: you own start, exception capture, join, and thread count
var threads = urls.Select(u => { var t = new Thread(() => Fetch(u)); t.Start(); return t; });
foreach (var t in threads) t.Join();

// Task: the pool owns the threads, you own the composition
var tasks = urls.Select(u => FetchAsync(u));
var pages = await Task.WhenAll(tasks);
```

| `Thread` gives you | `Task` gives you |
| ------------------ | ---------------- |
| `Start()` / `Join()` | `await`, `WhenAll`, `WhenAny` |
| exceptions via try/catch **inside** the thread | exceptions **stored** and rethrown at `await` (as `AggregateException` inside, unwrapped by `await`) |
| no result channel | `Task<T>` carries the result |
| you pick the thread | thread-pool scheduling |
| continuation manually | `ContinueWith`, or just another `await` |

> [!info] “Represents an asynchronous operation”
> A `Task` is a **promise**, not a thread. An I/O `Task` may finish with **no thread involved at all**; a CPU `Task` runs on a pool thread. This is why `Task` works for both worlds, and why `Task.Run` is not always the right tool — see [[22 - Task Run Advantages and Disadvantages]].

> [!tip] Three methods to know
> - `Task.WhenAll` — wait for **all**, fail-fast on the first exception (but all tasks still run).
> - `Task.WhenAny` — wait for **the first**, used for timeouts and racing.
> - `Task.CompletedTask` — the “already done” instance; return it instead of `null`.

---

**Prev:** [[20 - ValueTask vs Task]] · **Index:** [[00 - Index]] · **Next:** [[22 - Task Run Advantages and Disadvantages]]

#async/tasks
