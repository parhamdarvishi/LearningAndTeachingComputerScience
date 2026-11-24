---
title: Classes and Abstract Classes
chapter: 22
section: Class Types and Extensibility
tags:
  - csharp
  - class
  - abstract
created: 2026-11-14
---

> [!abstract] Chapter 22 — Class Types and Extensibility
> What a class **is** in C#, the key points you must know, and when to choose **`abstract`** over an interface.

# 22 — Classes and Abstract Classes

## Class

> [!quote] Definition
> Classes are **user-defined data types** that represent the **state** and **behaviour** of an object. The **state** is represented by the **properties**, and the **behaviour** is the **action** that objects can perform.

### Access modifiers

`public` · `private` · `protected` · `internal` · `protected internal` — see [[14 - Access Modifiers]].

### Key points about classes

- Classes are **reference types** that hold the object created **dynamically in the heap**.
- All classes have a base type of **`System.Object`**.
- The default access modifier of a **class** is **`internal`**.
- The default access modifier of **methods and variables** is **`private`**.
- Directly inside namespaces, declarations of **private classes are not allowed**.

## Types of class

| Type | Key characteristic |
| ---- | ----------------- |
| **Concrete class** | can be instantiated |
| **Abstract class** | cannot be instantiated; a blueprint |
| **Partial class** | split across files → [[23 - Partial, Sealed and Static Classes]] |
| **Sealed class** | cannot be inherited → [[23 - Partial, Sealed and Static Classes]] |
| **Static class** | cannot be instantiated or inherited → [[23 - Partial, Sealed and Static Classes]] |

## Abstract class

> [!quote] Definition
> An **abstract class** is a special type of class that **cannot be instantiated** and acts as a **base class** for other classes. It provides a **common definition** to the subclasses; its object is never created — we use it as a **blueprint** for other classes.

### Some key points of abstract classes

- Abstract classes are declared with the **`abstract`** keyword.
- We **cannot create an object** of an abstract class.
- It **must be inherited** in a subclass if you want to use it.
- An abstract class contains **both abstract and non-abstract** methods.
- Methods inside an abstract class can either have or **not** have an implementation.
- **Two abstract classes can be inherited** in a chain; the implementation of the base method is then optional for the intermediate class.
- *(The source note says "an abstract class has only one subclass" — that is wrong in C#: **many** classes can derive from the same abstract class, but a class can have **only one** base class.)*
- Methods inside an abstract class **cannot be `private`** if they are abstract — they must be reachable by derived types.
- If there is **at least one abstract method**, the class **must be abstract**.

```csharp
public abstract class Discount
{
    public abstract decimal Apply(decimal price);      // must be overridden

    public string Describe() => $"Discount: {GetType().Name}";   // shared
}

public class PercentageDiscount : Discount
{
    public decimal Percent { get; init; }
    public override decimal Apply(decimal price) => price * (1 - Percent / 100);
}
```

## Abstract class vs interface

> [!question] What is the difference between `abstract` classes and `interfaces` in C#, and when would you use each?
> An **`abstract`** class can provide **both implementation and abstract members** (methods or properties without implementation), while an **`interface`** can only **define method signatures** (starting with C# 8.0, interfaces can also have **default implementations**).
> **Use an abstract class** when classes **share common behaviour** but you want to **force them** to implement certain methods.
> **Use an interface** when you want to define a **contract for behaviour** without prescribing any specific implementation.

| | Abstract class | Interface |
| --- | -------------- | --------- |
| Instantiable | ❌ | ❌ |
| State (fields) | ✅ | ❌ (up to C# 11) |
| Constructors | ✅ | ❌ |
| Common implementation | ✅ | ✅ (default members, C# 8+) |
| How many | **1** base class | **many** interfaces |
| Access modifiers on members | ✅ | mostly `public` |
| When | shared behaviour **+ is-a** | pure contract **+ can-do** |

> [!tip] Rule of thumb
> **"is a" + reuse of code → abstract class.** **"can do" / capability → interface.** When in doubt, start with an interface — you can always add an abstract base later.

> [!info] Related
> [[08 - Abstraction]] · [[13 - Interfaces and Required Members]]

---

**Prev:** [[21 - The this Keyword and JSON]] · **Next:** [[23 - Partial, Sealed and Static Classes]]

#csharp/class
