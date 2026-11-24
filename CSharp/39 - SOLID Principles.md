---
title: SOLID Principles
chapter: 39
section: Testing, Delegates and SOLID
tags:
  - csharp
  - solid
  - design-principles
created: 2026-11-14
---

> [!abstract] Chapter 39 — Testing, Delegates and SOLID
> The five principles, each with its worked example — **SRP**, **OCP**, **LSP**, **ISP** and **DIP**.

# 39 — SOLID Principles

| Letter | Principle | Short form |
| :----: | --------- | ---------- |
| **S** | Single Responsibility | one job per class |
| **O** | Open / Closed | extend, don't modify |
| **L** | Liskov Substitution | subtype must be substitutable |
| **I** | Interface Segregation | small, focused interfaces |
| **D** | Dependency Inversion | depend on abstractions |

## Single Responsibility Principle (SRP)

> [!quote] Definition
> A class should have **only one reason to change**, meaning it should have **only one job or responsibility**.

> [!example] `ReportGenerator` / `ReportPrinter`
> `ReportGenerator` is responsible for **generating** the report, and `ReportPrinter` is responsible for **printing** the report. This follows SRP by **separating the responsibilities**.

```csharp
// ❌ two reasons to change: report content AND printing
public class ReportGenerator
{
    public string Build() => "...";
    public void Print(string report) => /* printer driver details */;
}

// ✅ each class has exactly one reason to change
public class ReportGenerator { public string Build() => "..."; }
public class ReportPrinter   { public void Print(string report) { /* ... */ } }
```

> [!tip] The test
> Finish the sentence: *"This class changes when …"* — if you need **"and"**, the class has too many responsibilities.

## Open/Closed Principle (OCP)

> [!quote] Definition
> Software entities (classes, modules, functions) should be **open for extension, but closed for modification**.

> [!example] `Shape`
> The `Shape` class is **open for extension** by adding new shapes (like `Circle` and `Rectangle`), but the base `Shape` class itself **does not need to be modified**.

```csharp
public abstract class Shape
{
    public abstract double Area();
}

public class Circle    : Shape { public double R { get; init; } public override double Area() => Math.PI * R * R; }
public class Rectangle : Shape { public double W { get; init; } public double H { get; init; } public override double Area() => W * H; }
// adding Triangle later changes NOTHING in Shape or in existing shapes
```

> [!warning] The `switch` smell
> `switch (shape.Type) { case "circle": … case "square": … }` must be edited for **every** new shape. That is a classic **OCP violation** — polymorphism is the fix.

## Liskov Substitution Principle (LSP)

> [!quote] Definition
> Objects of a **superclass** should be **replaceable with objects of a subclass** without affecting the **correctness** of the program.

> [!example] The ostrich
> The `Ostrich` class **violates LSP** because it **throws an exception** when trying to `Fly()`. It is **not a proper substitution** for the `Bird` class.

```csharp
public abstract class Bird
{
    public abstract void Fly();          // ← the flawed design
}

public class Ostrich : Bird
{
    public override void Fly() => throw new NotSupportedException();   // LSP broken
}

// ✅ fix: split the hierarchy by capability
public abstract class Bird { }
public interface IFlyingBird { void Fly(); }
public class Ostrich : Bird { }
public class Sparrow : Bird, IFlyingBird { public void Fly() { /* ... */ } }
```

> [!danger] LSP is a contract, not a syntax rule
> The compiler happily accepts the override. Correctness is broken **at runtime** — which makes LSP violations among the most expensive design bugs.

## Interface Segregation Principle (ISP)

> [!quote] Definition
> Clients should **not be forced to depend on methods they do not use**. Split large interfaces into **smaller, more specific** ones.

> [!example] `IPrinter` and `IScanner`
> `IPrinter` and `IScanner` are **separate interfaces**. A simple printer does not need to implement scanning capabilities — adhering to ISP.

```csharp
// ❌ one fat interface
public interface IMultiFunction { void Print(); void Scan(); void Fax(); }

// ✅ small, focused contracts
public interface IPrinter { void Print(); }
public interface IScanner { void Scan(); }

public class SimplePrinter : IPrinter { public void Print() { /* ... */ } }
```

> [!tip] Fat interface = `NotSupportedException`
> Every time you write `throw new NotSupportedException()` in an interface implementation, ISP is telling you the interface is too big.

---

**Prev:** [[38 - Runtime vs Compile Time]] · **Next:** [[40 - Lock, Covariance and Contravariance]]

#csharp/solid
