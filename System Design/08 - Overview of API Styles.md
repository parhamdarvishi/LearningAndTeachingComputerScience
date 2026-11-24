---
title: Overview of API Styles
chapter: 8
section: Protocols and HTTP
tags:
  - system-design
  - api
  - rest
  - graphql
created: 2026-11-15
---

> [!abstract] Chapter 8 — Protocols and HTTP
> An **API** (*Application Programming Interface*) is a **contract** between the provider of information and the consumer of information: a set of rules that lets different software components talk to each other. On top of it sit the **API styles** — REST, GraphQL, SOAP, gRPC, WebSockets, Webhooks, SSE, EDA, MQTT, AMQP and EDI — each with a different default trade-off.

# 8 — Overview of API Styles

## What an API is

> [!quote] Definition
> **API** stands for **Application Programming Interface**: a set of **rules and guidelines** that software components use to communicate with each other. It is the **connection** between two entities. Sometimes it is described as a **contract between the information provider and the information user**.

## The API landscape

```text
                    ┌───────────────────────── APIs ─────────────────────────┐
   In-process       │  class-based · library-based · object remoting        │
                    ├────────────────────────────────────────────────────────┤
   Local system     │  operating-system calls · file-system APIs            │
                    ├────────────────────────────────────────────────────────┤
   Network          │  web-service APIs · database APIs                     │
                    ├────────────────────────────────────────────────────────┤
   Reach            │  internal service APIs · external service APIs        │
                    ├────────────────────────────────────────────────────────┤
   Composition      │  composite APIs · user-experience APIs                │
                    └────────────────────────────────────────────────────────┘
```

## The eleven API protocols

| # | Style | In one line |
| :-: | ----- | ----------- |
| 1 | **GraphQL** | A flexible way to request **exactly** the data you need; lets developers tailor responses and optimise performance |
| 2 | **Webhooks** | Instant updates and notifications between systems via **HTTP callbacks** |
| 3 | **REST** | The classic API design, built on **simplicity and statelessness** |
| 4 | **SSE** (Server-Sent Events) | Lightweight server → client **real-time stream** for dynamic content |
| 5 | **EDI** (Electronic Data Interchange) | Standardises the exchange of **business documents** |
| 6 | **EDA** (Event-Driven Architecture) | Systems communicate through **events** — loosely coupled and scalable |
| 7 | **WebSockets** | **Two-way** communication between clients and servers (chat, collaborative editing) |
| 8 | **SOAP** | A protocol of **structured rules**, reliable and secure for specific scenarios |
| 9 | **gRPC** | High-performance RPC over **Protocol Buffers** — fast service-to-service calls |
| 10 | **MQTT** | Lightweight messaging for **IoT** and low-latency, low-bandwidth links |
| 11 | **AMQP** | Versatile, feature-rich protocol for **scalable messaging systems** |

## Use cases — part 1

> [!example] REST
> An architectural style for designing networked applications, using HTTP requests to access and use data.
> - Building web services that are **lightweight, maintainable and scalable**.
> - Integrating different systems or technologies in a **flexible** manner.

> [!example] GraphQL
> A query language for your API, allowing clients to request **exactly** the data they need.
> - Applications that require **real-time updates** and **complex, nested queries**.
> - Improving the performance of mobile applications by **reducing the number of API requests**.

## Use cases — part 2

> [!example] SOAP
> A protocol for exchanging structured information in web services, using **XML**.
> - Web services with **high security** and **transactional reliability**.
> - Enterprise-level services where **ACID compliance** and robustness are necessary.

> [!example] gRPC
> A high-performance, open-source universal **RPC framework** developed by Google.
> - **Microservices** where efficient communication between services is crucial.
> - **Streaming** data between clients and servers in real-time applications.

## Use cases — part 3

> [!example] WebSockets
> A communication protocol providing **full-duplex** channels over a **single TCP connection**.
> - Real-time, interactive applications: chat systems, live sports updates.
> - Notifications and real-time feeds in web applications.

> [!example] MQTT
> A lightweight messaging protocol designed for **low-bandwidth, high-latency or unreliable** networks.
> - IoT applications where devices communicate under **bandwidth constraints**.
> - Messaging in mobile applications where bandwidth is limited or variable.

## Style comparison

| Style | Transport | Contract | Default shape |
| ----- | --------- | -------- | ------------- |
| **REST** | HTTP | OpenAPI (optional) | resources + verbs, stateless |
| **GraphQL** | HTTP | SDL schema | **single endpoint**, client-shaped queries |
| **SOAP** | Any, usually HTTP | WSDL + XSD | XML envelope, stateful or stateless |
| **gRPC** | HTTP/2 | `.proto` | typed binary RPC, streaming |
| **WebSockets** | TCP (HTTP upgrade) | hand-rolled | long-lived, full-duplex |
| **MQTT** | TCP | topic contract | publish/subscribe, low bandwidth |

> [!warning] Choosing by fashion
> GraphQL in front of a service that only ever returns one fixed document, or gRPC for a public browser API, trades real complexity for an imagined benefit. Pick the **style that matches the consumer** — browsers, services or devices.

## Terminology: URI vs. URL

> [!info] The difference is subtle
> A **URI** defines a **resource's identity**. A **URL** links a resource to a **specific access method** defined by the **scheme**.
>
> A URL can invoke protocols other than HTTP:

| Protocol | Scheme value |
| -------- | ------------ |
| File Transfer Protocol | `ftp` |
| Gopher protocol | `gopher` |
| Electronic mail protocol | `mailto` |
| Usenet protocol | `news` |
| NNTP | `nntp` |
| Telnet protocol | `telnet` |
| Wide Area Information Server | `wais` |
| Host-specific file names | `file` |
| Prospero Directory Service | `prospero` |

```text
   scheme :// [ userinfo @ ] host [ : port ] / path ? query # fragment
   ───┬──          ────┬───      ──┬──    ──┬──     ──┬──   ──┬──   ──┬────
      │                │            │        │         │       │       └─ client-side anchor
      │                │            │        │         │       └───────── filters / options
      │                │            │        │         └───────────────── resource path
      │                │            │        └─────────────────────────── port
      │                │            └──────────────────────────────────── host
      │                └───────────────────────────────────────────────── credentials
      └────────────────────────────────────────────────────────────────── access method
```

## Deeper notes

> [!tip] Where the full chapters live
> - **HTTP, verbs and status codes** — [[07 - HTTP - Overview and Status Codes]] and [[37 - HTTP - Revisited]].
> - **REST style** — [[38 - REST and RESTful APIs]].
> - **REST with ASP.NET Core** — **[[00 - Index|REST API with ASP.NET Core]]**.
> - **GraphQL** — **[[00 - Index|GraphQl]]**.
> - **gRPC** — **[[00 - Index|ASP.net Core gRPC]]**.
> - **HTTP client & resilience** — **[[00 - Index|Http Client]]**.

> [!info] Next
> The first building block that every design starts with → [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]].

---

**Index:** [[00 - Index]] · **Prev:** [[07 - HTTP - Overview and Status Codes]] · **Next:** [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]]

#system-design/api
