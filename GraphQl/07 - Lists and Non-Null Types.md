---
title: Lists and Non-Null Types
chapter: 7
section: Data Types
tags:
  - graphql
  - data-types
  - lists
  - nullability
created: 2026-11-15
---

> [!abstract] Chapter 07 — Data Types
> You can **wrap any type** to express lists and non-null constraints.
> `[User]`, `[User!]`, `[User]!` and `[User!]!` are **four different contracts**.

# 07 — Lists and Non-Null Types

## The four combinations

> You can wrap any type to express **lists** and **non-null** constraints:

| Syntax | The list itself | The items |
| ------ | --------------- | --------- |
| `[User]` | nullable | nullable |
| `[User!]` | nullable | **must not be null** |
| `[User]!` | **non-null** | can be null |
| `[User!]!` | **non-null** | **must not be null** |

```graphql
type Query {
  a: [User]     # null ✓   |  [null, null] ✓
  b: [User!]    # null ✓   |  [null, null] ✗
  c: [User]!    # null ✗   |  [null, null] ✓
  d: [User!]!   # null ✗   |  [null, null] ✗
}
```

> [!info] Read the brackets inside-out
> `[User!]!` is read as: *"a **non-null** list (`!` outside) whose elements are **non-null** `User` (`!` inside)."*
> The **outer** `!` talks about the **list**; the **inner** `!` talks about **each element**.

## What each one allows

| Shape | Response is legal? |
| ----- | ------------------ |
| `[User]` | `null` · `[]` · `[null]` · `[{ ... }]` |
| `[User!]` | `null` · `[]` · `[{ ... }]` — but **not** `[null]` |
| `[User]!` | `[]` · `[null]` · `[{ ... }]` — but **not** `null` |
| `[User!]!` | `[]` · `[{ ... }]` — **only** these two |

> [!warning] An empty list is not `null`
> `[]` satisfies **all four** shapes — a non-null list may be empty. "Non-null" never means "non-empty". If you need *at least one*, that is a **business rule**, not something the type system can say.

## What happens on violation

If a resolver returns `null` for a **non-null** field, GraphQL **nulls the nearest nullable parent** and records an error.

```text
[User!]! returns [ {...}, null ]
        │
        ├─ item is null but element is non-null   → error recorded
        └─ list is non-null                       → propagate upward
                 │
                 └─ parent field is nullable?  → parent becomes null
                    parent field is non-null?  → keep propagating
```

> [!danger] The null-propagation cascade
> One bad item inside `[User!]!` can blank out the **entire response** if every ancestor is also `!`. This is why aggressive `!` everywhere is a real outage risk — a single bad row kills the whole payload.

> [!tip] Pragmatic defaults
> Use **`[User!]!`** when the collection is genuinely always present and the rows are never null (the normal case for a list endpoint). Use **`[User]`** while the shape is still unstable.

> [!note] Next
> Now that types are settled, let's *send* an operation: [[08 - Anatomy of a GraphQL Operation]].

---

**Prev:** [[06 - Data Types]] · **Index:** [[00 - Index]] · **Next:** [[08 - Anatomy of a GraphQL Operation]]

#graphql/data-types