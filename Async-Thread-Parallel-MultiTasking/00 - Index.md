---
title: Async / Thread / Parallel / MultiTasking — Index
chapter: 0
section: Index
tags:
  - async
  - threading
  - concurrency
  - index
created: 2026-11-15
---

> [!abstract] Async / Thread / Parallel / MultiTasking — concurrency from the ground up
> A complete, chapter-by-chapter reference of the **concurrency** notes: from **what concurrency actually is**, through the **process → thread → scheduler** chain of the operating system, the **Go scheduler (`G-M-P`)**, **I/O-bound vs CPU-bound** work, **threads and the thread pool**, **`async` / `await`** and the **`Task` family**, to the **classic interview questions** and **synchronization, deadlocks and `SpinLock`**.
>
> **26 notes** (24 chapters + an appendix pair) · ordered exactly like the source material · every Persian passage translated to English.

---

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 1. Foundations · `01 – 02`

| # | Note |
| :-: | ---- |
| 01 | [[01 - Concurrency]] |
| 02 | [[02 - Process]] |

## 🟦 2. Operating System and Scheduling · `03 – 06`

| # | Note |
| :-: | ---- |
| 03 | [[03 - Step by Step Understanding of a Process]] |
| 04 | [[04 - OS Scheduler]] |
| 05 | [[05 - Go Scheduler]] |
| 06 | [[06 - Scheduler Topics for Practice]] |

## 🟩 3. Workload Classification · `07 – 09`

| # | Note |
| :-: | ---- |
| 07 | [[07 - Parallel Processing]] |
| 08 | [[08 - IO Bound vs CPU Bound]] |
| 09 | [[09 - CPU-Bound Applications]] |

## 🟨 4. Threads · `10 – 16`

| # | Note |
| :-: | ---- |
| 10 | [[10 - What is a Thread]] |
| 11 | [[11 - Scheduling Algorithms]] |
| 12 | [[12 - Process Control Block and Thread Anatomy]] |
| 13 | [[13 - Foreground and Background Threads]] |
| 14 | [[14 - Starting and Stopping Threads]] |
| 15 | [[15 - Thread Priorities]] |
| 16 | [[16 - Thread-Local Variables]] |

## 🟧 5. Asynchrony in C# · `17 – 20`

| # | Note |
| :-: | ---- |
| 17 | [[17 - Async Await in CSharp]] |
| 18 | [[18 - Asynchronous Program Example]] |
| 19 | [[19 - Async Task and Async Task of T]] |
| 20 | [[20 - ValueTask vs Task]] |

## 🟥 6. Multitasking with Task · `21 – 23`

| # | Note |
| :-: | ---- |
| 21 | [[21 - Multithreading in .NET and the Task Class]] |
| 22 | [[22 - Task Run Advantages and Disadvantages]] |
| 23 | [[23 - Thread Sleep vs Task Delay]] |

## ⬛ 7. Synchronization and Safety · `24 – 26`

| # | Note |
| :-: | ---- |
| 24 | [[24 - Thread Safety and Race Conditions]] |
| 25 | [[25 - Threading Primitives Compared]] |
| 26 | [[26 - Deadlocks and SpinLock]] |

## 📎 Appendix

| # | Note |
| :-: | ---- |
| — | [[27 - Style Snippet]] *(optional CSS for this folder)* |
| — | [[Async_Thread_Parallel_MultiTasking]] *(original source material)* |

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `chapter` and a `section` property plus an `#async/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] Styling
> See [[27 - Style Snippet]] for the optional CSS snippet (shipped both as `_css/async-thread-notes.css` and as `.obsidian/snippets/async-thread-notes.css`) that adds the concurrency colour palette, card-style headings and a calmer code palette for this folder.

> [!note] Translation policy
> The original file mixes English and Persian. In these notes every Persian sentence has been **rewritten in English** — nothing was dropped, only translated. Where the source order of a sentence was scrambled by right-to-left copy/paste, the sentence was rebuilt in correct English word order, keeping the original meaning.

> [!info] Related material in this vault
> **[[CSharp/00 - Index|CSharp]]** — especially *[[CSharp/31 - async await and foreach Internals|async await and foreach Internals]]*, *[[CSharp/40 - Lock, Covariance and Contravariance|Lock, Covariance and Contravariance]]* and *[[CSharp/41 - Disposable, Volatile and Async Streams|Disposable, Volatile and Async Streams]]* — and **[[Golang/20 - Concurrency, Standard Library and HTTP|Concurrency, Standard Library and HTTP]]**, which covers the goroutine side of [[05 - Go Scheduler]].

#async/index
