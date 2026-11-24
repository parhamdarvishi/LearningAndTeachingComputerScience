---
title: Foreground and Background Threads
chapter: 13
section: Threads
tags:
  - async
  - thread
  - interview
created: 2026-11-15
---

> [!abstract] Chapter 13 — Threads
> The first of the interview questions: **foreground** threads keep the application alive; **background** threads die with it. In .NET the switch is the **`IsBackground`** property.

# 13 — Foreground and Background Threads

## Question

> [!quote] From the source
> **What is the difference between a foreground and a background thread in .NET?**
>
> Foreground threads keep the application alive until they finish execution, while background threads are terminated when all foreground threads finish. In .NET, the `IsBackground` property controls whether a thread is foreground or background.

## Side by side

| | **Foreground** | **Background** |
| --- | -------------- | -------------- |
| Keeps the process alive | **yes** — the CLR waits for it | **no** — it is killed abruptly |
| Default for `new Thread(...)` | **yes** | — |
| Default for thread-pool threads | — | **yes** |
| Clean shutdown | the thread can finish its work | **no** — no `finally`, no graceful stop |
| Typical use | the main work, a worker that must complete | logging, monitoring, heartbeat, non-critical helpers |

```text
  Foreground: Main + Worker(FG)                Background: Main + Worker(BG)
  ─────────────────────────────►               ──────────────────────►
  Main ████████░░░░░░░░░░                       Main ████████░░░░░░░
  FG   ░░░░░░░░████████████                     BG   ░░░░░░░░███████◄── killed
                                                    (process ends as soon as
                                                     Main returns — BG dies)
```

> [!warning] The trap
> A `new Thread(...)` **is foreground by default**, so a forgotten long-running thread silently keeps the process alive forever. Mark non-critical threads as background:

```csharp
var worker = new Thread(DoWork)
{
    IsBackground = true,   // will not keep the process alive
    Name = "heartbeat"
};
worker.Start();
```

> [!info] `Task` vs `Thread`
> Threads created by the **thread pool** — and therefore `Task.Run` and `Task`s created by async methods — are **background** threads. That is why a *fire-and-forget* `Task` in a console app can simply disappear: nothing keeps the process alive for it. Always `await` your tasks.

> [!tip] Related questions in this section
> Next: [[14 - Starting and Stopping Threads]] · then [[15 - Thread Priorities]] · then [[16 - Thread-Local Variables]].

---

**Prev:** [[12 - Process Control Block and Thread Anatomy]] · **Index:** [[00 - Index]] · **Next:** [[14 - Starting and Stopping Threads]]

#async/threads
