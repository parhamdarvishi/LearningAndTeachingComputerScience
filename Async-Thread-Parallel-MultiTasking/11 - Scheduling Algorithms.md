---
title: Scheduling Algorithms
chapter: 11
section: Threads
tags:
  - async
  - scheduler
  - algorithms
  - operating-system
created: 2026-11-15
---

> [!abstract] Chapter 11 — Threads
> Three classic scheduling algorithms the source lists: **FIFO**, **SJF** and **Round Robin** — and what each one optimises for.

# 11 — Scheduling Algorithms

## The list from the source

> [!quote] From the source
> - **FIFO** scheduling algorithms
> - **SJF** scheduling algorithms
> - **Round Robin** scheduling algorithms

## What each one does

| Algorithm | Order chosen | Strength | Weakness |
| --------- | ------------ | -------- | -------- |
| **FIFO** (First-In, First-Out) | whoever arrived first runs first, to completion | trivially simple, no starvation-before-turn | one long job blocks everything behind it (**convoy effect**) |
| **SJF** (Shortest Job First) | the shortest job runs first | minimum **average waiting time** | needs to know the length in advance; long jobs can **starve** |
| **Round Robin** | each job gets a fixed **time slice**, then goes to the back of the queue | **fair**, good **response time** | context-switch overhead; a poor slice size hurts throughput |

```text
  Jobs:  A(10)  B(2)  C(3)         — arrival order A, B, C

  FIFO         A────────── B── C───        average wait = (0 + 10 + 12)/3 ≈ 7.3
  SJF          B── C─── A──────────        average wait = (0 + 2 + 5)/3  ≈ 2.3
  Round Robin  A── B─ C── A── C─ A───…     every job starts early
   (slice = 2)
```

> [!info] Where you actually meet them
> - **FIFO** is the mental model of a run queue.
> - **SJF** is the theoretical optimum that real schedulers approximate with **priorities** and history (that is what [[15 - Thread Priorities]] is about).
> - **Round Robin** is the closest model of how an OS pre-empts threads — time slicing, exactly as drawn in [[04 - OS Scheduler]].

> [!tip] The concurrency lesson
> No algorithm is “best”: FIFO optimises simplicity, SJF averages, Round Robin responsiveness. The same trade-off appears in .NET — a **thread pool** deliberately queues work (FIFO-ish) instead of starting a thread per item, and `TaskScheduler` decides when a continuation runs.

---

**Prev:** [[10 - What is a Thread]] · **Index:** [[00 - Index]] · **Next:** [[12 - Process Control Block and Thread Anatomy]]

#async/threads
