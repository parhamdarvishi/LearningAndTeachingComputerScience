---
title: Scheduler Topics for Practice
chapter: 6
section: Operating System and Scheduling
tags:
  - async
  - scheduler
  - golang
  - exercise
created: 2026-11-15
---

> [!abstract] Chapter 06 — Operating System and Scheduling
> The homework slide: four scheduler topics to study as **exercises**, plus the one external reference the source gives for **process schedulers in the operating system**.

# 06 — Scheduler Topics for Practice

## Homework

> [!quote] From the source — translated from Persian
> **Important topics to study as an exercise:**
> - blocking syscall
> - network polling
> - work stealing
> - thread parking
> - scheduler handoff

## What each one means

| Topic | What it is | Why it matters |
| ----- | ---------- | -------------- |
| **Blocking syscall** | A system call that blocks the calling thread until it returns (e.g. a synchronous read) | Go must **hand off** the P so the other goroutines on that M keep running |
| **Network polling** | Waiting for many sockets with one poller (`epoll`, `kqueue`, IOCP) instead of one thread per socket | This is why Go can serve 100k connections with a handful of threads |
| **Work stealing** | An idle **P** steals half of another P's run queue | Keeps cores busy without a central lock |
| **Thread parking** | Putting an OS thread to `sleep` until it is needed again | Avoids burning CPU on threads that have nothing to run |
| **Scheduler handoff** | Moving a **P** from a blocked **M** to a fresh/another **M** | Without it, one blocking syscall would stall every goroutine on that thread |

```text
  M0 (blocked in syscall)          M1 (fresh / park-unabled)
  ┌────────────────────┐           ┌────────────────────┐
  │  G1  ← blocking    │           │  (idle)            │
  │  P? ─────────────┐ │           │                    │
  └──────────────────┼─┘           └────────────────────┘
                     │   handoff
                     └──────────────►  P continues on M1
                                       └── G2, G3, G4 keep running
```

> [!tip] How to practise
> Read the runtime's `proc.go` / `runtime` documentation for these five keywords and be able to explain, in one sentence each, **what problem the mechanism solves**. That is the level interviewers ask about.

## Reference

> [!quote] Source link
> **Process Schedulers in Operating System** — GeeksforGeeks:
> <https://www.geeksforgeeks.org/operating-systems/process-schedulers-in-operating-system/>
>
> *(The link is printed mangled in the source — `htps://…operatt ngi -systems` — and is restored here.)*

> [!info] Back to the model
> These five topics are exactly the mechanisms that make the [[05 - Go Scheduler|G-M-P model]] survive real I/O. The OS-only view of the same story is [[04 - OS Scheduler]].

---

**Prev:** [[05 - Go Scheduler]] · **Index:** [[00 - Index]] · **Next:** [[07 - Parallel Processing]]

#async/os
