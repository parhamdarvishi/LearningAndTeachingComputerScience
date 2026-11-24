---
title: Properties, Indexers and Accessors
chapter: 19
section: Classes and Members
tags:
  - csharp
  - property
  - indexer
  - accessor
created: 2026-11-14
---

> [!abstract] Chapter 19 — Classes and Members
> The four kinds of property, the `get` / `set` accessors, and the **indexer** syntax.

# 19 — Properties, Indexers and Accessors

## The four kinds of property

| Kind | Declaration |
| ---- | ----------- |
| **Read-Write property** | `public string Name { get; set; }` |
| **Read-Only property** | `public int Id { get; }` or `=> expression;` |
| **Static property** | `public static int Count { get; private set; }` |
| **Indexer property** | `public T this[int index] { get { ... } set { ... } }` |

> [!info] Indexers need an array (or any collection)
> An indexer *must* have something to index into — the source note says **"you must need an array"** — the backing store is typically an array or a `List<T>`.

## Syntax — the accessors

```csharp
// Define the property accessors
public <Type> <PropertyName>
{
    get
    {
        return <variable>;
    }
    set
    {
        if (IsValid(value))
            <variable> = value;
    }
}
```

> [!example] A validated property
> ```csharp
> private int _age;
>
> public int Age
> {
>     get { return _age; }
>     set
>     {
>         if (value is >= 0 and <= 150)
>             _age = value;
>     }
> }
> ```
> `value` is the implicit parameter of `set` — the value the caller assigned.

## Shorthand forms

```csharp
public string Name { get; set; }                  // auto-property
public string Code { get; init; } = "";           // init-only
public int Id { get; private set; }               // public read, private write
public string FullName => $"{FirstName} {LastName}";   // expression-bodied, read-only
```

## Read-only property vs field

| | `public int Id { get; }` | `public readonly int Id;` |
| --- | ------------------------ | ------------------------- |
| Public contract | ✅ property (methods) | ❌ field |
| Assignable in constructor | ✅ | ✅ |
| Works with interfaces | ✅ | ❌ |
| Binary compatible if changed to a real property | ✅ | ❌ |

> [!tip] Always expose properties, not public fields
> A property keeps the *option* of adding validation, lazy loading or logging later **without breaking the callers**. See also the next section.

## Advantage of using getter and setter

> [!question] Why not just use a public field?
> - Getters and setters provide **encapsulation** of behaviour. *(see [[09 - Encapsulation]])*
> - Getters and setters provide a **debugging point** for when a property changes at runtime — you can put a breakpoint inside `set`.
> - Getters and setters permit **different access levels** — e.g. `public get` with `private set`.

```csharp
public int CustomerId { get; private set; }   // everyone reads, only the class writes
```

> [!info] Related
> - Class members overview: [[12 - Class Members and Properties]]
> - Expression-bodied members: [[20 - Expression-Bodied Members and const]]
> - `required` / `init` members: [[13 - Interfaces and Required Members]]

---

**Prev:** [[18 - Static Constructors]] · **Next:** [[20 - Expression-Bodied Members and const]]

#csharp/property
