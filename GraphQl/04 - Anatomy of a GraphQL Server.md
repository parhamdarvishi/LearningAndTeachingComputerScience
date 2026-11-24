---
title: Anatomy of a GraphQL Server
chapter: 4
section: Server Anatomy
tags:
  - graphql
  - schema
  - operations
created: 2026-11-15
---

> [!abstract] Chapter 04 — Server Anatomy
> A GraphQL server is **a schema** (the blueprint) plus **an entry point** that accepts
> three kinds of operations: **query**, **mutation** and **subscription**.

# 04 — Anatomy of a GraphQL Server

## The two parts

```text
┌──────────────────────────── GraphQL server ────────────────────────────┐
│                                                                        │
│  ① THE SCHEMA  ──────────────────────────────  the blueprint           │
│     a collection of types and fields                                    │
│     NO actual data lives here — only the SHAPES                        │
│                                                                        │
│  ② THE ENTRY POINT  ─────────────────────────  the three doors         │
│     query        → READS data                                          │
│     mutation     → CHANGES data                                        │
│     subscription → LISTENS to live, streaming data                     │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

## ① The Schema

> The GraphQL **schema** is a collection of **types and fields** that make up the comprehensive picture of **everything we can do** with the data in a GraphQL server.

- **No actual data lives here** — just the basic **skeleton of the shapes** that the live data will conform to.
- Think of a **blueprint**: the architect draws the rooms, the builder (your resolvers) puts the furniture in.

## ② The Entry Point

> A GraphQL **operation** — the thing the client sends to the GraphQL server — can either be a **query**, a **mutation**, or a **subscription**.

| Operation | Verb | Purpose | Analogy |
| --------- | :--: | ------- | ------- |
| **query** | `query` | *reads* data | `GET` |
| **mutation** | `mutation` | *changes* data | `POST` / `PUT` / `DELETE` |
| **subscription** | `subscription` | listens for **live, streaming data** | WebSocket push |

```graphql
# reads
query {
  mostPopularFruit { name }
}

# changes
mutation {
  addFruit(input: { name: "Mango", quantity: 10 }) { id name }
}

# listens — stays open, the server pushes on every change
subscription {
  fruitAdded { name quantity }
}
```

> [!info] One schema, three roots
> All three operations are resolved **against the same schema**. They are just three **special root types** — see [[20 - Types in GraphQL]].

> [!warning] Common misconception
> A **query** is **not** automatically side-effect free just because it is called *query* — but it **should** be. Resolvers behind `query` must never write. Anything that writes belongs in `mutation`, so that clients can retry safely.

> [!tip] The mental model
> **Schema = contract.** **Operation = request.** **Resolver = the code that actually fetches the value.**

---

**Prev:** [[03 - GraphQL Versions]] · **Index:** [[00 - Index]] · **Next:** [[05 - Schema Definition Language]]

#graphql/schema