---
title: Fragmentation
chapter: 14
section: Operations in Practice
tags:
  - graphql
  - fragments
  - query
created: 2026-11-15
---

> [!abstract] Chapter 14 — Operations in Practice
> A **fragment** is a reusable selection set. Declare the fields once, spread them
> into many queries — the server sees the expanded selection.

# 14 — Fragmentation

## Definition

A **fragment** is a **named, reusable selection set** for a specific type:

```graphql
fragment UserFields on User {
  id
  family
  address
}
```

and it is used with the **spread** operator `...`:

```graphql
query {
  users {
    ...UserFields
  }
}
```

The source screenshot shows exactly this pattern — a document list where **"Fragmentation Sample"** and **"Sample Get Users"** share the `users` → `family` / `address` / `id` selection.

## Anatomy

```text
fragment UserFields on User {    ← ① name ② the TYPE it applies to
  id                             ← the selection set
  family
  address
}

query {
  users {
    ...UserFields                ← ③ spread — "paste the selection here"
  }
}
```

| Part | Meaning |
| ---- | ------- |
| `fragment **Name**` | the identifier you spread |
| `on **Type**` | the type the selection is **valid for** |
| `...Name` | spread — substitutes the fragment inline |

## Why fragments exist

| Benefit | Explanation |
| ------- | ----------- |
| **DRY** | the same field list in 10 queries → written once |
| **Consistency** | change a field in one place, every query updates |
| **Client caching** | normalized caches (Apollo, urql) key on `id` + fragment |
| **Interface / union support** | a fragment `on Type` is the only way to select type-specific fields |

## Fragments on interfaces and unions

```graphql
query {
  search(term: "book") {
    ... on Book   { title  isbn }
    ... on Author { name   nationality }
  }
}
```

> [!info] This is an **inline fragment**
> An **inline fragment** has no name: `... on Type { ... }`. It is the standard way to ask for fields that only exist on **one** member of a union.

## Rules that trip people up

> [!warning] The `on Type` must match
> ```graphql
> fragment FruitFields on User { name }   # ❌ "Cannot spread fragment on User within Fruit"
> ```
> The fragment's type must be **the same as** — or a subtype of — the type of the field you spread it into.

> [!danger] Fragments do not reduce network cost
> A fragment is **expanded on the client** (or resolved by the server) into the same field list. The wire payload is **identical** to writing the fields inline. Fragments are a **maintainability** tool, not a performance tool.

> [!tip] Name fragments after the type
> `UserFields`, `OrderSummary`, `ProductCard` — never `Fragment1`. In a large document, the fragment list is the table of contents.

> [!note] Next
> Passing values into an operation instead of hard-coding them: [[15 - Variables]].

---

**Prev:** [[13 - Aliases]] · **Index:** [[00 - Index]] · **Next:** [[15 - Variables]]

#graphql/fragments