---
title: Delegates, Func and Action
chapter: 37
section: Testing, Delegates and SOLID
tags:
  - csharp
  - delegates
  - func
  - action
created: 2026-11-14
---

> [!abstract] Chapter 37 — Testing, Delegates and SOLID
> **Delegates** as type-safe function pointers — and the built-in generics that replace them: **`Func`**, **`Action`**, **`Predicate`**.

# 37 — Delegates, Func and Action

## Delegates

We use delegates when we:

- **Want to pass a function as a parameter.**
- **Handle callback functions or event handlers.**
- **Define the method signature.**
- **Declare an event.**
- **Declare an anonymous type.** *(the source wording — a delegate is the usual vehicle for an anonymous method/lambda)*

### Syntax

```csharp
[access modifier] delegate [return type] [delegate name]([parameters])
```

```csharp
public delegate void NotifyHandler(string message);          // declare the shape
```

> [!quote] From the source
> A delegate **can be declared outside of the class or inside the class**. Practically, it **should be declared outside** the class.

```csharp
public delegate int MathOperation(int a, int b);

public class Calculator
{
    public int Run(MathOperation op, int a, int b) => op(a, b);
}

int result = new Calculator().Run((x, y) => x + y, 3, 4);    // 7
```

## What is Func & Action?

> [!quote] Definition
> In .NET, **`Func`** and **`Action`** types are **built-in generic delegates** that should be used for most common delegates **instead of creating new custom delegates**.

| Delegate | Parameters | Returns |
| -------- | ---------- | ------- |
| **`Func<T, TResult>`** | takes parameters | **returns a value** |
| **`Action<T>`** | takes parameters | **returns nothing** (`void`) |
| **`Predicate<T>`** | takes a **single** parameter | **returns `bool`** |

```csharp
Func<int, int, int>  add    = (a, b)  => a + b;
Action<string>       print  = message => Console.WriteLine(message);
Predicate<int>       isEven = number  => number % 2 == 0;

Console.WriteLine(add(2, 3));     // 5
print("hello");
Console.WriteLine(isEven(4));     // True
```

## `Func` / `Action` families

| Declaration | Meaning |
| ----------- | ------- |
| `Action` | no parameters, no return |
| `Action<T>` | one parameter, no return |
| `Action<T1,T2>` | two parameters, no return |
| `Func<TResult>` | no parameters, returns `TResult` |
| `Func<T,TResult>` | one parameter, returns a value |
| `Func<T1,T2,TResult>` | two parameters, returns a value |

> [!tip] Use the built-ins
> Define your own delegate **only** when you need a **named, documented signature** that will appear in a public API or when you want `ref`/`out` parameters (which `Func`/`Action` cannot express).

> [!info] Delegates are multicast
> `+=` and `-=` combine and remove handlers — the mechanism behind every C# `event`:
> ```csharp
> Action<string> log = Console.WriteLine;
> log += s => File.AppendAllText("log.txt", s + Environment.NewLine);
> log("one line, two destinations");
> ```

> [!info] Related
> Lambdas: [[30 - Query Syntax and Method Syntax#Lambda Expression]] · Events as members: [[12 - Class Members and Properties]]

---

**Prev:** [[36 - Types of Testing]] · **Next:** [[38 - Runtime vs Compile Time]]

#csharp/delegates
