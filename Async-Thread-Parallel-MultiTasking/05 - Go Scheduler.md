---
title: Go Scheduler
chapter: 5
section: Operating System and Scheduling
tags:
  - async
  - scheduler
  - golang
  - goroutine
created: 2026-11-15
---

> [!abstract] Chapter 05 — Operating System and Scheduling
> Go does not need *more* threads — it adds a **scheduler between the application and the OS**. This note introduces the **G-M-P model** and the sharpest line in the whole material: <mark>a goroutine is not one-to-one with a thread</mark>.

# 05 — Go Scheduler

## The key note

> [!quote] From the source — translated from Persian
> **Note:** a **goroutine** is **not** the equivalent of a **thread** in Go. A **scheduler** — which the **OS** provides — sits **between** the **application** and the OS.

> [!info] The pictures in the source
> The source embeds two screenshots: one labelled **OS / Application** and one labelled **Go**. Read together they say the same thing as the sentence above — the Go runtime inserts its own scheduling layer *inside* the application, so the OS only sees a small number of threads (M), not thousands of goroutines (G).

## G-M-P

> [!quote] From the source
> - **G** = **Goroutine**
> - **M** = **Machine / OS Thread**
> - **P** = **Processor**

| Symbol | Name | What it is in practice |
| ------ | ---- | ---------------------- |
| **G** | Goroutine | A tiny unit of work with its own stack (starts around 2 KB and grows) |
| **M** | Machine / OS thread | A real thread the OS schedules |
| **P** | Processor | A scheduling context — a permit to run Go code; `GOMAXPROCS` of them |

```text
                  Go Scheduler  (inside the runtime)

        ┌── P0 ──┐     ┌── P1 ──┐     ┌── P2 ──┐     ┌── P3 ──┐
        │ local  │     │ local  │     │ local  │     │ local  │
        │ runq G │     │ runq G │     │ runq G │     │ runq G │
        └───┬────┘     └───┬────┘     └───┬────┘     └───┬────┘
            │              │              │              │
            ▼              ▼              ▼              ▼
        ┌── M0 ──┐     ┌── M1 ──┐     ┌── M2 ──┐     ┌── M3 ──┐
        │ OS th. │     │ OS th. │     │ OS th. │     │ OS th. │
        └───┬────┘     └───┬────┘     └───┬────┘     └───┬────┘
            ▼              ▼              ▼              ▼
        ┌── C0 ──┐     ┌── C1 ──┐     ┌── C2 ──┐     ┌── C3 ──┐
        │  core  │     │  core  │     │  core  │     │  core  │
        └────────┘     └────────┘     └────────┘     └────────┘

   many G  ──►  one M  (multiplexing)  ──►  one core at a time
```

> [!tip] Three rules of thumb for G-M-P
> - **G** is cheap — you can have hundreds of thousands of them.
> - **M** is expensive — the OS limits how many you want.
> - **P** is the *concurrency degree* — `GOMAXPROCS` defaults to the number of cores, so at most *P* goroutines execute Go code at any instant.

## Concurrency vs parallelism

> [!quote] From the source — translated from Persian
> - This is the famous **G-M-P model**.
> - **Concurrency** = managing several tasks in an interleaved / overlapping way.
> - **Parallelism** = actually executing several tasks at the same instant, on several processors.

> [!warning] The sentence people get wrong
> **Goroutines do not make anything parallel by themselves.** They make the *program structure* concurrent. Real parallelism requires more than one **P** *and* more than one **core** — otherwise goroutines only take turns.

> [!info] Related material in this vault
> The Go side of this is covered in more detail in [[Golang/20 - Concurrency, Standard Library and HTTP|Concurrency, Standard Library and HTTP]]. The next note lists the scheduler internals worth studying as an exercise: [[06 - Scheduler Topics for Practice]].

---

**Prev:** [[04 - OS Scheduler]] · **Index:** [[00 - Index]] · **Next:** [[06 - Scheduler Topics for Practice]]

#async/os
