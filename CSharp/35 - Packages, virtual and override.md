---
title: Packages, virtual and override
chapter: 35
section: Data Types and Parameters
tags:
  - csharp
  - packages
  - virtual
  - override
created: 2026-11-14
---

> [!abstract] Chapter 35 — Data Types and Parameters
> Adding a NuGet package from the terminal, then the five keywords that control **method replacement**.

# 35 — Packages, virtual and override

## Adding a package with a command

| Step | Action |
| ---- | ------ |
| 1 | **Navigate to Terminal** in the project folder |
| 2 | Run the command |

```bash
dotnet add package xxxxxx

dotnet add package Newtonsoft.Json            /* sample: JSON library */
dotnet add package Dapper --version 2.1.35    /* sample: micro-ORM */
dotnet list package                           /* see what is installed */
```

> [!tip] `dotnet add package` does three things
> It **downloads** the package, adds it to the `.csproj` as a `PackageReference`, and **restores** it. In Visual Studio you can also use *Manage NuGet Packages*.

## Virtual in C#

> [!quote] Definition
> The **`virtual`** keyword is used to modify a **method, property, indexer or event** declaration and **allow it to be overridden in a derived class**. For example, this method can be overridden by any class that inherits it.

> [!info] How overriding is resolved
> When a virtual method is invoked, the **run-time type** of the object is checked for an **overriding member**. The overriding member in the **most derived** class is called — which **might be the original member**, if no derived class has overridden it.

By default, methods are **non-virtual**. **You cannot override a non-virtual method.**

```csharp
public class Animal
{
    public virtual string Speak() => "...";          // can be overridden
    public string Name() => "animal";                // CANNOT be overridden
}

public class Dog : Animal
{
    public override string Speak() => "Woof";
}
```

## Types of usage — `virtual` in C#

| Keyword | Meaning |
| ------- | ------- |
| **`virtual`** | Base method **can be overridden**. |
| **`override`** | Derived method **replaces** the base method. |
| **`new`** | **Hides** the base method *(not recommended unless necessary)*. |
| **`abstract`** | **Must** be overridden (no body). |
| **`sealed override`** | **Prevents further overriding**. |

```csharp
public class Base
{
    public virtual void A() => Console.WriteLine("Base.A");
    public virtual void B() => Console.WriteLine("Base.B");
}

public class Derived : Base
{
    public override void A() => Console.WriteLine("Derived.A");   // replaces
    public new      void B() => Console.WriteLine("Derived.B");   // hides
}

Base d = new Derived();
d.A();   // Derived.A — virtual dispatch
d.B();   // Base.B    — hidden, NOT overridden (static binding)
```

> [!danger] `new` is a trap
> Hiding a member means the behaviour depends on the **declared type** of the variable, not the object. Two call sites on the same object can run different code. Use `new` only when you truly must keep an incompatible signature.

> [!info] Related
> Static vs dynamic polymorphism: [[11 - Inheritance and Polymorphism]] · sealed classes: [[23 - Partial, Sealed and Static Classes]] · abstract members: [[22 - Classes and Abstract Classes]]

---

**Prev:** [[34 - Parameter Passing]] · **Next:** [[36 - Types of Testing]]

#csharp/oop/inheritance
