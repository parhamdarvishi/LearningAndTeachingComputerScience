---
title: Collections Overview
chapter: 25
section: Collections
tags:
  - csharp
  - collections
  - generics
created: 2026-11-14
---

> [!abstract] Chapter 25 — Collections
> The full **collection zoo** of C#, and how to choose between them by **how you look items up**.

# 25 — Collections Overview

| # | Collection | Family |
| :-: | ---------- | ------ |
| 1 | **`Array`** | fixed-size, generic |
| 2 | **`ArrayList`** | non-generic |
| 3 | **`List<T>`** | generic |
| 4 | **`LinkedList<T>`** | generic |
| 5 | **`Queue<T>`** | generic |
| 6 | **`Stack<T>`** | generic |
| 7 | **`SortedSet<T>`** | generic |
| 8 | **`SortedDictionary<TKey,TValue>`** | generic |
| 9 | **`SortedList<TKey,TValue>`** | generic |
| 10 | **`Dictionary<TKey,TValue>`** | generic |
| 11 | **`NameValueCollection`** | non-generic, string keys |
| 12 | **`ConcurrentBag<T>`** | thread-safe |
| 13 | **`ConcurrentQueue<T>`** | thread-safe |
| 14 | **`ConcurrentStack<T>`** | thread-safe |
| 15 | **`ConcurrentDictionary<TKey,TValue>`** | thread-safe |

## Generic vs non-generic

> [!info] The two worlds
> **Generic:** `List<T>`, `Dictionary<TKey,TValue>`, `SortedList<,>`, `Stack<T>`, `Queue<T>`, `HashSet<T>`.
> **Non-generic:** `ArrayList`, `Hashtable`, `SortedList`, `Stack`, `Queue` — they store everything as `object`, so every read needs a cast and a boxed value type.

| | Generic | Non-generic |
| --- | ------- | ----------- |
| Type safety | ✅ compile-time | ❌ runtime cast |
| Boxing | no | yes (value types) |
| Performance | better | worse |
| Example | `List<int>` | `ArrayList` |

> [!danger] Do not use the non-generic collections in new code
> `ArrayList`, `Hashtable` and friends exist for .NET 1.x compatibility. Use the generic counterparts.

## Collection by action — how you find items

This is the most useful way to choose:

| You look items up by… | Use |
| --------------------- | --- |
| **index** — a position in a sequence | `List<T>`, `Array` |
| **key** — a unique identifier | `Dictionary<TKey,TValue>`, `SortedDictionary<,>` |
| **set membership** — "is it in the collection?" | `HashSet<T>`, `SortedSet<T>` |
| **queue order** — first in, first out | `Queue<T>`, `ConcurrentQueue<T>` |
| **stack order** — last in, first out | `Stack<T>`, `ConcurrentStack<T>` |

```csharp
var byIndex = new List<string> { "a", "b" };
string first = byIndex[0];                          // index

var byKey = new Dictionary<int, string> { [1] = "Frodo" };
string name = byKey[1];                             // key

var members = new HashSet<int> { 1, 2, 3 };
bool has2 = members.Contains(2);                    // membership

var fifo = new Queue<string>(); fifo.Enqueue("first");   // queue
var lifo = new Stack<string>(); lifo.Push("last");       // stack
```

## Complexity cheat-sheet

| Collection | Access by index | Access by key | Insert / remove | Search |
| ---------- | --------------- | ------------- | --------------- | ------ |
| `Array` | **O(1)** | — | ❌ fixed size | O(n) / O(log n) sorted |
| `List<T>` | **O(1)** | — | O(n) middle, amortised O(1) at the end | O(n) |
| `LinkedList<T>` | O(n) | — | **O(1)** at a known node | O(n) |
| `Dictionary<,>` | — | **O(1)** average | O(1) average | O(1) average |
| `SortedDictionary<,>` | — | O(log n) | O(log n) | O(log n) |
| `HashSet<T>` | — | O(1) average | O(1) average | **O(1)** average |
| `SortedSet<T>` | — | O(log n) | O(log n) | O(log n) |
| `Queue<T>` / `Stack<T>` | O(n) | — | **O(1)** at the ends | O(n) |

> [!tip] Default choice
> Start with **`List<T>`** for sequences, **`Dictionary<TKey,TValue>`** for lookups and **`HashSet<T>`** for uniqueness. Only move to a specialised structure when a profiler says so.

Detailed pages: [[26 - Generics and Array Collections]] · [[27 - Linked, Queue, Stack and Set Collections]].

---

**Prev:** [[24 - Extension Methods]] · **Next:** [[26 - Generics and Array Collections]]

#csharp/collections
