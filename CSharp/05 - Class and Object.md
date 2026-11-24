---
title: Class and Object
chapter: 5
section: Object-Oriented Analysis
tags:
  - csharp
  - oop
  - class
  - object
created: 2026-11-14
---

> [!abstract] Chapter 05 — Object-Oriented Analysis
> The heart of OOP: a **class** is the template, an **object** is an instance — and objects are **reference types**.

# 05 — Class and Object

> [!quote] The one-sentence definition
> A **class** is a template for objects, and an **object** is an **instance** of a class.

An object is an **instance** of a class — in other words, an object is an **implementation** of a class.

> [!info] Vocabulary that means the same thing
> `Object` = `instance` = `sample` — three words that mean exactly the same thing. Do not let them confuse you: they name the same concept.

## The blueprint picture

```text
        Person  (class = template)
   ┌──────────────────────────────┐
   │ attributes:  Name, Age,      │
   │              Gender,         │
   │              Occupation      │
   │ functionality: Walk(), Eat(),│
   │              Sleep(), Work() │
   └──────────────────────────────┘
              ▲  ▲  ▲
     ┌────────┘  │  └────────┐
   Jack          Kate        Carl      (objects = instances)
```

| Concept | Meaning |
| ------- | ------- |
| **Class** | The definition: which **data** (attributes) and which **behaviour** (methods) exist. |
| **Object** | One concrete value created from that definition, living in memory. |
| **Instance** | The same as object — "an instance of `Person`". |

## From class to object in C#

```csharp
public class Customer
{
    public int CustomerId { get; set; }
    public string EmailAddress { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }

    public bool Validate()
    {
        return !string.IsNullOrWhiteSpace(FirstName)
            && !string.IsNullOrWhiteSpace(LastName);
    }
}

// object creation (instantiation)
var customer = new Customer();          // ← the "class" becomes an "object" here
customer.FirstName = "Frodo";

customer.Validate();
```

| Step | Code | Meaning |
| ---- | ---- | ------- |
| Declare the template | `public class Customer { ... }` | memory for the *type* |
| Instantiate | `new Customer()` | memory for the *object*, allocated on the **heap** |
| Keep a reference | `var customer = ...` | the variable holds an **address**, not the object |
| Use it | `customer.FirstName = "Frodo";` | you follow the reference to the object |

## Objects are reference types

> [!danger] The classic interview trap
> ```csharp
> int i1;
> var c1 = new Customer();
> c1.FirstName = "Bilbo";
>
> int i2 = i1;
> var c2 = c1;              // ← copies the REFERENCE, not the object
>
> i2 = 2;                   // value copy: i1 is untouched
> c2.FirstName = "Frodo";   // same object as c1!
>
> // What is i1?    → 0      (default int, unchanged)
> // What is c1.FirstName?  → "Frodo"  (both names point to one object)
> ```
> - **Value types** (`int`, `double`, `bool`, `struct`, `enum`) copy the **value**.
> - **Reference types** (`class`, `array`, `string`, `record class`) copy the **reference** — two variables, one object.

> [!tip] Mental model
> A value type is a **box with the value inside**. A reference type is a **note with an address written on it** — copy the note and both notes lead to the same house.

## Class vs object — quick comparison

| | Class | Object |
| --- | ----- | ------ |
| Nature | Definition / template | Concrete value |
| Exists when | Compile time (as a type) | Runtime (`new`) |
| Memory | Type metadata | Heap |
| Count | One | Many |
| Example | `Customer` | `customer` variable |

Next: how objects relate to each other → [[06 - Object Relationships]].

---

**Prev:** [[04 - How to Develop OOP Applications]] · **Next:** [[06 - Object Relationships]]

#csharp/oop/class
