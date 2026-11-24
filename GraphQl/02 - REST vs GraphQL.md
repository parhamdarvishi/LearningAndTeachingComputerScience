---
title: REST vs GraphQL
chapter: 2
section: Foundations
tags:
  - graphql
  - rest
  - api-design
  - comparison
created: 2026-11-15
---

> [!abstract] Chapter 02 — Foundations
> The source material's comparison table, restored: **one endpoint vs many**,
> **one network call vs many**, **client-defined vs server-defined responses**.

# 02 — REST vs GraphQL

## The comparison

| Aspect | GraphQL | REST |
| ------ | ------- | ---- |
| **Endpoint** | a **single HTTP endpoint** | **multiple HTTP endpoints** |
| **Network calls** | **1 network call per query** | **1 network call per entity** |
| **Response content** | **client-defined** response content | **server-defined** response content |
| **Access control** | **no built-in access control** | **access control on the HTTP level** |
| **Type system** | **strictly typed — the schema is required** | **schema is optional** |
| **Real-time** | **supports real-time data** | — *(handled by WebSockets / SSE)* |
| **Server complexity** | **more complex server-side code** | **simpler server-side code** |

> [!info] Reading the table
> Every row is a **trade**. GraphQL gives the client more power and moves complexity to the server; REST keeps the server simple and moves the composition work to the client.

## What each row means in practice

### Single endpoint vs multiple endpoints

```text
REST                                    GraphQL
────                                    ───────
GET  /users/1          ─┐               POST /graphql   ─┐
GET  /users/1/orders    ├─ 3 calls       { users { ... } }│─ 1 call
GET  /orders/9/items   ─┘               └── one body, one round-trip
```

### Over-fetching and under-fetching

| Problem | REST | GraphQL |
| ------- | ---- | ------- |
| **Over-fetching** | `GET /users/1` returns 30 fields, you need `name` | ask for `name` only |
| **Under-fetching** | you need a second call for `orders` | nest `orders` in the same query |

### Access control

> [!warning] GraphQL has no built-in access control
> In REST, the **URL + HTTP verb** is a natural checkpoint (`roles on /admin/*`). In GraphQL there is **one URL** (`POST /graphql`) and **one verb** — so authorization must be enforced **per field / per resolver**. See [[23 - Accessing a Specific Field]].

> [!tip] Type system
> REST schemas (OpenAPI / Swagger) are **optional documentation**. A GraphQL schema is **mandatory** — the server will not start without one, and the client cannot send an unknown field.

> [!danger] Migrating from REST thinking
> Do not port one REST endpoint into one GraphQL field **mechanically**. Model **the graph of data**, then let clients walk it — otherwise you keep REST's call count and lose GraphQL's only real benefit.

---

**Prev:** [[01 - What is GraphQL]] · **Index:** [[00 - Index]] · **Next:** [[03 - GraphQL Versions]]

#graphql/foundations