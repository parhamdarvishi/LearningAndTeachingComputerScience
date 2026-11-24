---
title: Inheritance and Polymorphism
chapter: 11
section: The Four Pillars of OOP
tags:
  - csharp
  - oop
  - inheritance
  - polymorphism
created: 2026-11-14
---

> [!abstract] Chapter 11 — The Four Pillars of OOP
> **Inheritance** reuses code through a base class; **polymorphism** lets a derived class change the behaviour it inherited.

# 11 — Inheritance and Polymorphism

## Inheritance

> [!quote] By reference
> Inheritance is about **reusing code** by having a **subclass** derive from a **base** (super) class. All functionality in the base class is inherited by — and becomes available in — the derived class.

> [!example] `Exception` → `SqlException`
> The base `Exception` class has members implemented the same way for all exceptions. The derived `SqlException` class **inherits** those members and adds extra members relevant only when a SQL database exception occurs — for example a property for the database connection.

```csharp
public class Vehicle
{
    public string Brand { get; init; }
    public virtual void Move() => Console.WriteLine("Moving...");
}

public class Car : Vehicle          // Car inherits Brand and Move
{
    public override void Move() => Console.WriteLine("Driving on four wheels");
}
```

| Term | Meaning |
| ---- | ------- |
| **Base / super / parent** | the class being inherited from |
| **Derived / sub / child** | the class that inherits |
| **`:`** | the C# inheritance operator (single base class only) |
| **`base`** | access to the parent's members |

> [!info] C# rules of thumb
> A class can inherit **one** class (single inheritance) but **many** interfaces — see [[13 - Interfaces and Required Members]].

## Polymorphism

> [!quote] Definition
> The word **polymorph** means **many forms**. Polymorphism is about allowing a derived class to **override an inherited action** to provide **custom behaviour**.

> [!example] Same call, different behaviour
> ```csharp
> Vehicle v1 = new Car();
> Vehicle v2 = new Truck();
>
> v1.Move();   // Driving on four wheels
> v2.Move();   // Hauling cargo          ← same line of code, two behaviours
> ```

## The two kinds of polymorphism in C#

| Kind | Decided at | Mechanism |
| ---- | ---------- | --------- |
| **Static (compile-time)** | compilation time | **Method overloading**, **operator overloading** |
| **Dynamic (runtime)** | runtime | **Abstract classes / virtual + override** (the run-time type chooses the method) |

```csharp
// static polymorphism — the compiler picks the overload
public static int Add(int a, int b) => a + b;
public static double Add(double a, double b) => a + b;

// dynamic polymorphism — the runtime picks the override
public abstract class Shape { public abstract double Area(); }
public class Square : Shape { public double Side { get; init; } public override double Area() => Side * Side; }
```

## How `override` is resolved

> [!info] Runtime type checking
> When a virtual method is invoked, the **run-time type** of the object is checked for an overriding member. The overriding member in the **most derived** class is called — which might be the original member if no derived class overrode it. See [[35 - Packages, virtual and override]].

---

**Prev:** [[10 - Composition and Aggregation]] · **Next:** [[12 - Class Members and Properties]]

#csharp/oop/inheritance
