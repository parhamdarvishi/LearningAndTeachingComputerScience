---
title: Step by Step Understanding of a Process
chapter: 3
section: Operating System and Scheduling
tags:
  - async
  - process
  - operating-system
created: 2026-11-15
---

> [!abstract] Chapter 03 — Operating System and Scheduling
> The first of the two **step-by-step** slides: what the OS gives a process, why a process is **more than memory**, and why it needs **threads** to actually run.

# 03 — Step by Step Understanding of a Process

## Step 1 — The OS creates a process for you

> [!quote] From the source — translated from Persian
> When you run an application — for example **VS Code** or **Chrome**, or a **Go** program — the operating system **creates a process** for it.
>
> - You can think of the process as a **container / box**: every resource the program needs is managed **inside** it.
> - For example: **Memory**, **handles** and **threads**.

```text
 you press Run
       │
       ▼
 ┌────────────── OS ──────────────┐
 │  create process                │
 │    ├── reserve address space   │
 │    ├── load the executable     │
 │    ├── build handle table      │
 │    └── start the main thread   │
 └───────────────┬────────────────┘
                 ▼
           Process (container)
```

## Step 2 — Memory has two parts

> [!quote] From the source — translated from Persian
> In memory we have **two parts**: one for **code**, and one for **data**.

| Region | Holds | Typical contents |
| ------ | ----- | ---------------- |
| **Code** | The instructions | the compiled method bodies, shared and read-only |
| **Data** | Everything the code works on | globals, constants, the heap, the stacks |

> [!info] Why this split is mentioned in a concurrency note
> The **code** region is shared and read-only, which is why several threads can execute the *same* method at the same time without copying it. The **data** region is where the danger lives: two threads touching the same heap object is exactly the race condition described in [[24 - Thread Safety and Race Conditions]].

> [!tip] Continue the chain
> A process with memory but no thread does nothing. The next note adds the two missing pieces — **threads** and the **OS scheduler** — here: [[04 - OS Scheduler]].

---

**Prev:** [[02 - Process]] · **Index:** [[00 - Index]] · **Next:** [[04 - OS Scheduler]]

#async/os
