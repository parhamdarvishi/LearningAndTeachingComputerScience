---
title: What is GraphQL
chapter: 1
section: Foundations
tags:
  - graphql
  - api-design
  - query-language
created: 2026-11-15
---

> [!abstract] Chapter 01 — Foundations
> **GraphQL is a query language for APIs** — and a **runtime** for fulfilling those
> queries with your existing data. Clients ask for **exactly what they need**, and nothing more.

# 01 — What is GraphQL?

## Definition

> **A query language for your API.** GraphQL is a **query language for APIs** and a **runtime** for fulfilling those queries with your existing data.

GraphQL provides a **complete and understandable description** of the data in your API, gives clients the power to ask for **exactly what they need and nothing more**, makes it easier to **evolve APIs over time**, and enables powerful **developer tools**.

## What is GraphQL?

GraphQL is the **developer-friendly query language for the modern web**. It transforms how apps fetch data from an API, enabling you to get exactly what you need with a **single query**.

With a **strongly typed schema** at its core, GraphQL helps you define **relationships between data across any number of systems** — so you can focus on *what your data can do* instead of *where it's stored*.

```text
┌──────────────────────────────────────────────────────────────┐
│  "what your data can do"      ← the schema describes THIS    │
│  ─────────────────────                                       │
│  type Fruit {                                                │
│    name: String!                                             │
│    soldBy: Shop!          ← relationships, not storage        │
│  }                                                            │
└──────────────────────────────────────────────────────────────┘
              ▲                                        │
              │  the client asks for a shape           │ "where it's stored"
              │  the server decides where the data     ▼  is an implementation
              │  actually lives (SQL, REST, gRPC, a file, …)   detail
```

> [!info] Three things in one sentence
> - **Query language** → the client *describes* the response it wants.
> - **Runtime** → the server *fulfils* that description from existing data sources.
> - **Type system** → the **schema** guarantees the shape on both sides.

> [!tip] The one-line intuition
> **REST** says *"here is a resource, take all of it."*
> **GraphQL** says *"tell me the fields you want, I'll return exactly those."*

> [!note] Next
> How GraphQL compares to REST side by side: [[02 - REST vs GraphQL]]

---

**Index:** [[00 - Index]] · **Next:** [[02 - REST vs GraphQL]]

#graphql/foundations