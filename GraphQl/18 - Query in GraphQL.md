---
title: Query in GraphQL
chapter: 18
section: Query Features
tags:
  - graphql
  - query
  - filtering
  - sorting
created: 2026-11-15
---

> [!abstract] Chapter 18 — Query Features
> Putting it together: a single document combining **selection**, **filtering**,
> **sorting** and **pagination** — the shape almost every real screen needs.

# 18 — Query in GraphQL

## A realistic document

```graphql
query UserList(
  $where: UserFilterInput
  $order: [UserSortInput!]
  $first: Int
) {
  users(
    where: $where
    order: $order
    first: $first
  ) {
    nodes {
      id
      family
      address
    }
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
```

```json
{
  "where": { "address": { "contains": "Tehran" } },
  "order": [{ "family": "ASC" }],
  "first": 20
}
```

## What each clause contributes

| Clause | Comes from | Job |
| ------ | ---------- | --- |
| `where: $where` | `[UseFiltering]` | restrict **rows** |
| `order: $order` | `[UseSorting]` | order **rows** |
| `first: $first` | `[UsePaging]` | limit the **page** |
| `nodes { … }` | the C# return type | the **selection set** |
| `totalCount` | the paging wrapper | total matching rows |
| `pageInfo` | the paging wrapper | cursor navigation |

## The pipeline, end to end

```text
client query
     │
     ├── where      ──►  SQL  WHERE
     ├── order      ──►  SQL  ORDER BY
     ├── first/cursor ─► SQL  TOP / OFFSET-FETCH
     └── selection  ──►  SQL  SELECT   (only the requested columns)
                              │
                              ▼
                        one database round-trip
```

> [!info] The whole point of `[UseProjection]`
> The **selection set** decides the `SELECT` list. Ask for `{ family }` and the database returns **one column** — not eleven. This is GraphQL's "ask exactly what you need" made real at the SQL level.

## Query type vs query document

| Concept | What it is | Where |
| ------- | ---------- | ----- |
| **Query type** | the root schema type holding the fields | server, `Query` class |
| **Query document** | one operation sent by a client | client, a `.graphql` file |
| **Query field** | one field on the root type (`users`) | schema |

> [!tip] Name your operations and variables
> `query UserList($where: …)` beats an anonymous `query { … }`: it appears in logs, in metrics, and in the IDE's document tree. An anonymous query is untraceable in production.

> [!warning] `first` without `after` is not pagination
> Fetching the first 20 and never following `endCursor` is just a hard limit. Pagination means the client **walks the cursor** until `hasNextPage` is `false`.

> [!danger] Complexity attacks
> Every nested level multiplies the work:
> ```graphql
> query {
>   users { orders { items { product { orders { items { product { id } } } } } } }
> }
> ```
> is a **denial-of-service by design**. Set a **max depth** and a **max complexity** on the server — Hot Chocolate supports both.

> [!note] Next
> Grouping — the one feature that needs extra code: [[19 - Concatenate and Group By]].

---

**Prev:** [[17 - Filter and Sort]] · **Index:** [[00 - Index]] · **Next:** [[19 - Concatenate and Group By]]

#graphql/query-features