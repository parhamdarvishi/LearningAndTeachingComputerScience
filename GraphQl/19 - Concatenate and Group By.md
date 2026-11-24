---
title: Concatenate and Group By
chapter: 19
section: Query Features
tags:
  - graphql
  - hotchocolate
  - grouping
  - concat
created: 2026-11-15
---

> [!abstract] Chapter 19 — Query Features
> Two things GraphQL does **not** give you for free: **string concatenation** and
> **`GROUP BY`**. Both need an explicit field — or an explicit resolver.

# 19 — Concatenate and Group By

## ① Concatenate

> [!quote] From the source (translated from Persian)
> If you need a **concatenation**, you have to produce it in the **backend** as a **new field**.

In other words: GraphQL has **no `CONCAT()` operator** in the query language. A client cannot say *"give me `family + ', ' + address`"*. The composition must exist **in the schema**.

### Not possible

```graphql
query {
  users {
    fullName: family + " " + address   # ❌ no string operators in GraphQL
  }
}
```

### Possible — a new field

**Option A — a computed property on the model (annotation-based):**

```csharp
public class User
{
    public string Family  { get; set; } = default!;
    public string Address { get; set; } = default!;

    public string FullName => $"{Family} — {Address}";   // becomes a GraphQL field
}
```

```graphql
query {
  users {
    fullName          # ✅ resolved from the C# property
  }
}
```

**Option B — an explicit field with `[GraphQLName]`:**

```csharp
[GraphQLName("displayName")]
public string GetDisplayName()
    => $"{Family}, {Address}";
```

**Option C — a field only when the client really wants it (client-side):**

```graphql
query {
  users {
    family
    address
  }
}
```
…then concatenate in the UI. Cheapest option when the UI already has both parts.

| Approach | Where the work happens | Good for |
| -------- | ---------------------- | -------- |
| **Computed C# property** | server | a value that is *intrinsic* to the entity |
| **`[GraphQLName]` method** | server | a value with a stable, documented name |
| **Client-side** | client | presentation-only formatting |

## ② Group By

> [!quote] From the source (the Group By sample)
> `[UseProjection] [UseFiltering] [UseSorting]` on a method that groups users by age and projects them into a `GroupedUser`.

```csharp
[UseProjection]
[UseFiltering]
[UseSorting]
public IEnumerable<GroupedUser> GetUsersGroupedByAge(
    [Service] ApplicationDbContext context)
{
    var users = context.Set<User>().ToList();

    return users
        .GroupBy(u => u.Age)
        .Select(g => new GroupedUser
        {
            Age   = g.Key,
            Users = g.ToList()
        });
}
```

```graphql
query {
  usersGroupedByAge {
    age
    users {
      id
      family
    }
  }
}
```

```json
{
  "data": {
    "usersGroupedByAge": [
      { "age": 30, "users": [ { "id": "1", "family": "Darvishi" } ] },
      { "age": 41, "users": [ { "id": "2", "family": "Ahmadi" } ] }
    ]
  }
}
```

> [!info] Why there is no `groupBy:` argument
> GraphQL has **no first-class `GROUP BY`**. `[UseFiltering]` / `[UseSorting]` compose `WHERE` / `ORDER BY` on an `IQueryable` — but grouping changes the **shape** of the result, so it must be an **explicit field** with an explicit return type.

> [!warning] `.ToList()` before grouping = in-memory grouping
> The sample calls `.ToList()` **first**, so the grouping runs in **C#** and every user row is pulled from the database. For a real dataset, group in SQL:
> ```csharp
> context.Users
>        .GroupBy(u => u.Age)
>        .Select(g => new GroupedUser { Age = g.Key, Users = g.ToList() })
>        .ToListAsync(ct);
> ```
> — but then `[UseSorting]` / `[UseFiltering]` can no longer be pushed down automatically.

> [!danger] Nested lists explode the payload
> Returning `Users` **inside** each group duplicates data (every user appears once — but the group *and* the user object are both serialized). For large groups, return the **count** and fetch the members with a paged field instead.

> [!tip] Prefer a purpose-built field
> `usersGroupedByAge` is a **report**, not a general-purpose API. Name it like the report it is (`ageDistribution`, `userCountByAge`), and keep the generic `users` field clean.

> [!note] Next
> Everything about the **type system** in one place: [[20 - Types in GraphQL]].

---

**Prev:** [[18 - Query in GraphQL]] · **Index:** [[00 - Index]] · **Next:** [[20 - Types in GraphQL]]

#graphql/query-features