---
title: Types in GraphQL
chapter: 20
section: Query Type and Types
tags:
  - graphql
  - types
  - schema
  - query-type
created: 2026-11-15
---

> [!abstract] Chapter 20 — Query Type and Types
> The complete type catalogue — and the reason **`Query`** is special: it is the
> **root object** the client always starts from.

# 20 — Types in GraphQL

## The type catalogue

| Type kind | Declared with | Example | Purpose |
| --------- | ------------- | ------- | ------- |
| **Object** | `type` | `type User { id: ID! }` | a thing with fields |
| **Scalar** | built-in / `scalar` | `String`, `Int`, `DateTime` | a leaf value |
| **Enum** | `enum` | `enum Role { ADMIN USER }` | a fixed set of names |
| **Input object** | `input` | `input UserInput { id: ID! }` | argument shape (client → server) |
| **Interface** | `interface` | `interface Node { id: ID! }` | a shared contract |
| **Union** | `union` | `union Search = User \| Product` | one of several object types |
| **Special root** | convention | `Query`, `Mutation`, `Subscription` | the three entry points |

## Special root types

> [!info] From the source
> - **Query** — for fetching (read) operations.
> - **Mutation** — for write operations.
> - **Subscription** — for real-time updates.

```graphql
schema {
  query:        Query
  mutation:     Mutation
  subscription: Subscription
}
```

> [!tip] Only `Query` is mandatory
> A read-only API needs **only** `Query`. `Mutation` is required as soon as anything writes; `Subscription` only if you push. Hot Chocolate registers each with `AddQueryType<T>()`, `AddMutationType<T>()`, `AddSubscriptionType<T>()`.

## What is the `Query` type? (from the source)

### 1. Special Root Object

> In a GraphQL schema, **`Query`** is a special type that defines **what data can be fetched**.

It's like a **catalogue** listing all available "read" operations.

### 2. Defines Fields You Can Ask For

> Each field in `Query` corresponds to a **specific fetchable operation or resource**.

The fields can return **scalars, objects, lists, or other complex types**.

### 3. Not a Reserved Keyword, But Conventional

> GraphQL **doesn't require** the root query type to be named `Query`, but it's the **common convention**.

```graphql
# legal, but unconventional
schema { query: RootQuery }
type RootQuery { users: [User!]! }
```

```text
   client operation
        │
        ▼
   ┌─────────┐   every query starts here
   │  Query  │ ──► users ────► [User!]! ──► User ──► family: String!
   └─────────┘   products ───► [Product!]!
                 me ─────────► User
                 │
                 └─ the ONLY entry point for reads: there is no `GET /users`
```

> [!warning] Every read must be reachable from `Query`
> There is no "start anywhere". If a type has no field leading to it **from `Query`** (directly or through another type), it is **unreachable** — and a schema linter will flag it as an orphan type.

> [!danger] `Query` is a single global namespace
> All root fields share **one flat namespace**. `users`, `products`, `orders`, `me`, `search` — no URL segments, no versioning, no nesting to organise them. Beyond ~50 root fields, split them into **type extensions** (`QueryUserType`, `QueryOrderType`) or the schema becomes unnavigable.

> [!note] Next
> Making the whole schema **readable** by machines and people: [[21 - Voyager]].

---

**Prev:** [[19 - Concatenate and Group By]] · **Index:** [[00 - Index]] · **Next:** [[21 - Voyager]]

#graphql/types