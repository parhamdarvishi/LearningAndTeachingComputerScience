---
title: Tuples and Records
chapter: 32
section: Data Types and Parameters
tags:
  - csharp
  - tuple
  - record
created: 2026-11-14
---

> [!abstract] Chapter 32 — Data Types and Parameters
> Returning more than one value — and the **`record`** type for data models, with the `with` expression.

# 32 — Tuples and Records

## Tuple in C#

> [!quote] Definition
> A **tuple** in C# is a data structure that provides an **easy way to represent a single set of data**. The `System.Tuple` class provides static methods to create tuple objects.

> [!info] Why tuples exist
> If you need to **return multiple values from a method** in C#, there are **three ways** to do so **without tuples**:
> 1. Using **`out` parameters**.
> 2. Using a **class, struct or record type**.
> 3. **Anonymous types** returned through a **`dynamic`** return type.

> [!quote] Value tuples (C# 7)
> Tuples in C# are a **lightweight data structure** used to **group multiple values**. **C# 7.0** introduced **value tuples**, which are **mutable** and allow **naming of fields**.

```csharp
public (int, string) GetPerson()
{
    return (1, "John Doe");
}

var person = GetPerson();
Console.WriteLine($"ID: {person.Item1}, Name: {person.Item2}");
```

Named version — far more readable at the call site:

```csharp
public (int Id, string Name) GetPerson() => (1, "John Doe");

var person = GetPerson();
Console.WriteLine($"ID: {person.Id}, Name: {person.Name}");
```

## What tuples allow us to do

- **Create, access and manipulate a data set.**
- **Return a data set from a method without using the `out` parameter.**
- **Pass multiple values to a method through a single parameter.**

| | Without tuple | With tuple |
| --- | ------------- | ---------- |
| Return two values | `out` params or a new class | `(int Id, string Name)` |
| Parameter list | `void F(int id, string name)` | `void F((int Id, string Name) p)` |
| Type | must be declared | built in, `ValueTuple` |

> [!warning] Tuples are values, not models
> A tuple has **no name, no documentation and no behaviour**. Use it for **private, local, short-lived** combinations. For anything that crosses an API boundary, define a **`record`**.

## Record

> [!quote] Definition
> In C#, the **`record`** type is used when you want to **create immutable reference types** that are especially well suited for:
> - **Data models**
> - **Value-based equality**
> - **Pattern matching**
> - **Concise syntax**

```csharp
public record Customer(int Id, string FirstName, string LastName);
// compiler generates: constructor, init-only properties, Equals, GetHashCode, ToString, Deconstruct

var a = new Customer(1, "Frodo", "Baggins");
var b = new Customer(1, "Frodo", "Baggins");

Console.WriteLine(a == b);   // True — VALUE-based equality, not reference
```

## The `with` expression

> [!quote] Definition
> The **`with`** expression in **C# 9.0** allows you to **create a new instance of a record** while **copying values from an existing record** and **modifying only specific properties**. This is useful for **maintaining immutability** while **changing selected values**.

```csharp
var frodo = new Customer(1, "Frodo", "Baggins");
var sam   = frodo with { FirstName = "Sam" };    // new object, Id & LastName copied
```

## When to use a record instead of a class or struct

> [!question] From the source
> Consider using a **record** in place of a **class** or **struct** in the following scenarios:
> - You want to define a **data model that depends on value equality**.
> - You want to define a type for which **objects are immutable**.

| | `class` | `struct` | `record` |
| --- | ------- | -------- | -------- |
| Kind | reference type | value type | reference type (or `record struct`) |
| Equality | reference | value (if overridden) | **value** |
| `ToString()` | type name | type name | **prints the members** |
| `with` expression | ❌ | ❌ | ✅ |
| Mutability | by default mutable | by default mutable | **init-only by default** |
| Typical use | behaviour | small value | **data / DTO / message** |

> [!tip] The `record` rule of thumb
> **"Is this a value described by its data?"** → record. **"Is this an object with identity and behaviour?"** → class. See [[33 - Immutable Types]] for value-based immutability.

---

**Prev:** [[31 - async await and foreach Internals]] · **Next:** [[33 - Immutable Types]]

#csharp/records
