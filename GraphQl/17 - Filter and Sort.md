---
title: Filter and Sort
chapter: 17
section: Query Features
tags:
  - graphql
  - hotchocolate
  - filtering
  - sorting
created: 2026-11-15
---

> [!abstract] Chapter 17 — Query Features
> `[UseFiltering]` and `[UseSorting]` turn ordinary arguments into **typed `where` / `order`
> inputs** — generated from your C# model, translated into SQL.

# 17 — Filter and Sort

## The attributes (from the source)

```csharp
[UseProjection]
[UseFiltering]
[UseSorting]
public IQueryable<User> GetUsers([Service] AppDbContext db)
    => db.Users;
```

## What the schema now offers

```graphql
query {
  users(
    where: { family: { eq: "Darvishi" }, address: { startsWith: "Teh" } }
    order: { family: ASC }
  ) {
    id
    family
  }
}
```

| Attribute | Adds to the field | Generates |
| --------- | ----------------- | --------- |
| `[UseFiltering]` | `where:` argument | `StringOperationFilterInput`, `IntOperationFilterInput`, … |
| `[UseSorting]` | `order:` argument | `UserSortInput` per sortable field |
| `[UseProjection]` | — | maps the client's **selection set** onto the `IQueryable` |

## The operators you get

| Type | Operators |
| ---- | --------- |
| **String** | `eq` `neq` `contains` `startsWith` `endsWith` `in` `nin` |
| **Number** | `eq` `neq` `gt` `gte` `lt` `lte` `in` `nin` |
| **Boolean** | `eq` `neq` |
| **Logic** | `and` `or` `not` |

```graphql
query {
  users(
    where: {
      or: [
        { family: { eq: "Darvishi" } }
        { address: { contains: "Tehran" } }
      ]
    }
    order: [{ family: ASC }, { id: DESC }]
  ) { id family address }
}
```

## Why this is efficient — the SQL it produces

```csharp
db.Users.Where(u => u.Family == "Darvishi")
        .OrderBy(u => u.Family)
        .Select(u => new { u.Id, u.Family })   // ← thanks to [UseProjection]
```

```sql
SELECT [u].[Id], [u].[Family]
FROM [Users] AS [u]
WHERE [u].[Family] = N'Darvishi'
ORDER BY [u].[Family]
```

> [!info] Filtering is pushed to the database
> `IQueryable` lets Hot Chocolate **compose** the filter, sort and projection **before** the query runs. Nothing is loaded into memory and filtered in C# — unless you call `.ToList()` yourself.

> [!warning] Returning `IEnumerable<T>` defeats everything
> ```csharp
> [UseFiltering] [UseSorting] [UseProjection]
> public IEnumerable<User> GetUsers(...)  => db.Users.ToList();  // ❌
> ```
> `.ToList()` loads **every row** into memory; the filter then runs in C#. Return **`IQueryable<User>`** and leave the `ToList()` out.

> [!danger] Unbounded result sets
> `where` and `order` do **not** paginate. A client can request all 4 million rows in one query. Always combine with **`[UsePaging]`** and a **max page size** — see [[24 - Checklist and Recap]].

> [!tip] Filtering vs a dedicated field
> Model **stable, semantic** filters as real arguments (`userByEmail(email: …)`) and leave `where:` for **ad-hoc exploration**. A field is typed, cacheable and documented; `where:` is a query language of its own.

> [!note] Next
> Nesting that inside a query document — [[18 - Query in GraphQL]].

---

**Prev:** [[16 - Mutation]] · **Index:** [[00 - Index]] · **Next:** [[18 - Query in GraphQL]]

#graphql/query-features