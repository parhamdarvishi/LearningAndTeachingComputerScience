---
title: Anatomy of a GraphQL Operation
chapter: 8
section: Operations
tags:
  - graphql
  - operations
  - query
created: 2026-11-15
---

> [!abstract] Chapter 08 — Operations
> The journey starts with a GraphQL **operation** sent from the client — a string that
> defines the **selection set of fields** the client needs.

# 08 — Anatomy of a GraphQL Operation

## Definition

> A GraphQL **operation** is **"a string that defines the selection set of fields [the client] needs"**.

When we write this operation, we use the **schema as our reference guide** for:
- **what types and fields** we have access to, and
- **how they relate to each other**.

> [!info] The schema is the autocomplete
> A client never invents field names. Every name in the operation must exist in the schema — that is what makes the whole thing **type-checkable before the request is sent**.

## The operation from the source

```graphql
query GetMostPopularFruit {
  mostPopularFruit {
    name
    hasEdibleSeeds
    soldBy {
      name
    }
  }
}
```

## Deconstructing it

```text
query GetMostPopularFruit {
│     │
│     └── operation NAME — optional, but essential in documents with >1 operation
└──────── operation TYPE — query | mutation | subscription

  mostPopularFruit {      ← root field (defined on the Query type)
    name                  ← scalar field → leaf
    hasEdibleSeeds        ← scalar field → leaf
    soldBy {              ← object field → nested selection set REQUIRED
      name                ← scalar field → leaf
    }
  }
}
```

| Part | Rule |
| ---- | ---- |
| **operation type** | `query`, `mutation` or `subscription` |
| **operation name** | optional for a single operation, **required** when a document has several |
| **selection set** | every **object/union/interface** field **must** have `{ ... }` |
| **leaf fields** | scalars, enums and `ID` take **no** braces |
| **aliases** | optional per-field rename — see [[13 - Aliases]] |
| **variables** | `$id: ID!` declared by the operation — see [[15 - Variables]] |

> [!warning] The classic error
> ```graphql
> query { mostPopularFruit }        # ❌ "Field must have a selection of subfields"
> query { mostPopularFruit { name } }  # ✅
> ```
> Scalars are leaves; objects are **never** leaves. If the type is an object, GraphQL insists you say **which fields** of it you want.

> [!tip] The response mirrors the operation
> ```json
> { "data": { "mostPopularFruit": { "name": "Banana",
>                                  "hasEdibleSeeds": false,
>                                  "soldBy": { "name": "Green Grocer" } } } }
> ```
> The response tree is **the same shape** as the selection set, wrapped in `data`. That symmetry is why GraphQL needs no client-side mapping layer.

> [!note] Next
> Now the server side: which **.NET framework** actually implements all this — [[09 - Dotnet GraphQL Frameworks]].

---

**Prev:** [[07 - Lists and Non-Null Types]] · **Index:** [[00 - Index]] · **Next:** [[09 - Dotnet GraphQL Frameworks]]

#graphql/operations