---
title: REST and RESTful APIs
chapter: 38
section: Protocols and HTTP
tags:
  - system-design
  - rest
  - api
created: 2026-11-15
---

> [!abstract] Chapter 37 — Protocols and HTTP
> **REST** stands for **Representational State Transfer**. It is an **architectural concept of data representation** — **not a protocol and not a standard** — so it cannot be enforced, only followed. A **RESTful API** is an API that follows the REST architectural style.

# 38 — REST and RESTful APIs

> [!quote] What REST is
> **REST** is the abbreviation of **Representational State Transfer**. The word REST **cannot be considered a protocol or a standard** — it is a **set of architectural guidelines**, and API designers can use it with **different methods**.

> [!quote] What a RESTful API is
> A **RESTful API** — also known as a **REST API** — is an API that follows the **REST architectural style** and allows you to **communicate with your web services**.

## The constraints in practice

| Constraint | Practical meaning |
| ---------- | ----------------- |
| **Client–server** | the UI and the data are separated |
| **Stateless** | every request carries everything needed (token, params) |
| **Cacheable** | responses declare their cacheability |
| **Uniform interface** | resources + verbs + representations |
| **Layered system** | proxies, gateways and CDNs can sit in between |
| **Code on demand** *(optional)* | the server may send executable code |

## Resource design

```text
GET    /orders                  list
POST   /orders                  create            → 201 + Location
GET    /orders/{id}             read one
PUT    /orders/{id}             replace           (idempotent)
PATCH  /orders/{id}             partial update
DELETE /orders/{id}             delete            (idempotent)
GET    /orders/{id}/items       sub-resource
```

| Verb | Safe | Idempotent | Body |
| ---- | :--: | :--------: | ---- |
| `GET` | ✔ | ✔ | no |
| `HEAD` | ✔ | ✔ | no |
| `POST` | ✘ | ✘ | yes |
| `PUT` | ✘ | ✔ | yes |
| `PATCH` | ✘ | ✘* | yes |
| `DELETE` | ✘ | ✔ | no |

> [!warning] REST is not “JSON over HTTP”
> An endpoint called `/getOrderById?id=5` that returns JSON and returns `200` on failure is **not** RESTful. The style is about **resources, verbs, status codes and statelessness** — the transport is incidental.

## The five things that break at scale

| Problem | Mitigation |
| ------- | ---------- |
| **Chattiness** (many requests per screen) | expansion / compound documents, BFF, GraphQL |
| **Over-fetching** (huge payloads) | field selection, `fields=` parameter |
| **Versioning** | URL (`/v2/…`) or media type; never break silently |
| **Pagination** | cursor-based (`?after=…`) beats `offset` on large data |
| **Idempotency of retries** | `Idempotency-Key` header + dedup store |

> [!tip] Related material
> The full implementation track is in **[[00 - Index|REST API with ASP.NET Core]]**; protocol-level details are in [[07 - HTTP - Overview and Status Codes]].

> [!info] Next
> The two numbers every design is measured by → [[39 - Latency and Throughput]].

---

**Index:** [[00 - Index]] · **Prev:** [[37 - HTTP - Revisited]] · **Next:** [[39 - Latency and Throughput]]

#system-design/api
