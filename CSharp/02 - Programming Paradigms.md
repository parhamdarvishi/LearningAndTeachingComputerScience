---
title: Programming Paradigms
chapter: 2
section: Platform and Paradigms
tags:
  - csharp
  - paradigm
  - fundamentals
created: 2026-11-14
---

> [!abstract] Chapter 02 — Platform and Paradigms
> The major **ways of structuring a program** — and where C# sits among them.

# 02 — Programming Paradigms

> [!quote] Why paradigms matter
> Paradigms provide different approaches to structuring and designing programs, each with its own strengths and weaknesses depending on the problem domain and requirements.

## The paradigms

| Paradigm | Core idea | Typical languages |
| -------- | --------- | ---------------- |
| **Procedural** | Programs are organised around **functions / procedures** that operate on data, based on procedure calls. | C, Pascal |
| **Functional** | Computation is treated as the **evaluation of mathematical functions**; state and mutable data are avoided. Functions are first-class citizens (passed and returned as values). | Haskell, Lisp, Erlang, F# |
| **Imperative** | The focus is on the **sequence of statements that change program state**. Encompasses procedural and object-oriented programming. | C, Java (imperative style) |
| **Declarative** | You describe **what** is desired, not the steps to achieve it. | SQL, HTML (markup) |
| **Logic** | You define **facts and rules**, then pose queries; the system infers new facts and relationships. | Prolog |
| **Event-driven** | The program **responds to events** — user input, system events. Common in GUIs and real-time systems. | JavaScript (web), C# (WinForms/WPF) |
| **Concurrent** | Handles **multiple tasks at the same time**, so multi-core processors are used efficiently. | Go, Erlang, C# (async/TPL) |
| **Parallel** | Divides a problem into **smaller tasks executed simultaneously** on several processors/cores; typical of high-performance computing. | C#, C++ (PLINQ, TPL) |
| **Aspect-oriented (AOP)** | Complements OOP by modularising **cross-cutting concerns** (logging, security) into separate units called *aspects*. | AspectJ, C# (IL weaving, interceptors) |
| **Dataflow** | Computation is modelled as a **directed graph**: nodes are processing units, edges are data dependencies; data flow dictates execution. | LabVIEW, TPL Dataflow |
| **Reactive** | Manages and reacts to **asynchronous data streams and events**; excellent for real-time data and user interfaces. | Rx (Reactive Extensions), C# |

> [!info] C# is multi-paradigm
> C# is not "an OOP language" only. In one file you can write imperative code, use LINQ's **functional** style, model with **objects**, and handle **events**, **concurrency** and **reactive** streams.

## How to choose

> [!tip] Rule of thumb
> Pick the paradigm that makes the **problem** easiest to express — not the one that makes the *syntax* shortest. OOP for domain modelling, LINQ/functional for data transformations, async/concurrent for I/O, events for UI.

---

**Prev:** [[01 - Windows Applications]] · **Next:** [[03 - Software Design Principles]]

#csharp/paradigm
