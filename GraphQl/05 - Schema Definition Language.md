---
title: Schema Definition Language
chapter: 5
section: Schema
tags:
  - graphql
  - sdl
  - schema
created: 2026-11-15
---

> [!abstract] Chapter 05 — Schema
> The GraphQL schema has **its own language**: the **Schema Definition Language (SDL)**.
> Hot Chocolate lets us skip most of it, but SDL is still the *common language* between API and client teams.

# 05 — Schema Definition Language

## Definition

> The GraphQL schema has its own language called **schema definition language**, or **SDL**.

We'll only briefly cover the **syntax** of SDL — it is **not** the purpose of the course. In the next lessons we'll see exactly how **Hot Chocolate**, the GraphQL server framework used here, lets us implement GraphQL **in C#** without worrying about the specifics of SDL syntax.

> [!info] Why still learn it?
> SDL will be the **common language** when discussing the schema between the **API team** and the **client app teams**. Every GraphQL tool — Voyager, Banana Cake Pop, GraphQL Docs — speaks SDL.

## The syntax in one example

```graphql
type Fruit {
  name: String!
  quantity: Int
  averageWeight: Float
  hasEdibleSeeds: Boolean
  nutrients: [String!]!
}
```

| Line | Meaning |
| ---- | ------- |
| `type Fruit { ... }` | declares an **object type** named `Fruit` |
| `name: String!` | a **non-null** string — the `!` means *required* |
| `quantity: Int` | a **nullable** integer — may be `null` |
| `averageWeight: Float` | a nullable floating-point number |
| `hasEdibleSeeds: Boolean` | a nullable boolean |
| `nutrients: [String!]!` | a **non-null list of non-null strings** |

## The building blocks of SDL

| Keyword | Declares | Example |
| ------- | -------- | ------- |
| `type` | an object type | `type Fruit { ... }` |
| `interface` | an abstract type | `interface Node { id: ID! }` |
| `union` | one-of-several | `union SearchResult = Fruit \| Shop` |
| `enum` | a fixed set of values | `enum Color { RED GREEN BLUE }` |
| `input` | an argument object | `input FruitInput { name: String! }` |
| `scalar` | a custom primitive | `scalar DateTime` |
| `schema` | the root type names | `schema { query: Query }` |

## Descriptions are part of SDL

```graphql
"""
A fruit that can be sold in a shop.
"""
type Fruit {
  "The display name."
  name: String!
}
```

> [!tip] Descriptions become documentation
> Text in `"""triple quotes"""` (or `"single quotes"`) is **introspectable**: it shows up in Banana Cake Pop, Voyager, GraphQL Docs and every IDE plugin. Write it — it is the cheapest documentation you will ever produce. See [[22 - Better Documentation]].

> [!warning] SDL is not JSON
> A `.graphql` schema file contains **only types** — no data, no commas, no values. If you find yourself writing `{ name: "Apple" }` inside a `type`, you are writing a **query**, not a schema.

> [!note] Next
> The scalar and object types themselves — and, crucially, **nullability**: [[06 - Data Types]].

---

**Prev:** [[04 - Anatomy of a GraphQL Server]] · **Index:** [[00 - Index]] · **Next:** [[06 - Data Types]]

#graphql/sdl