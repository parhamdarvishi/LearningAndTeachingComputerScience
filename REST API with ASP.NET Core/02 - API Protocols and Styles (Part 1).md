---
title: API Protocols and Styles (Part 1)
chapter: 2
section: Fundamentals
tags:
  - rest-api
  - aspnet-core
  - protocols
  - api-design
created: 2026-11-14
---

> [!abstract] Chapter 02 — Fundamentals
> An overview of the **most common API styles and protocols**, with a one-line intuition for each.

# 02 — API Protocols (or API Styles) — Part 1

| # | Style | One-line intuition |
| :-: | ----- | ------------------ |
| 1 | **GraphQL** | A flexible way to request *exactly* the data you need; lets developers tailor responses and optimize performance. |
| 2 | **Webhooks** | Instant updates and notifications between systems using HTTP callbacks, keeping everything in sync. |
| 3 | **REST** | The classic API design, built on simplicity and **statelessness** — the foundation of countless web applications and services. |
| 4 | **Server-Sent Events (SSE)** | Real-time data updates over a lightweight protocol; ideal for dynamic content and instant information. |
| 5 | **Electronic Data Interchange (EDI)** | Standardizes the exchange of business documents, making transactions smoother and faster. |

> [!tip] Choosing a style
> - Need **exact fields** and nested shapes? → **GraphQL**
> - Need **event notifications** from a third party? → **Webhooks**
> - Need **simple, cacheable CRUD**? → **REST**
> - Need **one-way streaming** of updates? → **SSE**
> - Need **B2B document exchange**? → **EDI**

---

**Prev:** [[01 - What is an API]] · **Next:** [[03 - API Protocols and Styles (Part 2)]]

#rest-api/protocols
