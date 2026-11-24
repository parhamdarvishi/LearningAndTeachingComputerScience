---
title: Runtime vs Compile Time
chapter: 38
section: Testing, Delegates and SOLID
tags:
  - csharp
  - runtime
  - compiler
created: 2026-11-14
---

> [!abstract] Chapter 38 — Testing, Delegates and SOLID
> The two moments in the life of a program: **compile time** and **runtime** — and what each one can (and cannot) catch.

# 38 — Runtime vs Compile Time

> [!quote] Definition
> **Compile time** is the period when the programming code (such as C#, Java, C, Python) is **converted to machine code** (binary code). **Runtime** is the period of time when a program is **running**, and generally occurs **after compile time**.

```text
   Source code (.cs)
        │
        ▼
   ┌──────────┐        IL / CIL        ┌──────────────┐      machine code     ┌───────────┐
   │ Compiler │ ─────────────────────► │  Assembly    │ ────────────────────► │   CPU     │
   └──────────┘   (.exe / .dll)         │ (JIT)        │                       └───────────┘
        └────────── compile time ──────►└──────────── runtime ───────────────►
```

## What can each moment catch?

| | **Compile time** | **Runtime** |
| --- | ---------------- | ----------- |
| When | while building | while executing |
| Errors found | syntax, type mismatch, missing members, overload resolution | `NullReferenceException`, `IndexOutOfRange`, division by zero, file not found, provider errors |
| Example | `string s = 5;` | `list[10]` on a 3-item list |
| Fix cost | low | high |
| Tests involved | — | unit / integration / system |

> [!warning] The most expensive bugs are runtime bugs
> Anything that depends on **data** — a `null` you did not expect, a file that is not there, a database that is down — cannot be caught by the compiler. That is exactly what [[36 - Types of Testing]] and null-safety (`?.`, `??`, `TryGet…`) are for.

> [!info] C# straddles both worlds
> - **Static bound** (`virtual`, `override` → runtime dispatch! but overloads → compile time) — see [[11 - Inheritance and Polymorphism]].
> - **Generics** are mostly compile time (with runtime instantiations).
> - **Reflection** is a purely runtime way of using types.

> [!tip] Push errors left
> Every check the compiler can make for you is a check you will never debug at 2 a.m. Prefer **strong types** over `object`, `string` keys and `dynamic`; prefer `record` over string-joined data.

---

**Prev:** [[37 - Delegates, Func and Action]] · **Next:** [[39 - SOLID Principles]]

#csharp/runtime
