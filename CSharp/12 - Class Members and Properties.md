---
title: Class Members and Properties
chapter: 12
section: Classes and Members
tags:
  - csharp
  - class-members
  - property
created: 2026-11-14
---

> [!abstract] Chapter 12 — Classes and Members
> The complete inventory of what a class can contain: **fields**, **methods** — and the members that make C# expressive.

# 12 — Class Members and Properties

## Fields — store data

Fields hold the **state** of an object.

| Field kind | Behaviour |
| ---------- | --------- |
| **Constant** | The data **never changes**. |
| **Read-only** | The data **cannot change after the class is instantiated**. |
| **Event** | The field references one or more methods you want to execute when *something happens* — clicking a button, or a request from other code. |

## Methods — execute statements

| Method kind | Behaviour |
| ----------- | --------- |
| **Constructor** | Runs when the object is created; initialises the object. |
| **Property** | The `get` / `set` statements execute when you **get or set data**. The data is commonly stored in a field but may be stored externally or **calculated at runtime**. Properties are the **preferred way to encapsulate fields** — unless the memory address of the field needs to be exposed. |
| **Indexer** | The statements execute when you get or set data using **array-like syntax `[]`**. |
| **Operator** | The statements execute when you use an operator such as `+` or `/` on operands of your type. |

```csharp
public class Basket
{
    private readonly List<string> _items = new();     // field

    public const int MaxItems = 50;                   // constant field
    public int Count => _items.Count;                 // property (calculated)

    public string this[int index] => _items[index];   // indexer

    public static Basket operator +(Basket a, Basket b) // operator
        => new Basket().AddRange(a._items).AddRange(b._items);
}
```

> [!warning] Constructor in the source table
> The source row for *Constructor* accidentally repeats the description of an *Event*. The correct meaning: **the constructor executes when an instance is created** (see [[17 - Constructors]]).

## Property

> [!quote] Definition
> A property is simply **a method (or a pair of methods)** that **acts and looks like a field** when you want to get or set a value — thereby **simplifying the syntax**.

```csharp
// look and feel of a field...
customer.FirstName = "Frodo";

// ...but really a pair of methods
private string _firstName;
public string FirstName
{
    get { return _firstName; }
    set { _firstName = value?.Trim(); }
}
```

> [!tip] Auto-properties
> When there is no extra logic, the compiler writes the private field for you:
> ```csharp
> public string FirstName { get; set; }
> public int CustomerId { get; init; }        // set only in the initializer
> public string Code { get; private set; }    // read from outside, write inside
> ```

Full detail on accessors, static properties and indexers is in [[19 - Properties, Indexers and Accessors]].

---

**Prev:** [[11 - Inheritance and Polymorphism]] · **Next:** [[13 - Interfaces and Required Members]]

#csharp/members
