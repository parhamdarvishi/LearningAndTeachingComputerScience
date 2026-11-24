---
title: Data Types
chapter: 6
section: Data Types
tags:
  - graphql
  - data-types
  - nullability
  - csharp
created: 2026-11-15
---

> [!abstract] Chapter 06 — Data Types
> GraphQL marks **non-nullable** (required) fields with an `!`. C# is the **opposite** by
> default — everything is non-nullable unless you add a `?`. This inversion is the #1 source of bugs.

# 06 — Data Types

## Nullability — the two conventions

> In terms of **nullability**, GraphQL denotes *non-nullable* (or *required*) fields with an **exclamation mark (`!`)** after the type. In contrast, in **C#**, all types are **non-nullable by default**. Nullable types are denoted with a **`?`**.

| Language | Default | "Can be null" looks like | "Must have a value" looks like |
| -------- | ------- | ------------------------ | ------------------------------ |
| **GraphQL** | nullable | `String` | `String!` |
| **C#** | non-nullable | `string?` | `string` |

> [!danger] The inversion
> ```graphql
> name: String          # GraphQL: optional
> name: String!         # GraphQL: required
> ```
> ```csharp
> public string  Name { get; set; }   // C#: required (non-nullable)
> public string? Name { get; set; }   // C#: optional (nullable)
> ```
> Read the **same** property in both languages and the **meaning flips**. Always check which side of the wire you are reading.

## The built-in scalar types

| GraphQL scalar | .NET (Hot Chocolate) | Notes |
| -------------- | -------------------- | ----- |
| `Int` | `int` | signed **32-bit** — not 64-bit |
| `Float` | `double` | IEEE-754 double |
| `String` | `string` | UTF-8 text |
| `Boolean` | `bool` | `true` / `false` |
| `ID` | `Guid` / `string` | opaque identifier, serialized as a string |

> [!warning] `Int` is 32-bit
> A `long` id (`9_000_000_000`) does **not** fit `Int`. Either expose it as `ID`, or register a custom `LongType`. Silently switching to `Float` loses precision above 2^53.

## The type families

| Kind | Example | Purpose |
| ---- | ------- | ------- |
| **Object** | `type Fruit { ... }` | a thing with fields |
| **Scalar** | `String`, `Int`, `DateTime` | a leaf value |
| **Enum** | `enum Color { RED }` | a fixed set of names |
| **Input object** | `input FruitInput { ... }` | a shape for **arguments** |
| **Interface** | `interface Node { id: ID! }` | a shared contract |
| **Union** | `union Search = Fruit \| Shop` | one of several object types |
| **List** | `[Fruit!]!` | an array, with its own nullability |

> [!info] Input vs output types
> **Object types** are what the client **receives**; **input types** are what the client **sends** as arguments. They cannot be mixed — `input` types may only contain scalars, enums and other input types.

> [!tip] Modelling rule of thumb
> Make a field **non-null (`!`)** only when you can *guarantee* it, forever. Turning `String` into `String!` later is safe; turning `String!` into `String` is a **breaking change** for every strict client.

> [!note] Next
> How these types are wrapped into lists and non-null combinations: [[07 - Lists and Non-Null Types]].

---

**Prev:** [[05 - Schema Definition Language]] · **Index:** [[00 - Index]] · **Next:** [[07 - Lists and Non-Null Types]]

#graphql/data-types