---
title: params, in and Copy Semantics
chapter: 42
section: Runtime, Memory and Interviews
tags:
  - csharp
  - params
  - in
  - copy
created: 2026-11-14
---

> [!abstract] Chapter 42 — Runtime, Memory and Interviews
> The **`params`** keyword, the **`in`** modifier, and the difference between a **shallow** and a **deep** copy.

# 42 — params, in and Copy Semantics

## params

> [!quote] Definition
> The **`params`** keyword allows you to pass a **variable number of arguments** to a method. The method treats the **`params` parameter as an array**, but you can pass **individual arguments without explicitly creating an array**.

```csharp
public static int Sum(params int[] numbers)
{
    int total = 0;
    foreach (var n in numbers) total += n;
    return total;
}

Sum();                    // 0
Sum(1, 2, 3);             // 6      — no array created by the caller
Sum(new[] { 4, 5, 6 });   // 15     — an array is fine too
```

| Rule | Detail |
| ---- | ------ |
| Position | must be the **last** parameter |
| Type | must be a **single-dimension array** (or `ReadOnlySpan<T>` / `IEnumerable<T>` in newer versions) |
| Count | only **one** `params` per method |
| Overloads | a normal overload without `params` is **preferred** when it matches |

> [!tip] When *not* to use it
> `params` allocates an array when the caller passes values. On hot paths prefer an explicit `ReadOnlySpan<T>` overload or a fixed family of overloads.

## in parameter modifier

> [!question] How does the `in` parameter modifier affect value types in C#?
> The **`in`** keyword is used to pass **value types by reference but prevents modification**. It is especially useful for passing **large structs without copying them** while ensuring the **callee cannot modify the value**.

```csharp
public readonly struct Matrix4x4 { /* 16 doubles = 128 bytes */ }

public static double Trace(in Matrix4x4 m)     // no 128-byte copy, read-only
{
    // m[0,0] = 0;  ❌ compile error — in-parameters are read-only
    return m[0, 0] + m[1, 1] + m[2, 2] + m[3, 3];
}
```

| Modifier | Copies the value? | Callee can modify? |
| -------- | ----------------- | ------------------ |
| *(none)* | ✅ yes | on its own copy |
| `ref` | ❌ no | ✅ yes |
| `out` | ❌ no | ✅ yes (must assign) |
| **`in`** | ❌ no | ❌ no |

## Shallow copy vs deep copy

> [!question] What are the key differences between shallow copy and deep copy in C#?
> A **shallow copy** duplicates the **top-level object**, but any **references within that object still point to the original objects**. A **deep copy** duplicates the object **and all the objects it references**, creating an **entirely independent copy**.

```csharp
public class Order
{
    public string Number { get; set; } = "";
    public List<string> Items { get; set; } = new();
    public Address ShipTo { get; set; } = new();

    // SHALLOW — Items and ShipTo are shared with the original!
    public Order ShallowCopy() => (Order)MemberwiseClone();

    // DEEP — new nested objects
    public Order DeepCopy() => new()
    {
        Number = Number,
        Items = new List<string>(Items),
        ShipTo = new Address { City = ShipTo.City, Street = ShipTo.Street }
    };
}
```

```text
original ──► Order{ Items ──► [list] , ShipTo ──► Address }
shallow  ──► Order{ Items ──┘ , ShipTo ──┘ }          ← shared references ⚠️
deep     ──► Order{ Items ──► [copy] , ShipTo ──► Address(copy) }   ← independent ✅
```

| | **Shallow** | **Deep** |
| --- | ----------- | -------- |
| Copies | top-level only | the full object graph |
| Nested references | **shared** | duplicated |
| Cost | fast | slow, memory heavy |
| Risk | changes leak between copies | cycles need care (`ReferenceEqualityComparer`) |
| In C# | `MemberwiseClone()`, `with` on a record *(shallow)* | manual copy, serialise/deserialise, deep-clone library |

> [!danger] `with` on a record is a **shallow** copy
> ```csharp
> var a = new Order { Items = new List<string> { "x" } };
> var b = a with { };          // b.Items IS a.Items — same list!
> b.Items.Add("y");            // a.Items now has "y" too
> ```

> [!info] Related
> Parameter semantics: [[34 - Parameter Passing]] · Immutable nested data: [[33 - Immutable Types]]

---

**Prev:** [[41 - Disposable, Volatile and Async Streams]] · **Next:** [[43 - Garbage Collector and Performance]]

#csharp/parameters
