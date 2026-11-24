---
title: OS Scheduler
chapter: 4
section: Operating System and Scheduling
tags:
  - async
  - scheduler
  - cpu
  - operating-system
created: 2026-11-15
---

> [!abstract] Chapter 04 — Operating System and Scheduling
> Process → threads → **OS scheduler**. This note explains what a process *cannot* do on its own, what a thread is, and how the OS decides which thread runs on which **CPU core**.

# 04 — OS Scheduler

## A process is not enough

> [!quote] From the source — translated from Persian
> - A process **only** has memory. It **cannot** work with the resources of the operating system — and those resources include **network sockets**, **files**, **devices** and the **OS** itself — so it has to be able to work with them as well.
> - Those are also **resources**.
>
> *(The source line is garbled by right-to-left copy/paste; the meaning above is the direct translation: memory alone is not enough — the process also needs OS-level resources such as sockets, files, devices and the OS itself.)*

## Threads

> [!quote] From the source — translated from Persian
> - A **thread** is a path of execution of code.
> - The operating system schedules threads to run on the **CPU**.
> - Every **process** has **at least one thread**.
> - And this is where the role of the **OS scheduler** comes in.

| Term | Short definition |
| ---- | ---------------- |
| **Process** | The container: memory + handles + at least one thread |
| **Thread** | `=` a path of execution of code; the thing the CPU actually runs |
| **OS scheduler** | The kernel component that picks *which* thread runs *when* and on *which* core |

## The scheduling scene

> [!quote] From the source — translated from Persian
> **`OS Scheduler`** — step by step:
> - We assume our computer has **4 CPU cores**.
> - We have **many processes** (and therefore many threads) on that computer.

```text
        OS Scheduler  (the kernel decides, every few milliseconds)

  CORE 0        CORE 1        CORE 2        CORE 3
  ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐
  │ T1   │      │ T4   │      │ T7   │      │ T2   │
  └──────┘      └──────┘      └──────┘      └──────┘
     ▲             ▲             ▲             ▲
     │             │             │             │
   ┌─┴─────────────┴─────────────┴─────────────┴─┐
   │  run queue of READY threads (far more than 4) │
   └──────────────────────────────────────────────┘

   More runnable threads than cores  ⇒  threads take turns
   (pre-emption / time slicing) — that is CONCURRENCY, not parallelism.
```

> [!info] Time slicing is not parallelism
> With **4 cores** and **40 runnable threads**, only 4 threads execute at any instant. The scheduler **pre-empts** a running thread when its time slice ends or when it blocks, saves its context, and switches to another one. Users see “everything at once”; the hardware sees **context switches**. This is exactly the distinction drawn in [[01 - Concurrency]].
>
> *(The source note also embeds two screenshots — an **Application / OS** picture and a **Go** picture — showing that Go's scheduler sits *between* the application and the OS. Their captions are kept on [[05 - Go Scheduler]].)*

> [!warning] The link between this note and the next
> A **syscall** (a read from a socket, a file write) can make a thread **block**. If the OS thread is blocked, the scheduler cannot run the goroutines queued on it — which is why Go adds its own layer on top: [[05 - Go Scheduler]].

---

**Prev:** [[03 - Step by Step Understanding of a Process]] · **Index:** [[00 - Index]] · **Next:** [[05 - Go Scheduler]]

#async/os
