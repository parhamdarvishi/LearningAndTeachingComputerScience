---
title: Linked, Queue, Stack and Set Collections
chapter: 27
section: Collections
tags:
  - csharp
  - collections
  - list
  - queue
  - stack
  - hashset
  - sortedset
created: 2026-11-14
---

> [!abstract] Chapter 27 — Collections
> The working collections: **`List<T>`**, **`LinkedList<T>`**, **`Queue<T>`**, **`Stack<T>`**, **`HashSet<T>`** and **`SortedSet<T>`** — with their main methods.

# 27 — Linked, Queue, Stack and Set Collections

## List&lt;T&gt;

> [!quote] Definition
> A **`List<T>`** is a **generic dynamically sized collection** of objects of a **specific type**. Useful when you need a collection that can **grow or shrink**.

```csharp
var names = new List<string> { "Frodo" };
names.Add("Sam");
```

### Main `List<T>` methods

| Method | Does |
| ------ | ---- |
| **`Add()`** | Adds an object to the **end** of the list. |
| **`Contains()`** | Determines whether an element is in the list. |
| **`Count`** | Gets the number of elements **actually** contained. |
| **`Insert()`** | Inserts an element at the **specified index**. |
| **`Remove()`** | Removes the **first occurrence** of a specific object. |
| **`ToArray()`** | Copies the elements to a **new array**. |

> [!tip] Capacity vs Count
> `Count` = how many items **exist**; `Capacity` = how many the internal array can hold before it must grow (doubling). Pre-size with `new List<T>(capacity)` when you know the size.

## LinkedList&lt;T&gt;

> [!quote] Definition
> A **`LinkedList<T>`** is a generic collection of objects of a specific type that can be **efficiently inserted or removed at any position** in the list.

### Main `LinkedList<T>` methods

| Method | Does |
| ------ | ---- |
| **`AddFirst(T value)`** | Adds the value to the **beginning**. |
| **`AddLast(T value)`** | Adds the value to the **end**. |
| **`AddBefore(LinkedListNode<T> node, T value)`** | Adds the value **before** the specified node. |
| **`AddAfter(LinkedListNode<T> node, T value)`** | Adds the value **after** the specified node. |
| **`GetEnumerator()`** | Returns an `IEnumerator<T>` for the list. |

> [!info] When to use it
> Only when you **already hold the node** you insert next to. If you look items up by index, `List<T>` is faster — the linked list loses cache locality and index access is `O(n)`.

## Queue&lt;T&gt;

> [!quote] Definition
> The **`Queue<T>`** class is a collection of objects arranged in a **first-in, first-out (FIFO)** order. Useful when you want to **process elements in a specific order**.

### Main `Queue<T>` methods

| Method | Does |
| ------ | ---- |
| **`Enqueue(T)`** | Adds an element to the **end** of the queue. |
| **`Dequeue()`** | **Removes and returns** the element at the **beginning**. |
| **`Peek()`** | **Returns** the element at the beginning **without removing** it. |
| **`TrimExcess()`** | Reduces the capacity to match the number of elements. |

```csharp
var queue = new Queue<string>();
queue.Enqueue("first");
queue.Enqueue("second");
string next = queue.Dequeue();     // "first"
```

## Stack&lt;T&gt;

> [!quote] Definition
> The **`Stack<T>`** class is a collection of objects arranged in a **last-in, first-out (LIFO)** order. Useful when you want to process elements in the **reverse of the order in which they were added**.

### Main `Stack<T>` methods

| Method | Does |
| ------ | ---- |
| **`Push`** | Adds an item to the **top** of the stack. |
| **`Pop`** | **Removes and returns** the item at the top. |
| **`Peek`** | **Returns** the item at the top **without removing** it. |
| **`CopyTo`** | Copies the stack elements to an array. |
| **`GetEnumerator`** | Returns an enumerator for iterating the stack. |

```csharp
var undo = new Stack<string>();
undo.Push("typed A");
undo.Push("typed B");
string last = undo.Pop();          // "typed B"
```

## HashSet&lt;T&gt;

> [!quote] Definition
> The **`HashSet<T>`** class is a collection of **unique objects** that **do not have a specific order**. Useful when you want to **ensure that the elements are unique**.

### Main `HashSet<T>` methods

| Method | Does |
| ------ | ---- |
| **`Add(T item)`** | Adds an item **if it does not already exist**. |
| **`UnionWith(IEnumerable<T> other)`** | Modifies the set to contain all elements present **in itself, in the other collection, or in both**. |
| **`IntersectWith(IEnumerable<T> other)`** | Modifies the set to contain only elements present **in both**. |
| **`ExceptWith(IEnumerable<T> other)`** | Modifies the set to contain only elements present **in itself and not in the other**. |

```csharp
var a = new HashSet<int> { 1, 2, 3 };
var b = new HashSet<int> { 3, 4 };

a.UnionWith(b);        // {1,2,3,4}
a.IntersectWith(b);    // {3}
a.ExceptWith(b);       // {1,2}
```

> [!tip] Cost of `Add`
> `HashSet<T>.Add` returns `bool` — `true` if the item was new. That makes "add only if unique" a **single `O(1)` call** instead of `Contains` + `Add`.

## SortedSet&lt;T&gt;

> [!quote] Definition
> A collection that stores **unique elements in sorted order**. Implemented as a **tree-based data structure**, which provides **fast search and retrieval**.

### Main `SortedSet<T>` methods

| Method | Does |
| ------ | ---- |
| **`Add(T item)`** | Adds the specified item. |
| **`Remove(T item)`** | Removes the specified item. |
| **`Max`** | Gets the **maximum** item. |
| **`Min`** | Gets the **minimum** item. |
| **`UnionWith(IEnumerable<T> other)`** | Modifies the set to contain all elements present in the set and the specified collection. |

> [!info] Choosing a set
> **`HashSet<T>`** — fastest membership, no order.
> **`SortedSet<T>`** — ordered iteration and `Min`/`Max`, at `O(log n)` per operation.

---

**Prev:** [[26 - Generics and Array Collections]] · **Next:** [[28 - LINQ]]

#csharp/collections
