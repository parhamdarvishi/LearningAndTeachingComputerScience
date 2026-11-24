---
title: Programming Paradigms
chapter: 10
section: Language Foundations
tags:
  - golang
  - go
  - paradigm
  - fundamentals
created: 2026-11-15
---

> [!abstract] Chapter 10 — Language Foundations
> Paradigms are different **approaches to structuring and designing programs**, each with its own strengths and weaknesses depending on the problem domain and requirements. This note lists the main ones and then places **Go** among them.

# 10 — Programming Paradigms

## The paradigms

> [!quote] From the source
> These paradigms provide different approaches to structuring and designing programs, each with its own strengths and weaknesses depending on the problem domain and requirements.

| Paradigm | Core idea | Typical languages |
| -------- | --------- | ---------------- |
| **Procedural** | Programs are organised around **functions / procedures** that perform operations on data, based on **procedure calls** where functions are defined to do specific tasks. | C, Pascal |
| **Functional** | Treats computation as the **evaluation of mathematical functions**; avoids changing state and mutable data. Functions are **first-class citizens** — passable as arguments, returnable as values. | Haskell, Lisp, Erlang |
| **Imperative** | Focuses on the **sequence of statements that change a program's state**. Encompasses both procedural and object-oriented programming. | C, Java (imperative style) |
| **Declarative** | Expresses the **desired behaviour** without explicitly specifying the steps to achieve it. | SQL, HTML (markup) |
| **Logic** | Defines a set of **facts and rules**, then poses **queries** so the system infers new facts or relationships. | Prolog |
| **Event-Driven** | Programs are designed to **respond to events** — user input or system events. Common in GUIs and real-time systems. | JavaScript (web) |
| **Concurrent** | Handles **multiple tasks concurrently**, letting programs use multi-core processors efficiently and handle tasks in parallel. | Go, Erlang |
| **Parallel** | Divides a problem into **smaller tasks executed simultaneously** on multiple processors / cores. Typical of high-performance computing. | C++, Go (via goroutines) |
| **Aspect-Oriented (AOP)** | Complements OOP by modularising **cross-cutting concerns** (logging, security) into separate units called **"aspects"** — better separation of concerns. | AspectJ |
| **Dataflow** | Computation is modelled as a **directed graph**: nodes are processing units, edges are data dependencies. The **flow of data** dictates execution. | LabVIEW |
| **Reactive** | Manages and reacts to **asynchronous data streams and events**; useful for real-time data, UIs and streaming applications. | Rx |

## Where Go stands

> [!quote] Go's paradigm support (source table)
>
> | Paradigm | Go |
> | -------- | -- |
> | **Imperative** | ✅ Yes — the primary paradigm |
> | **Procedural** | ✅ Yes |
> | **Concurrent** | ✅ Yes — **very strong** |
> | **Object-Oriented** | ⚠️ Supported **in its own style** (no classes, no inheritance) |
> | **Functional** | ⚠️ **Limited** support (functions as values, closures — no map/filter in the language proper) |

```text
        Imperative  ─────────────►  the base paradigm
             │
    ┌────────┼─────────┬──────────────┐
    ▼        ▼         ▼              ▼
Procedural Concurrent  OOP        Functional
 (funcs)   (goroutines) (own style) (limited)
```

> [!info] Why "concurrent" is marked very strong
> Concurrency in Go is not a library — it is part of the language: `go f()`, `chan T`, `select`, `sync`. Compare with C, where concurrency means pthreads or a platform-specific library.

> [!warning] Go's OOP is "in its own style"
> Go has **methods, interfaces and embedding**, but **no classes and no inheritance**. Designs that rely on deep class hierarchies translate poorly; composition-based designs translate directly. See [[23 - OOP in Go vs CSharp]].

> [!tip] Practical reading
> Write **imperative, procedural** code by default, model with **structs + interfaces** where it helps, use **goroutines and channels** for concurrency, and borrow **functional** ideas (higher-order functions, pure helpers) where they simplify data transformation.

---

**Prev:** [[09 - Go Characteristics]] · **Index:** [[00 - Index]] · **Next:** [[11 - Software Design Principles]]

#go/foundations/paradigms
