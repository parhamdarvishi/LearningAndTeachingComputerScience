---
title: What is a RESTful API
chapter: 8
section: REST Fundamentals
tags:
  - rest-api
  - aspnet-core
  - rest
  - api-design
created: 2026-11-14
---

> [!abstract] Chapter 08 — REST Fundamentals
> From the theory of REST to a **concrete, usable web service**.

# 08 — What is a RESTful API!

A **REST API** — also known as a **RESTful API** — is an API (application programming interface) that **conforms to the REST architectural style** and lets you communicate with RESTful web services.

## What makes an API "RESTful"?

- **Resources are nouns.** `/products/42` — not `/getProductById?id=42`.
- **HTTP verbs express the action.**

| Verb | Meaning | Typical status |
| ---- | ------- | -------------- |
| `GET` | Read a resource | `200 OK`, `404 Not Found` |
| `POST` | Create a resource | `201 Created` |
| `PUT` | Replace a resource | `200 OK`, `204 No Content` |
| `PATCH` | Partially update | `200 OK`, `204 No Content` |
| `DELETE` | Remove a resource | `204 No Content`, `404 Not Found` |

- **Representations, not objects.** The server returns a *representation* (usually JSON), not the internal entity.
- **Statelessness.** The server keeps no client session; the token/cookie carries the context.
- **Hypermedia (optional).** Responses may contain links to related resources (HATEOAS).

> [!example] A RESTful exchange
> ```http
> GET /api/products/42 HTTP/1.1
> Host: localhost:5001
> Accept: application/json
>
> HTTP/1.1 200 OK
> Content-Type: application/json
>
> { "id": 42, "name": "Keyboard", "price": 89.90 }
> ```

> [!warning] Common anti-patterns
> - Verbs in the path: `/api/getProducts`
> - Any status code other than the semantic one (returning `200` with `"error": true`)
> - Sessions stored on the server for a supposedly stateless API

---

**Prev:** [[07 - What is REST]] · **Next:** [[09 - HTTP Basics]]

#rest-api/rest
