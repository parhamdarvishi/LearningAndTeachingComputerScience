---
title: Aliases
chapter: 13
section: Operations in Practice
tags:
  - graphql
  - aliases
  - query
created: 2026-11-15
---

> [!abstract] Chapter 13 — Operations in Practice
> An **alias** renames a field **in the response only**. It lets you request the **same
> field twice with different arguments** in a single query.

# 13 — Aliases

## The problem

You cannot write this:

```graphql
query {
  user(id: 1) { family }
  user(id: 2) { family }   # ❌ duplicate response key
}
```

Both results would land on the **same JSON key** `user` — and JSON keys must be unique. GraphQL rejects the operation.

## The fix — an alias

```graphql
query {
  firstUser:  user(id: 1) { family address }
  secondUser: user(id: 2) { family address }
}
```

```json
{
  "data": {
    "firstUser":  { "family": "Darvishi", "address": "Tehran" },
    "secondUser": { "family": "Ahmadi",   "address": "Shiraz" }
  }
}
```

The source screenshot is exactly this: two `users` requests distinguished by the aliases **`myUsers`** and **`myUsers2`**, each keeping the same **`family`** / **`address`** selection.

## Syntax

```graphql
aliasName: fieldName(arguments) { selectionSet }
```

| Part | Rule |
| ---- | ---- |
| **alias** | any valid GraphQL name — **must be unique** in the selection set |
| **field** | the real schema field — unchanged on the server |
| **arguments** | normal arguments, evaluated independently per alias |

## When to use aliases

| Use case | Example |
| -------- | ------- |
| **Same field, different arguments** | `cheap: products(maxPrice: 10)` and `pricey: products(minPrice: 100)` |
| **Readable client code** | `currentUser: me { ... }` |
| **Avoiding key collisions** | combining nested fields that share a name |
| **Merging heterogeneous results** | `fruit: search(term: "apple")` and `shop: search(term: "grocer")` |

> [!tip] Aliases are a *client-side* rename only
> The server still executes `user`, `products`, `search`. Nothing about the schema or the resolvers changes — which also means **aliases give you no caching shortcut**: distinct aliases are distinct response keys.

> [!warning] Aliases do not deduplicate
> ```graphql
> a: users { id }
> b: users { id }
> ```
> runs the `users` resolver **once** (GraphQL merges identical field+arguments selections) but emits **two** keys. Do not use aliases for pagination-style "give me more" — that needs explicit arguments.

> [!danger] Aliases can hide a permission check
> Because the resolver is the *same*, an alias cannot bypass authorization — but it **can** hide a blanket approach: a `[UseProjection]` or filter applied to field `users` applies to every alias of it. Per-alias behaviour must come from **arguments**, not from the name.

> [!note] Next
> Making queries reusable with typed inputs: [[15 - Variables]].

---

**Prev:** [[12 - Sample Get Data]] · **Index:** [[00 - Index]] · **Next:** [[14 - Fragmentation]]

#graphql/operations