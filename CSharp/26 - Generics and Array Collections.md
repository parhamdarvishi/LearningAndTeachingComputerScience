---
title: Generics and Array Collections
chapter: 26
section: Collections
tags:
  - csharp
  - generics
  - array
  - arraylist
created: 2026-11-14
---

> [!abstract] Chapter 26 — Collections
> What **generics** are, plus the first collections: **`Array`** and **`ArrayList`**.

# 26 — Generics and Array Collections

## Generic

> [!quote] Definition
> **_Generic_** means **not specific to a particular data type**. It is a class that allows the user to **define classes and methods with a placeholder**. Generics were added to **version 2.0** of the C# language. The basic idea is to allow a **type** (`int`, `string`, …) to be a **parameter** to methods, classes and interfaces.

```csharp
public class Box<T>                       // T is the placeholder
{
    public T? Value { get; set; }
}

var numbers = new Box<int> { Value = 5 };
var names   = new Box<string> { Value = "Frodo" };
```

| Benefit | Why |
| ------- | --- |
| **Type safety** | errors at compile time, not at runtime casts |
| **No boxing** | value types stay value types |
| **Reusability** | one definition, many closed types |
| **Performance** | no casts, no allocations per element |

## Array

> [!quote] Definition
> An array is a **fixed-size collection** of elements of the **same type**. Arrays are useful when you need a **fixed-size collection** and you **know the size in advance**.

```csharp
int[]  numbers = { 3, 1, 2 };
string[] names = new string[5];
```

### Methods of `Array`

| Method | Description |
| ------ | ----------- |
| **`CopyTo()`** | Copies the elements of the array to another array, starting at the specified index. |
| **`IndexOf()`** | Returns the index of the **first occurrence** of the specified value. |
| **`Reverse()`** | Reverses the order of the elements. |
| **`Sort()`** | Sorts the elements. |
| **`Clone()`** | Creates a **new array** with the same elements as the original (a **shallow** copy). |
| **`BinarySearch()`** | Searches for a specified value using the **binary search** algorithm (the array must be sorted). |

> [!tip] Good point
> A **fixed-size, continuous block of memory** → **very fast element access** (`O(1)` by index) and excellent cache locality.

> [!warning] The cost
> The size is fixed at creation; growing it means allocating a **new** array and copying. That is exactly why `List<T>` exists.

## ArrayList

> [!quote] Definition
> An **`ArrayList`** is a **dynamically sized** collection of objects of **any type**. Useful when you need a collection that can **grow or shrink**.

> [!tip] Good point
> Resizable array that stores elements of **any type**.

```csharp
var list = new ArrayList();
list.Add(1);              // boxing
list.Add("text");         // mixed types — no type safety
int n = (int)list[0];     // cast required
```

| | `Array` | `ArrayList` | `List<T>` |
| --- | ------- | ----------- | --------- |
| Size | fixed | **dynamic** | **dynamic** |
| Type safety | ✅ same type | ❌ `object` | ✅ `T` |
| Boxing | ❌ | ✅ (value types) | ❌ |
| Speed | fastest | slow | fast |
| Modern choice | for fixed data | ❌ legacy | ✅ **preferred** |

> [!danger] Prefer `List<T>` over `ArrayList`
> `ArrayList` is a .NET 1.x relic. Every write boxes, every read casts, and nothing is type-checked. See [[27 - Linked, Queue, Stack and Set Collections#List&lt;T&gt;]].

---

**Prev:** [[25 - Collections Overview]] · **Next:** [[27 - Linked, Queue, Stack and Set Collections]]

#csharp/collections
