---
title: Interfaces and Required Members
chapter: 13
section: Classes and Members
tags:
  - csharp
  - interfaces
  - required
  - init
created: 2026-11-14
---

> [!abstract] Chapter 13 — Classes and Members
> **Interfaces** as a contract, the C# 11 **`required`** modifier, and the **`init`** accessor.

# 13 — Interfaces and Required Members

## Interface

> [!quote] Definition
> **Interfaces are more like a guideline for classes that implement the interface.**

### The main features of interfaces in C#

- **Interfaces can't have a method body; they can only have the method signature.**
- **Interfaces can have methods, properties, events and indexers.**
- **An interface can't be instantiated** — no object of an interface can be created.
- **One class can extend multiple interfaces.**

```csharp
public interface IRepository<T>
{
    T GetById(int id);
    void Add(T entity);
    void Remove(int id);
}

public class CustomerRepository : IRepository<Customer>   // can also add ; ISearchable, ...
{
    public Customer GetById(int id) => /* ... */;
    public void Add(Customer entity) => /* ... */;
    public void Remove(int id) => /* ... */;
}
```

> [!info] From C# 8 onwards
> Interfaces may also declare **default implementations** of members, and (C# 11) **static abstract** members — but the signature-only form above remains the everyday usage.

## Required members (C# 11)

> [!info] What `required` does
> C# 11 introduces the **`required`** modifier. If you use it on a property or field, the **compiler will ensure** that you set the property or field to a value when you instantiate the object. It requires targeting **.NET 7 or later**.

```csharp
public class Customer
{
    public required string FirstName { get; set; }
    public required string LastName  { get; set; }
    public required string Email     { get; set; }
}

// compiles
var c = new Customer { FirstName = "Frodo", LastName = "Baggins", Email = "f@shire.me" };

// error CS9035: required member 'Customer.Email' must be set
var bad = new Customer { FirstName = "Frodo", LastName = "Baggins" };
```

> [!warning] `required` is not `non-null`
> Note that all three string properties are **nullable**. Setting a property or field to be **required does not mean it cannot be `null`** — it only means it must be **explicitly set** (even if the explicit value is `null`).

## The `init` accessor (C# 9)

> [!quote] Definition
> The **`init`** accessor in C# 9.0 allows properties to be **set only during object initialisation**, enhancing immutability by preventing changes after the object is constructed. It provides a more concise way to create **immutable objects**.

```csharp
public class Customer
{
    public string FirstName { get; init; } = "";
    public string LastName  { get; init; } = "";
}

var c = new Customer { FirstName = "Frodo", LastName = "Baggins" };

c.FirstName = "Sam";   // ❌ compile error — init-only
```

| Modifier | When it can be set |
| -------- | ------------------ |
| `set` | any time (if visible) |
| `private set` | only inside the class |
| `init` | only during object initialisation / constructor |
| `required init` | must be set during initialisation, then frozen |

> [!tip] `required` + `init`
> The most common modern pattern is `required init` — the caller **must** provide the value, and then it becomes **immutable**. See also [[33 - Immutable Types]] and [[32 - Tuples and Records]].

---

**Prev:** [[12 - Class Members and Properties]] · **Next:** [[14 - Access Modifiers]]

#csharp/interfaces
