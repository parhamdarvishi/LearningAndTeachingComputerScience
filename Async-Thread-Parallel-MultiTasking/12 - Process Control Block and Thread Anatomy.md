---
title: Process Control Block and Thread Anatomy
chapter: 12
section: Threads
tags:
  - async
  - process
  - thread
  - operating-system
created: 2026-11-15
---

> [!abstract] Chapter 12 — Threads
> Every process has a **main thread**, and beside it a **GC thread** and a **finalization thread** come into play. This note also lists the **four things every thread owns**.

# 12 — Process Control Block and Thread Anatomy

## The slide in English

> [!quote] From the source — translated from Persian
> To understand this, we must know that **every program is an executable file**. In every process we have **one main thread**, and beside it a **GC thread** and a **finalization thread** also come into play, together with the **processor**.
>
> **Program under execution is known as process, and thread is the basic unit of execution.**

> [!info] Reading the source order correctly
> The Persian line in the source is scrambled by right-to-left copy/paste. Read in the intended order it contains two statements:
> 1. **Every program is an executable file**; when it runs it becomes a **process**, and every process has a **main thread**.
> 2. Beside that main thread, the **GC thread** and the **finalization thread** come into play, together with the **processor**.
>
> The English sentence kept verbatim in the source — *“Program under execution is known as process and thread is basic unit of execution.”* — is the same idea as [[02 - Process]] and [[10 - What is a Thread]].

## The threads you get for free in .NET

| Thread | Role |
| ------ | ---- |
| **Main thread** | Runs `Main`; where your code starts |
| **GC thread** | Runs the garbage collector — a *background* thread in .NET Server GC |
| **Finalization thread** | Runs `~Finalizer()` bodies for objects in the finalization queue |

> [!warning] Why the GC thread matters for concurrency
> A **blocking** call on the main thread cannot stop the GC, but it *can* block the finalization thread from running finalizers, and it definitely blocks your own async continuations from resuming. This is the practical reason to avoid `Thread.Sleep` and `.Result` — see [[23 - Thread Sleep vs Task Delay]].

## Anatomy of a thread

> [!quote] From the source — translated from Persian
> **Every thread contains:**
> - Thread id
> - Program counter
> - Register set
> - Stack

| Part | What it holds | Why it must be per-thread |
| ---- | ------------- | ------------------------- |
| **Thread id** | The kernel's identifier | the scheduler refers to threads by this |
| **Program counter** | The address of the next instruction | two threads are at different places in the code |
| **Register set** | The CPU registers (including flags, stack pointer) | they *are* the machine state |
| **Stack** | Local variables, parameters, return addresses | one stack per path of execution |

```text
  Thread
  ┌──────────────────────────────────────────┐
  │  Thread id        : 0x1A2B               │
  │  Program counter  : 0x7FF6_0100          │  ← where to execute next
  │  Registers        : RAX RBX RCX … RSP    │  ← the machine state
  │  Stack            : ┌───────────────┐    │
  │                     │ main() frame  │    │
  │                     │ DoWork() frame│    │
  │                     └───────────────┘    │
  └──────────────────────────────────────────┘
        this whole block is the thread's CONTEXT
        — saved and restored on every context switch ([[04 - OS Scheduler]])
```

> [!tip] The bridge to async
> When a thread is pre-empted, the OS saves **exactly this block** — id, PC, registers, stack pointer — so it can resume later. `async` / `await` does something similar *in user space*: it saves the state machine's state and returns the **thread** to the pool — see [[17 - Async Await in CSharp]].

---

**Prev:** [[11 - Scheduling Algorithms]] · **Index:** [[00 - Index]] · **Next:** [[13 - Foreground and Background Threads]]

#async/threads
