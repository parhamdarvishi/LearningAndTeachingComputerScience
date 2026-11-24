---
title: IO Bound vs CPU Bound
chapter: 8
section: Workload Classification
tags:
  - async
  - io-bound
  - cpu-bound
  - performance
created: 2026-11-15
---

> [!abstract] Chapter 08 — Workload Classification
> Before choosing a concurrency tool, classify the work: is it **waiting** (I/O-bound) or **calculating** (CPU-bound)? The answer decides whether you need **async** or **parallelism**.

# 08 — IO Bound vs CPU Bound

## The distinction

> [!quote] From the source
> **I/O** — awaiting **network calls**, **database queries**, or **file operations**.
>
> **CPU** — **data processing**, **encryption**, or **image processing**.

| | **I/O-bound** | **CPU-bound** |
| --- | --- | --- |
| Where the time goes | **waiting** for something else | **executing** instructions |
| The thread while waiting | idle — blocked or suspended | 100 % busy |
| Best tool | **async / await** (concurrency) | **parallelism** across cores |
| More cores help? | barely | **yes**, almost linearly |
| .NET examples | `HttpClient.GetStringAsync`, `File.ReadAllTextAsync`, EF Core queries | hashing, compression, image filters, ML training |

## What an I/O-bound application is

> [!quote] From the source
> An **I/O-bound application** spends most of its time **waiting** for input/output operations such as network requests, database queries, or file operations.
>
> - Web server waiting for API responses
> - Application querying a database
> - Reading/writing large files
> - Sending emails
> - Uploading/downloading files from cloud storage
>
> Concurrency/async programming is often useful for I/O-bound applications.

```text
  I/O-bound timeline (one request)
  ─────────────────────────────────────────────────────────────►
  CPU ██░░░░░░░░░░░░░░░░░░░░░░░░██░░░░░░░░░░░░░░░░░░░░░░████
        request sent          response arrives        serialize
        (thread is FREE here — async releases it)
```

> [!warning] The most common mistake
> Wrapping an **I/O-bound** operation in `Task.Run` does not make it faster — it just **blocks a second thread pool thread** while the first one waits. See [[22 - Task Run Advantages and Disadvantages]].

> [!info] Next
> The mirror image — the **CPU-bound** application — is the next note: [[09 - CPU-Bound Applications]].

---

**Prev:** [[07 - Parallel Processing]] · **Index:** [[00 - Index]] · **Next:** [[09 - CPU-Bound Applications]]

#async/workloads
