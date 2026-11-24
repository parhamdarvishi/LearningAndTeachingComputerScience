---
title: Concurrency
chapter: 1
section: Foundations
tags:
  - async
  - concurrency
  - foundations
created: 2026-11-15
---

> [!abstract] Chapter 01 — Foundations
> **Concurrency** is <mark>doing more than one thing at a time</mark>. **Multithreading** is one form of it: concurrency implemented with **multiple threads of execution**, and in .NET it lives on in the **thread pool**.

# 01 — Concurrency

## Definition

> [!quote] From the source
> **Concurrency** — doing more than one thing at a time.
>
> **Multithreading** — a form of concurrency that uses multiple threads of execution. Multithreading lives on in the **thread pool**.

## Where concurrency sits

| Term | One-line meaning | Unit of work |
| ---- | ---------------- | ------------ |
| **Concurrency** | Several tasks make progress in overlapping periods of time — “more than one thing at a time” | *tasks* |
| **Multithreading** | Concurrency implemented with several **OS threads** | *threads* |
| **Thread pool** | A managed set of reusable threads that runs work items for you | *work items* |

```text
Concurrency ─── the umbrella idea: more than one thing at a time
   │
   ├── Multithreading ──► several threads of execution
   │        └── Thread pool ──► reused, managed threads
   │
   ├── Asynchrony (async / await) ──► free the thread while waiting
   │
   └── Parallelism ──► work split across several CPU cores
```

> [!info] One sentence that separates the words
> **Concurrency** is about **dealing with** many things at once; **parallelism** is about **doing** many things at once. Multithreading is the *tool*; whether that tool gives you concurrency or parallelism depends on the **hardware and the workload** — see [[08 - IO Bound vs CPU Bound]] and [[07 - Parallel Processing]].

> [!tip] Why the thread pool matters
> Creating a thread is expensive (stack, kernel object, scheduler bookkeeping). The **thread pool** keeps threads alive and reuses them, which is exactly why *unbounded* thread creation is an anti-pattern and why `Task` and `ThreadPool.QueueUserWorkItem` exist — see [[21 - Multithreading in .NET and the Task Class]].

---

**Prev:** [[00 - Index]] · **Index:** [[00 - Index]] · **Next:** [[02 - Process]]

#async/foundations
