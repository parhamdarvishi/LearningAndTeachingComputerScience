---
title: Asynchronous Program Example
chapter: 18
section: Asynchrony in CSharp
tags:
  - async
  - await
  - csharp
  - example
created: 2026-11-15
---

> [!abstract] Chapter 18 — Asynchrony in CSharp
> The source's example, restored to valid C#: the **synchronous** version freezes the main thread for 4 seconds; the **asynchronous** version lets `ShortProcess` run immediately.

# 18 — Asynchronous Program Example

## Synchronous version

> [!quote] From the source (restored)
> `LongProcess(); ShortProcess();`
>
> `static void LongProcess()` — writes `LongProcess Started`, then `Thread.Sleep(4000)` to hold execution for **4 seconds**, then writes `LongProcess Completed`.
>
> `static void ShortProcess()` — writes `ShortProcess Started`, does something, writes `ShortProcess Completed`.

```csharp
// ❌ synchronous: the main thread is frozen for 4 seconds
static void Main(string[] args)
{
    LongProcess();     // blocks here for 4 s
    ShortProcess();    // only runs afterwards
}

static void LongProcess()
{
    Console.WriteLine("LongProcess Started");
    Thread.Sleep(4000);                      // hold execution for 4 seconds
    Console.WriteLine("LongProcess Completed");
}

static void ShortProcess()
{
    Console.WriteLine("ShortProcess Started");
    // do something here
    Console.WriteLine("ShortProcess Completed");
}
```

```text
  OUTPUT (sync)                     TIMELINE
  LongProcess Started               t=0  ── LongProcess starts
                                    t=4s ── LongProcess Completed
  LongProcess Completed                  ── ShortProcess starts
  ShortProcess Started                   ── ... finishes
  ShortProcess Completed            the UI / caller is frozen the whole time
```

## Asynchronous version

> [!quote] From the source (restored)
> The source then changes `LongProcess` to **`static async void LongProcess()`** and replaces `Thread.Sleep(4000)` with **`await Task.Delay(4000)`** — “hold execution for 4 seconds”.

```csharp
// ✅ asynchronous: the caller is released while waiting
static async Task Main(string[] args)
{
    LongProcess();     // starts, returns at the first real await
    ShortProcess();    // runs immediately
    await Task.Delay(4500);   // keep the console alive to see the rest
}

static async void LongProcess()          // ⚠️ async void — see the warning
{
    Console.WriteLine("LongProcess Started");
    await Task.Delay(4000);              // hold execution for 4 seconds,
                                         // WITHOUT blocking the thread
    Console.WriteLine("LongProcess Completed");
}

static void ShortProcess()
{
    Console.WriteLine("ShortProcess Started");
    // do something here
    Console.WriteLine("ShortProcess Completed");
}
```

```text
  OUTPUT (async)                    TIMELINE
  LongProcess Started               t=0  ── LongProcess starts, hits await,
  ShortProcess Started                   ── thread released
  ShortProcess Completed            t=0  ── ShortProcess runs immediately
  LongProcess Completed             t=4s ── continuation resumes
```

> [!warning] `async void` is only for event handlers
> The source's version uses `async void` to make the demo short. In real code that is a bug: the caller cannot `await` it, cannot catch its exceptions, and cannot know when it finished. The correct signature is `async Task`, which is the subject of the next note: [[19 - Async Task and Async Task of T]].

> [!info] `Task.Delay` vs `Thread.Sleep`
> The only change that made the program concurrent is `Thread.Sleep(4000)` → `await Task.Delay(4000)`. Why that single swap matters so much is explained in [[23 - Thread Sleep vs Task Delay]].

---

**Prev:** [[17 - Async Await in CSharp]] · **Index:** [[00 - Index]] · **Next:** [[19 - Async Task and Async Task of T]]

#async/async-await
