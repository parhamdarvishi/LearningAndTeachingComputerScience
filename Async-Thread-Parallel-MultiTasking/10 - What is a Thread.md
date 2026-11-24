---
title: What is a Thread
chapter: 10
section: Threads
tags:
  - async
  - thread
  - multithreading
created: 2026-11-15
---

> [!abstract] Chapter 10 — Threads
> The shortest definition in the whole material — and the one everything else hangs on: <mark>a thread is the smallest unit of execution within a program</mark>.

# 10 — What is a Thread

## Definition

> [!quote] From the source
> <mark>"thread" refers to the smallest unit of execution within a program.</mark>

## Compared to its neighbours

| Unit | Scope | “Smallest unit of…” |
| ---- | ----- | ------------------- |
| **Process** | an isolated container of resources | *resource ownership* — see [[02 - Process]] |
| **Thread** | a path of execution inside a process | **execution** ← this note |
| **Goroutine** | a logical task inside the Go runtime | *scheduling* — see [[05 - Go Scheduler]] |
| **Task** | a promise of an asynchronous operation in .NET | *composition / awaiting* — see [[21 - Multithreading in .NET and the Task Class]] |

```text
  Process
  ┌──────────────────────────────────────────────────────────┐
  │  shared: code, heap, handles, static data                │
  │                                                          │
  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
  │  │  Thread 1    │  │  Thread 2    │  │  Thread 3    │    │
  │  │ own stack    │  │ own stack    │  │ own stack    │    │
  │  │ own PC       │  │ own PC       │  │ own PC       │    │
  │  │ own regs     │  │ own regs     │  │ own regs     │    │
  │  └──────────────┘  └──────────────┘  └──────────────┘    │
  └──────────────────────────────────────────────────────────┘
```

> [!info] Why “smallest unit **of execution**” is precise
> A thread is the smallest thing the **OS scheduler can run**. Nothing smaller is scheduled by the OS. That is why the *parts* a thread owns — its **stack**, **program counter** and **registers** — are the exact contents of the “thread anatomy” slide on [[12 - Process Control Block and Thread Anatomy]].

> [!tip] The cost that follows
> Every thread needs its own stack (typically **1 MB** of reserved address space on .NET for a `Thread`). Thousands of threads is therefore *thousands of megabytes* — the reason managed runtimes add pools, `Task`s and goroutines on top of raw threads.

---

**Prev:** [[09 - CPU-Bound Applications]] · **Index:** [[00 - Index]] · **Next:** [[11 - Scheduling Algorithms]]

#async/threads
