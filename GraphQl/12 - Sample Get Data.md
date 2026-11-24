---
title: Sample Get Data
chapter: 12
section: Operations in Practice
tags:
  - graphql
  - hotchocolate
  - query
  - banana-cake-pop
created: 2026-11-15
---

> [!abstract] Chapter 12 — Operations in Practice
> The first request in **Banana Cake Pop**: one query, one response — and the
> **shape of the JSON is the shape of the selection set**.

# 12 — Sample Get Data

## The operation (from the source screenshot)

```graphql
query {
  users {
    id
    family
    address
  }
}
```

## The response

```json
{
  "data": {
    "users": [
      {
        "id": "1",
        "family": "Darvishi",
        "address": "Tehran"
      },
      {
        "id": "2",
        "family": "Ahmadi",
        "address": "Shiraz"
      }
    ]
  }
}
```

> [!example] The Banana Cake Pop UI, described
> `[data]` · `[users]` · `[family]` — the source screenshot shows the **Document**, **Variables**, **HTTP Headers** and **Response** panes, plus the **elapsed time** in milliseconds (`49 ms`). Everything you see in the response tree is a direct mirror of what you selected.

## The server side that makes it work

```csharp
public class Query
{
    public IEnumerable<User> GetUsers([Service] AppDbContext db)
        => db.Users.ToList();
}

public class User
{
    public int Id { get; set; }
    public string Family { get; set; } = default!;
    public string Address { get; set; } = default!;
}
```

## What the client controls — and does not

| Client decides | Server decides |
| -------------- | -------------- |
| **which fields** appear | **what** the fields are called |
| **which order** they appear in | the **types** of those fields |
| how deeply to **nest** | **how** the values are produced |

```graphql
query { users { family } }          # → [{ "family": "Darvishi" }, …]
query { users { id address } }      # → [{ "id": "1", "address": "Tehran" }, …]
```

> [!tip] The "exactly what you need" promise in one screen
> Both queries above hit the **same** field `users`. There is no `?fields=` parameter, no `?include=`, no response DTO per view — the **selection set** *is* the projection.

> [!warning] `data` vs `errors`
> A successful response always has a **`data`** key. If something failed, you may get **both** `data` (partial, with `null`s) and `errors` (a list). Always check `errors` — a `200 OK` does **not** mean the query succeeded. See [[24 - Checklist and Recap]].

> [!info] Naming note
> GraphQL convention is **`camelCase`** for fields even when the C# property is **`PascalCase`**. Hot Chocolate converts automatically — `Family` in C# becomes `family` in the schema.

> [!note] Next
> Narrowing the result set: [[13 - Aliases]].

---

**Prev:** [[11 - Build a GraphQL Server Type]] · **Index:** [[00 - Index]] · **Next:** [[13 - Aliases]]

#graphql/operations