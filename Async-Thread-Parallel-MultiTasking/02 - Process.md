---
title: Process
chapter: 2
section: Foundations
tags:
  - async
  - process
  - operating-system
created: 2026-11-15
---

> [!abstract] Chapter 02 — Foundations
> A **process** is what the operating system creates when you run an application. Think of it as a <mark>container</mark> that holds every <mark>resource</mark> the application uses and maintains while it runs.

# 02 — Process

## Definition

> [!quote] From the source
> When you run an application, such as an IDE or editor, the operating system **starts a process** for the application. You can think of a process **like a container** that holds all the **resources** an application uses and maintains as it runs.

## The idea in one picture

```text
           ┌──────────────────────── Process ────────────────────────┐
           │                                                         │
           │   ┌──────────────┐   ┌──────────────┐   ┌────────────┐   │
   you ──► │   │   Code       │   │    Data      │   │  Handles   │   │
  launch   │   └──────────────┘   └──────────────┘   └────────────┘   │
   it      │    instructions      globals/heap      files, sockets    │
           │                                                         │
           │   ┌──────────────────────────────────────────────────┐   │
           │   │  Threads — at least one (the main thread)        │   │
           │   └──────────────────────────────────────────────────┘   │
           └─────────────────────────────────────────────────────────┘
```

| Property | Meaning |
| -------- | ------- |
| **Container** | The process owns the resources; the code runs *inside* it |
| **Isolation** | Two processes cannot reach each other's memory directly — they need IPC |
| **At least one thread** | Every process starts with a main thread |
| **Identity** | A process id (PID), an owner, a security token and a priority |

> [!info] Why the note starts here
> Concurrency is *about* threads, but threads **never exist on their own** — they exist inside a process. That is the reason the next note walks the chain **process → memory → thread → OS scheduler**, and the note after that shows how Go packs many logical goroutines onto that same structure: [[03 - Step by Step Understanding of a Process]].

> [!tip] Practical echo of the definition
> In `Task Manager` / `ps` / `top` each running application is one process; in `dotnet-counters` or `dotnet-dump` you attach to a process. The mental model of a *container of resources* is what makes those tools predictable.

---

**Prev:** [[01 - Concurrency]] · **Index:** [[00 - Index]] · **Next:** [[03 - Step by Step Understanding of a Process]]

#async/foundations
