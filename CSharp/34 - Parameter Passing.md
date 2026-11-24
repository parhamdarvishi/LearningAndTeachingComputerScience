---
title: Parameter Passing
chapter: 34
section: Data Types and Parameters
tags:
  - csharp
  - parameters
  - ref
  - out
  - in
created: 2026-11-14
---

> [!abstract] Chapter 34 — Data Types and Parameters
> **By value**, **`out`**, **`ref`** and **`in`** — how arguments travel into (and back out of) a method.

# 34 — Parameter Passing

## Controlling how parameters are passed into a method

| Mode | Direction | Think of it as | Default value allowed? | Must be initialised by the caller? | Must be set inside the method? |
| ---- | --------- | -------------- | :--------------------: | :--------------------------------: | :----------------------------: |
| **by value** *(default)* | in | **in-only** | ✅ | ✅ | — |
| **`out`** | out | **out-only** | ❌ | ❌ | ✅ |
| **`ref`** | in & out | **in-and-out** | ❌ | ✅ | ❌ |
| **`in`** *(C# 7.2)* | in, by reference | read-only in | ✅ | ✅ | ❌ (cannot assign) |

> [!quote] By value (the default)
> Think of these as being **in-only**: the method receives a copy.

> [!quote] As an `out` parameter
> Think of these as being **out-only**. `out` parameters **cannot have a default value** in the declaration and they **cannot be left uninitialized** — they **must be set inside the method**, or the compiler gives an error.

> [!quote] By reference as a `ref` parameter
> Think of these as being **in-and-out**. Like `out` parameters, `ref` parameters **cannot have default values**, but since they **can already be set outside** the method, they **do not need to be set inside** it.

```csharp
static void ByValue(int x)            => x = 99;          // caller unaffected
static void ByOut(out int x)          => x = 99;          // must assign — caller sees 99
static void ByRef(ref int x)          => x++;             // read and write
static void ByIn(in LargeStruct s)    { /* read only */ }

int a = 1, b, c = 1;
ByValue(a);   // a == 1
ByOut(out b); // b == 99
ByRef(ref c); // c == 2
```

## `ref` vs `out`

| | `ref` | `out` |
| --- | ----- | ----- |
| Purpose | update **multiple** values — the parameter has to be **updated** | get data **out** of the call |
| Direction | **bi-directional** — data in and out | **uni-directional** — data out only |
| Initialisation before the call | **required** | **not required** |
| Initialisation in the called method | **not required** | **required** |

> [!tip] `in` for large structs
> `in` passes a **value type by reference but prevents modification** — ideal for **large structs**, where copying is expensive but the callee must not change anything. See [[42 - params, in and Copy Semantics]].

> [!warning] Strings and immutable types
> Passing a `string` by value copies the **reference**; the method cannot change the caller's string (strings are immutable), but it *can* change the object a class reference points to.

---

**Prev:** [[33 - Immutable Types]] · **Next:** [[35 - Packages, virtual and override]]

#csharp/parameters
