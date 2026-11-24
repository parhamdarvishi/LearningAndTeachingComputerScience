---
title: Thread Priorities
chapter: 15
section: Threads
tags:
  - async
  - thread
  - scheduler
  - interview
created: 2026-11-15
---

> [!abstract] Chapter 15 — Threads
> `ThreadPriority` is a **hint** to the OS scheduler — never a guarantee. The five values and, more importantly, their limits.

# 15 — Thread Priorities

## Question

> [!quote] From the source
> **What are thread priorities in .NET, and how are they used?**
>
> Thread priorities in .NET are used to influence the order in which the operating system schedules threads for execution. The `ThreadPriority` enum has values such as `Lowest`, `BelowNormal`, `Normal`, `AboveNormal`, and `Highest`. It is important to note that thread priorities **do not guarantee** exact execution order.

## The enum

| Value | Typical meaning | Good for |
| ----- | --------------- | -------- |
| `Highest` | schedule me first | rare — short, latency-critical work |
| `AboveNormal` | slightly preferred | UI responsiveness helpers |
| `Normal` | the default | almost everything |
| `BelowNormal` | yield to others | batch / housekeeping work |
| `Lowest` | schedule me last | logging, telemetry, cleanup |

```csharp
var t = new Thread(ProcessQueue) { Priority = ThreadPriority.BelowNormal };
t.Start();
```

> [!warning] Why priorities are a weak tool
> - **The OS owns the real schedule.** Windows maps the five values onto its own priority classes; on other OSes the effect can be muted or ignored. On .NET Core / .NET 5+ you cannot even use `Highest` on **pool** threads without care — and `Task` has **no** priority property at all.
> - **Priority inversion.** A high-priority thread waiting on a lock held by a low-priority thread is stuck until the low-priority thread runs. Raising priorities does not fix that, it *hides* it.
> - **Starvation.** Enough `Highest` threads and `Normal` work never runs.
>
> Rule of thumb: **do not design correctness around priorities.** Design for them not mattering.

> [!tip] What to use instead
> - Need ordering? Use a **queue** (`Channel<T>`, `ConcurrentQueue<T>`) with explicit priority fields and a single consumer — deterministic, testable.
> - Need cancellation? `CancellationToken` — see [[14 - Starting and Stopping Threads]].
> - Need fairness between independent tasks? Give them their own **`TaskScheduler`** / `SemaphoreSlim` limit rather than a priority.

> [!info] Where the priority does come from
> It is the scheduler's job to decide, so priorities are a **scheduling** topic — see [[11 - Scheduling Algorithms]] and [[04 - OS Scheduler]].

---

**Prev:** [[14 - Starting and Stopping Threads]] · **Index:** [[00 - Index]] · **Next:** [[16 - Thread-Local Variables]]

#async/threads
