---
title: CPU-Bound Applications
chapter: 9
section: Workload Classification
tags:
  - async
  - cpu-bound
  - parallelism
created: 2026-11-15
---

> [!abstract] Chapter 09 — Workload Classification
> A **CPU-bound application** spends most of its time **calculating** — and that is exactly the workload where <mark>more cores turn into more throughput</mark>.

# 09 — CPU-Bound Applications

## Definition

> [!quote] From the source
> A **CPU-bound application** spends most of its time performing calculations using the processor.
>
> - Mathematical calculations
> - Video encoding
> - Image processing
> - Machine-learning model training
> - Encryption/hashing
> - Large data computations
>
> Parallelism/multiple CPU cores is often useful for CPU-bound applications.

## Reading the list

| Example | Why it is CPU-bound |
| ------- | ------------------- |
| Mathematical calculations | pure arithmetic — no external system to wait for |
| Video encoding | transform every frame: billions of deterministic operations |
| Image processing | per-pixel filters over millions of pixels |
| ML model training | matrix multiplications, repeated for hours |
| Encryption / hashing | the point of the algorithm is to burn CPU cycles |
| Large data computations | aggregation over huge in-memory sets |

## What “useful” means here

```text
  1 core    ████████████████████████████████  40 s
  4 cores   ██████████                      10 s   ← near-linear speed-up
  8 cores   █████                           5 s
```

> [!tip] The right tool
> For these jobs you want **`Task.Run`** to move work off the calling thread and **`Parallel.For` / `Parallel.ForEach` / PLINQ** or `Task.WhenAll` to spread it across cores. `async` / `await` alone would not help: there is nothing to wait for, so the thread would stay busy anyway.

```csharp
// CPU-bound: parallelise across cores
var results = await Task.WhenAll(
    Enumerable.Range(0, Environment.ProcessorCount)
              .Select(i => Task.Run(() => ComputeHeavyChunk(i))));
```

```csharp
// I/O-bound: never wrap in Task.Run — await it directly
var json = await httpClient.GetStringAsync(url);
```

> [!warning] Do not mix the two models
> - Putting **CPU-bound** work on a thread whose *job* is to stay responsive (a UI thread) is legitimate — that is what `Task.Run` is for.
> - Putting **I/O-bound** work inside `Task.Run` is not: it burns a pool thread to *wait*. See [[22 - Task Run Advantages and Disadvantages]] and [[23 - Thread Sleep vs Task Delay]].

> [!info] Back to the previous note
> The comparison table lives in [[08 - IO Bound vs CPU Bound]]; the concept of dividing work is [[07 - Parallel Processing]].

---

**Prev:** [[08 - IO Bound vs CPU Bound]] · **Index:** [[00 - Index]] · **Next:** [[10 - What is a Thread]]

#async/workloads
