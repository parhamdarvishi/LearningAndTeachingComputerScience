---
title: Access Modifiers
chapter: 14
section: Classes and Members
tags:
  - csharp
  - access-modifiers
  - encapsulation
created: 2026-11-14
---

> [!abstract] Chapter 14 — Classes and Members
> The five **access modifiers**, what each one opens, and the **defaults** you must memorise.

# 14 — Access Modifiers

> [!quote] Definition
> **Access modifiers** are keywords in C# used to **restrict the availability** of an object, method, class and its members inside the program or application. They control the **scope** of a class member and provide **security** for the application.

## The five access modifiers

| # | Modifier | Visible to |
| :-: | -------- | ---------- |
| 1 | **`public`** | everything, in every assembly |
| 2 | **`private`** | only the containing class / struct |
| 3 | **`protected`** | the containing class **and** derived classes |
| 4 | **`internal`** | everything in the **same assembly** |
| 5 | **`protected internal`** | derived classes **or** the same assembly |

> [!warning] Namespace level
> **Private and protected** mean "accessible to this class or to derived classes". At the **namespace level there is no class to derive from**, so those modifiers are useless there. You can use **only `public` or `internal`** at namespace level.

## The visibility matrix

| Where the code lives | `public` | `protected internal` | `internal` | `protected` | `private` |
| -------------------- | :------: | :------------------: | :--------: | :---------: | :-------: |
| Same class | ✅ | ✅ | ✅ | ✅ | ✅ |
| Derived class, same assembly | ✅ | ✅ | ✅ | ✅ | ❌ |
| Outside the class, same assembly | ✅ | ✅ | ✅ | ❌ | ❌ |
| Derived class, other assembly | ✅ | ✅* | ❌ | ✅ | ❌ |
| Outside the class, other assembly | ✅ | ❌ | ❌ | ❌ | ❌ |

\* only through the derived type / when the access is `protected`-like.

## `public`

> [!info] The most commonly used specifier
> `public` can be accessed from anywhere — there is no restriction on accessibility. The scope is **inside the class as well as outside**. The type or member can be accessed by any other code in the **same assembly** or **another assembly that references it**.

Key points — `public` members are reachable:

- within the class in which they are declared;
- within the derived classes, in the same assembly;
- outside the class, within the same assembly;
- within the derived classes, outside the assembly;
- outside the class, outside the assembly.

## `private`

> [!info] The least permissive level
> The scope of accessibility is limited **only to the class or struct in which the member is declared**. Private members cannot be accessed outside the class — it is the **least permissive** access level.

Key points:

- **Only within the class in which they are declared.**

## `protected`

> [!info] For derived classes
> The scope is limited to the class (or struct) **and the classes derived from it**.

Key points:

1. within the class in which they are declared;
2. within the derived classes available **within the same assembly**;
3. within the derived classes available **outside the assembly**.

## `protected internal`

> [!info] Both at once
> `protected internal` has the access levels of **both `protected` and `internal`**. It can be accessed anywhere in the same assembly, and in the same class, **and** by classes inherited from the same class.

Key points:

1. within the class in which they are declared;
2. within the derived classes available within the same assembly;
3. outside the class within the same assembly;
4. within the derived classes available outside the assembly.

## Note — the defaults ⚠️

> [!danger] Memorise these five rules
> - **Namespace** will not have an access modifier.
> - The default access modifier for **class, struct, interface, enum and delegate** is **`internal`**.
> - The default access modifier for **class and struct members** is **`private`**.
> - **No** access modifier can be applied to interface members — interface members are **always `public`**.
> - **Enum** members are **always `public`** and no access modifier can be applied.

```csharp
namespace Shop            // namespace: no modifier
{
    class Order           // implicit internal
    {
        int _count;                 // implicit private
        public int Count { get; }   // explicit public
        protected void Validate() { }          // visible to derived classes
        internal void Archive() { }            // visible inside Shop assembly
        protected internal void Log() { }      // union of the two above
    }
}
```

> [!tip] Design advice
> Write the **most restrictive** modifier first and relax it only when the compiler proves you need to. `private` is the default for a reason — see [[09 - Encapsulation]].

---

**Prev:** [[13 - Interfaces and Required Members]] · **Next:** [[15 - Method Overloading]]

#csharp/access-modifiers
