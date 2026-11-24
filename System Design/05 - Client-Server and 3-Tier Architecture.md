---
title: Client-Server and 3-Tier Architecture
chapter: 5
section: Foundations
tags:
  - system-design
  - foundations
  - servers
  - tiers
created: 2026-11-15
---

> [!abstract] Chapter 5 — Foundations
> **Client–server** is the base relationship of the web: a **client** asks, a **server** answers. A **server** is a system — hardware, software, or both — that provides services, resources or data to other systems over a network. Layering that relationship into **three tiers** (presentation, application, data) is the baseline topology every other style extends.

# 5 — Client–Server and 3-Tier Architecture

## What a server is

> [!quote] Definition
> A **server** in software and computing is a system (either **hardware**, **software**, or both) that provides **services**, **resources**, or **data** to other systems — called **clients** — over a network.

## Types of servers

| Server | Responsibility |
| ------ | -------------- |
| **Web server** | Serves web pages (HTML, CSS, JS) |
| **Application server** | Runs business logic and APIs |
| **Database server** | Stores and manages structured data |
| **File server** | Stores and shares files |
| **Mail server** | Handles email sending / receiving |
| **Proxy server** | Acts as an intermediary to filter or redirect traffic |

> [!tip] One box, many roles
> A small system runs all six roles on one machine. A large system gives each role its own fleet, its own scaling rule and its own failure mode — the roles are a *separation of concerns*, not a hardware requirement.

## Client–server in one picture

```text
   ┌──────────┐        request (verb + URI + params + headers)        ┌──────────┐
   │  client  │ ─────────────────────────────────────────────────────► │  server  │
   │ browser/ │ ◄───────────────────────────────────────────────────── │          │
   │  mobile  │      status code + payload (optional) + headers         └────┬─────┘
   └──────────┘                                                            │
                                                                     data / cache
```

> [!info] Browser or another application
> The client is not necessarily a browser — it can be a mobile app, another service, a script or a device. What defines the relationship is that **requests are initiated by the client**, while the server holds the resources.

## The three tiers

| Tier | Role | Typical components |
| :--: | ---- | ------------------ |
| **Presentation** | The user interface / front end | SPA, mobile app, server-rendered pages, CDN |
| **Business logic** | The core functionality and rules | API, domain services, workers, queues |
| **Data access** | Interactions with the database or data source | repositories, ORM, connection pool, DB, cache |

```text
[ presentation ] ──► [ business logic ] ──► [ data access ] ──► [ data store ]
   UI / clients          domain rules           repositories        DB / cache / files
```

> [!warning] Skipping a tier
> When the presentation tier talks **directly** to the database (a "fat client" with a connection string), authorisation, validation and auditing are duplicated on every client — and one leaked credential compromises the data tier.

## Layered vs. N-tier

> [!question] What is an N-tier architecture, and how does it differ from a layered architecture?
> **N-tier** is a layered architecture in which each layer (presentation, business, data) is **physically separated**, often running on **different machines or environments** (tiers).
>
> **Layered** architecture refers to **logical separation** without requiring physical separation — the layers may live in one process.

| | Layered | N-tier |
| --- | ------- | ------ |
| **Separation** | Logical | Physical |
| **Deployment** | One unit | One unit per tier |
| **Cost** | Low | Higher (network hops, ops) |
| **Isolation** | Compile-time / design-time | Runtime — a tier can be scaled or hardened alone |

## Where the flow goes next

> [!info] Next
> The request that crosses this boundary is carried by a **protocol** → [[06 - What is a Protocol]].

---

**Index:** [[00 - Index]] · **Prev:** [[04 - Architectural Styles - Monolith, Microservices, Serverless]] · **Next:** [[06 - What is a Protocol]]

#system-design/foundations
