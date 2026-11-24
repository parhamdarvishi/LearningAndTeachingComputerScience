---
title: Method Overloading
chapter: 15
section: Classes and Members
tags:
  - csharp
  - overloading
  - polymorphism
created: 2026-11-14
---

> [!abstract] Chapter 15 — Classes and Members
> Several methods with the **same name** and **different parameters** — and why the compiler loves it.

# 15 — Method Overloading

> [!info] Definition (translated from the Persian source)
> When several **same-named methods with different parameters** are placed in one class, the methods are said to be **overloaded**.

```csharp
public class Calculator
{
    public int    Add(int a, int b)          => a + b;
    public double Add(double a, double b)    => a + b;
    public int    Add(int a, int b, int c)   => a + b + c;
}
```

## Why we use overloaded methods

- **One concept, several input shapes.** Overloads provide a method **in different forms** so that using it becomes **easier** for the caller.
- **No naming noise.** Without overloads you would need `AddInts`, `AddDoubles`, `AddThree` — the *same* operation under three unrelated names.
- **Readability.** The caller sees `Add(...)` and the IDE shows the applicable overload.

> [!quote] From the source
> **Method overloading is the common way of implementing polymorphism.** Why do we need it? To perform the **same kind of operation in different ways** — that is, for **different inputs**.

> [!warning] The rules of overload resolution
> - The **type and access level of the methods do not need to be identical** to count as overloads.
> - It is **not legal** to declare two overloads that differ **only** by return type — the parameters must differ.
> - Overload resolution is done **at compile time** (this is **static polymorphism**, see [[11 - Inheritance and Polymorphism#The two kinds of polymorphism in C|static vs dynamic polymorphism]]).

## Overloading vs overriding

| | **Overloading** | **Overriding** |
| --- | --------------- | -------------- |
| Where | same class (or inherited set) | derived class |
| Changes | the **parameter list** | the **implementation** |
| Keyword | none | `override` (+ `virtual`/`abstract` on the base) |
| Resolved | compile time | runtime |
| Kind | static polymorphism | dynamic polymorphism |

> [!example] `Console.WriteLine` is the most overloaded method you use
> `WriteLine()`, `WriteLine(string)`, `WriteLine(int)`, `WriteLine(object)`, `WriteLine(string, params object[])`, … all in one class.

---

**Prev:** [[14 - Access Modifiers]] · **Next:** [[16 - Static]]

#csharp/overloading
