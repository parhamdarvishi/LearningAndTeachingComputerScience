---
title: Constructors
chapter: 17
section: Classes and Members
tags:
  - csharp
  - constructor
  - dispose
created: 2026-11-14
---

> [!abstract] Chapter 17 — Classes and Members
> The method that builds an object: its rules, its four flavours, and `Dispose` vs `Finalize`.

# 17 — Constructors

## What a constructor is

Translated from the Persian source:

- It is a **method with the same name as the class**.
- It has **no return type** (not even `void`).
- Its job is to **initialise the properties of the class**.
- It is called **automatically** when an object of the class is created.
- You can have **several** constructors with **different signatures** (overloading, see [[15 - Method Overloading]]).
- A constructor can **call another constructor** (constructor chaining).

```csharp
public class Customer
{
    public Customer() : this("", "") { }          // chaining

    public Customer(string firstName, string lastName)
    {
        FirstName = firstName;
        LastName  = lastName;
    }

    public string FirstName { get; }
    public string LastName  { get; }
}
```

## The four types of constructor

| # | Type | Description |
| :-: | ---- | ----------- |
| 1 | **Default constructor** | A **parameterless** constructor provided **automatically** by the compiler **if no other constructor is defined**. It initialises all fields to their default values (`0`, `null`, `false`). |
| 2 | **Parameterized constructor** | Takes **one or more parameters**; used to initialise the object with values provided by the caller. |
| 3 | **Copy constructor** | Creates a **new object by copying the values from an existing object** — a new object identical to the existing one. |
| 4 | **Static constructor** | A special constructor called **only once**, when the class is loaded into memory; used to initialise **static** fields. See [[18 - Static Constructors]]. |

```csharp
public class Customer
{
    public Customer() { }                              // 1. default (explicit)
    public Customer(string name) => Name = name;       // 2. parameterized
    public Customer(Customer other)                    // 3. copy
        => Name = other.Name;
    static Customer() { }                              // 4. static
}
```

> [!warning] The default constructor disappears
> As soon as you write **any** constructor yourself, the compiler **stops** generating the parameterless one. If you still need it, write it explicitly.

## `Dispose` vs `Finalize`

> [!question] What is the difference between `Finalize` and `Dispose` in C#?
> **`Dispose`** is a method from the **`IDisposable`** interface used to release unmanaged resources **manually and deterministically**. **`Finalize`** (a destructor) is used by the **garbage collector** to release unmanaged resources when the object is being collected. `Dispose` should be used for **explicit** resource management, while `Finalize` is a **safety net**.

| | `Dispose()` | `Finalize()` (destructor `~Type()`) |
| --- | ----------- | ----------------------------------- |
| Called by | **you** (or `using`) | the **GC** |
| When | deterministic, immediately | non-deterministic |
| Interface | `IDisposable` | — |
| Typical use | files, connections, handles | last-chance cleanup |
| Cost | cheap | expensive, delays collection |

```csharp
public sealed class FileWriter : IDisposable
{
    private readonly FileStream _stream = File.Create("log.txt");

    public void Dispose() => _stream.Dispose();     // explicit, deterministic
}

using (var writer = new FileWriter())     // Dispose() at the end of the block
{
    // work with writer
}
```

> [!tip] Best practice
> Implement **`IDisposable`** (and use `using`) as the primary mechanism. Only add a finalizer when you directly own an **unmanaged** handle — and then implement the **full dispose pattern** (see [[41 - Disposable, Volatile and Async Streams]]).

---

**Prev:** [[16 - Static]] · **Next:** [[18 - Static Constructors]]

#csharp/constructor
