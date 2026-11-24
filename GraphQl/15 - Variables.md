---
title: Variables
chapter: 15
section: Operations in Practice
tags:
  - graphql
  - variables
  - query
  - security
created: 2026-11-15
---

> [!abstract] Chapter 15 — Operations in Practice
> **Variables** move values out of the query string and into a separate, typed
> `variables` object — the same query, reused with different inputs.

# 15 — Variables

## The problem

```graphql
query {
  user(id: 1) { family }     # the id is BAKED IN
  user(id: 2) { family }     # a second copy for a second value
}
```

The query string is now **not reusable**, it is **not cacheable**, and every new value means a new document.

## The fix

**① Declare** the variable on the operation, with its **type**:

```graphql
query GetUser($id: ID!) {
  user(id: $id) {
    family
    address
  }
}
```

**② Send** the value separately, in the `variables` JSON object:

```json
{
  "id": "1"
}
```

```graphql
# the same document, a different value
# variables: { "id": "2" }
query GetUser($id: ID!) { user(id: $id) { family address } }
```

The source screenshot is exactly this: **"Get by variables"** using **`$id`** in the *Variables* tab.

## The rules

| Rule | Detail |
| ---- | ------ |
| **Type is mandatory** | `$id: ID!` — GraphQL is strongly typed, a variable needs a type |
| **`!` means required** | a missing required variable → the operation is rejected **before execution** |
| **Default values** | `query GetUser($id: ID! = "1")` |
| **Input objects** | `$input: AddUserInput!` for multi-field arguments (the source's `$input`) |
| **Scope** | a variable is visible **only** inside its own operation |

## Variables vs literals

| | Inline literal | Variable |
| --- | --- | --- |
| Reusable document | ❌ | ✅ |
| Typed by the schema | ✅ | ✅ **checked at declaration** |
| Safe against injection | ⚠️ | ✅ |
| Cacheable / persisted query | ❌ | ✅ |
| Good for | constants, defaults | user input |

> [!danger] Never concatenate user input into a query string
> ```csharp
> // ❌ string interpolation = GraphQL injection
> var q = $"{{ user(id: \"{userId}\") {{ family }} }}";
> ```
> This is the GraphQL equivalent of **SQL injection**. A variable is a **typed parameter** — the executor parses and validates it, so a value can never become syntax. Always use `variables`.

> [!tip] Persisted queries
> Because the query **text** stays constant, you can register it once (a *persisted query*) and send only `{ "id": "abcd", "variables": { ... } }` over the wire. Smaller payloads, and no arbitrary client-authored queries in production.

> [!info] Input objects
> When an argument needs **several fields**, use an **input type** rather than many scalars:
> ```graphql
> mutation AddUser($input: AddUserInput!) {
>   addUser(input: $input) { id family }
> }
> ```
> ```json
> { "input": { "family": "Darvishi", "address": "Tehran" } }
> ```

> [!note] Next
> The write side of GraphQL: [[16 - Mutation]].

---

**Prev:** [[14 - Fragmentation]] · **Index:** [[00 - Index]] · **Next:** [[16 - Mutation]]

#graphql/variables