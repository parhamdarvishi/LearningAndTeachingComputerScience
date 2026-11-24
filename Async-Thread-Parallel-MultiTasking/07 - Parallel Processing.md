---
title: Parallel Processing
chapter: 7
section: Workload Classification
tags:
  - async
  - parallelism
  - concurrency
created: 2026-11-15
---

> [!abstract] Chapter 07 — Workload Classification
> **Parallel processing** is concurrency with a purpose: <mark>take a big job, split it up, run the pieces at the same time</mark> — and, like multithreading, it is implemented with threads.

# 07 — Parallel Processing

## Definition

> [!quote] From the source
> **Parallel Processing (programming)** — doing lots of work by dividing it up among multiple threads that run concurrently. Parallel processing uses multithreading.

## The two ideas side by side

| | **Concurrency** | **Parallelism** |
| --- | --- | --- |
| Question it answers | “How do I *deal with* many things at once?” | “How do I *finish* this big job faster?” |
| Structure | many independent tasks, interleaved | one job, **divided** into pieces |
| Needs multiple cores? | no | **yes** — otherwise it is only time slicing |
| Typical .NET tool | `async` / `await` | `Parallel.For`, PLINQ, `Task.Run` + `Task.WhenAll` |
| Source chapter | [[01 - Concurrency]] | this note |

```text
   Concurrency (interleaved)              Parallelism (divided)

   time ───────────────────►              time ───────────────────►
   T1 ████░░░░████░░░░████                job ████████████████████
   T2 ░░░░████░░░░████░░░░                    ├── chunk A ──┐
   T3 ░░░░░░░░████░░░░████                    ├── chunk B ──┤ run at
                                              └── chunk C ──┘ the same
   one core is enough                         instant, on 3 cores
```

> [!info] “Dividing it up” is the whole trick
> Parallel processing only pays off when the work is **independent and splittable**. If the chunks must wait for each other (a shared counter, a lock, a database), the coordination cost can erase the gain — that is the subject of [[24 - Thread Safety and Race Conditions]].

> [!tip] Which workloads benefit
> Heavy computation, not waiting: encoding, hashing, image processing, large numeric loops. The next note draws that line precisely: [[08 - IO Bound vs CPU Bound]].

---

**Prev:** [[06 - Scheduler Topics for Practice]] · **Index:** [[00 - Index]] · **Next:** [[08 - IO Bound vs CPU Bound]]

#async/workloads
