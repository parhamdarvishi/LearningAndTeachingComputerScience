---
title: Mutation
chapter: 16
section: Operations in Practice
tags:
  - graphql
  - mutation
  - write-operations
created: 2026-11-15
---

> [!abstract] Chapter 16 — Operations in Practice
> A **mutation** is the GraphQL verb for **changing** data. It is a `query` with
> side effects — and, by spec, its top-level fields run **one after another**.

# 16 — Mutation

## The operation (from the source screenshot)

```graphql
mutation {
  addUser(input: { family: "Darvishi", address: "Tehran" }) {
    id
    family
    address
  }
}
```

```json
{
  "data": {
    "addUser": {
      "id": "7",
      "family": "Darvishi",
      "address": "Tehran"
    }
  }
}
```

> [!info] A mutation **returns data too**
> This is the biggest mindset shift from REST: you do **not** get a bare `201 Created`. You get the **same client-defined selection** — the new object, the updated object, or fields you need for the UI. The source screenshot shows `addUser` followed by `{ users { family } }` in the same document.

## The differences from `query`

| | `query` | `mutation` |
| --- | ------- | ---------- |
| **Side effects** | must be none | expected |
| **Execution** | top-level fields may run **in parallel** | top-level fields run **serially**, in order |
| **Root type** | `Query` | `Mutation` |
| **Retry safety** | always safe | **not** idempotent by default |

> [!warning] Serial ≠ atomic
> GraphQL guarantees the **top-level mutation fields execute in order**. It does **not** give you a transaction: if the second field fails, the first is **already written**. For all-or-nothing, wrap the whole thing in **one** mutation field that opens a DB transaction.

```graphql
mutation {
  createOrder(input: { total: 42 }) { id }   # runs first  → order #7 created
  addItem(input: { orderId: 7, sku: "X" }) { id }
  # ↑ runs second — if THIS fails, order #7 still exists. Not atomic.
}
```

## Multiple mutations in one document

```graphql
mutation AddAndList {
  addUser(input: { family: "Ahmadi", address: "Shiraz" }) { id }
  users { id family }
}
```

> [!tip] Chaining through an alias
> Because execution is **serial**, a later field can see the earlier one's effect. That is what makes "create then read back" safe in a single round-trip.

## Server side

```csharp
public class Mutation
{
    public async Task<User> AddUserAsync(
        AddUserInput input,
        [Service] AppDbContext db,
        CancellationToken ct)
    {
        var user = new User { Family = input.Family, Address = input.Address };
        db.Users.Add(user);
        await db.SaveChangesAsync(ct);
        return user;
    }
}
```

```csharp
builder.Services
    .AddGraphQLServer()
    .AddQueryType<Query>()
    .AddMutationType<Mutation>();     // ← register the root write type
```

> [!danger] Authorization does not happen by itself
> A mutation field is just a method — **anyone who can reach `/graphql` can call it**. In REST you could protect `POST /users` with a route rule. Here you must add **`[Authorize]`** (or a field-level policy) on the mutation method itself. See [[23 - Accessing a Specific Field]].

> [!note] Next
> Filtering and sorting the result set: [[17 - Filter and Sort]].

---

**Prev:** [[15 - Variables]] · **Index:** [[00 - Index]] · **Next:** [[17 - Filter and Sort]]

#graphql/mutation