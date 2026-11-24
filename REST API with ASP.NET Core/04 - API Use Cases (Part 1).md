---
title: API Use Cases (Part 1)
chapter: 4
section: Fundamentals
tags:
  - rest-api
  - aspnet-core
  - use-cases
  - rest
  - graphql
created: 2026-11-14
---

> [!abstract] Chapter 04 — Fundamentals
> When to pick **REST** and when to pick **GraphQL**, with the scenarios that justify each choice.

# 04 — API Use Cases — Part 1

## 🟣 REST (Representational State Transfer)

> An architectural style for designing networked applications, using HTTP requests to access and use data.

**Use it for:**

- Building web services that are **lightweight, maintainable and scalable**.
- Integrating **different systems or technologies** in a flexible manner.

## 🟣 GraphQL

> A query language for your API, allowing clients to request **exactly the data they need**.

**Use it for:**

- Applications that require **real-time data updates** and **complex, nested queries**.
- **Mobile apps** whose performance improves when the number of API round-trips is reduced.

## Side-by-side

| Concern | REST | GraphQL |
| ------- | ---- | ------- |
| Endpoint shape | Many resource endpoints (`/products`, `/orders`) | Usually a single `/graphql` endpoint |
| Over-fetching | Common | Avoided — the client selects fields |
| Under-fetching | Often needs several calls | Solved with one nested query |
| HTTP caching | Native and mature | Harder (mostly POST) |
| Learning curve | Low | Moderate |

> [!tip] Rule of thumb
> Start with **REST** for straightforward CRUD. Move to **GraphQL** when clients have very different data needs or when mobile bandwidth and request count become a problem.

---

**Prev:** [[03 - API Protocols and Styles (Part 2)]] · **Next:** [[05 - API Use Cases (Part 2)]]

#rest-api/use-cases
