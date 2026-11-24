---
title: Sharding and Correlation ID
chapter: 15
section: Deployment & Distributed Concerns
tags:
  - microservices
  - sharding
  - observability
created: 2026-11-15
---

> [!abstract] Chapter 15 — Deployment & Distributed Concerns
> Two questions the source material raises and leaves open. Both are about **scale** — one of data, one of debugging.

# 15 — Sharding and Correlation ID

> [!question] The two open questions
> - **What is Sharding?**
> - **What is Correlation ID?**

## What is Sharding?

> [!info] Definition
> **Sharding** is splitting one logical dataset into **independent partitions (shards)**, each stored on a **different database node**, using a **shard key** that decides which shard a given record belongs to. Every shard has the same schema; the application (or a routing layer) knows how to find the shard.

```text
                     Orders (logical table)
   ┌──────────────┬──────────────┬──────────────┐
   │  Shard 1     │  Shard 2     │  Shard 3     │      shard key: customerId
   │  c001 … c999 │ c1000 … c1999│ c2000 … c2999│
   │  (node A)    │  (node B)    │  (node C)    │
   └──────────────┴──────────────┴──────────────┘
        writes split across nodes → no single node holds the whole table
```

| Strategy | How it routes | Trade-off |
| -------- | ------------- | --------- |
| **Range sharding** | Key ranges per shard (`c001–c999`) | Range scans are easy; hot ranges can skew |
| **Hash sharding** | `hash(key) % shardCount` | Even distribution; range queries scatter |
| **Directory / lookup** | A service maps key → shard | Flexible re-sharding; the directory becomes critical |

> [!warning] The hard parts
> - **Choosing the shard key** — a bad key creates one hot shard; changing it later means migrating all the data.
> - **Cross-shard queries and transactions** — joins across shards are no longer a `JOIN`; they become fan-out plus aggregation.
> - **Rebalancing** — adding a shard must move data without downtime.
> - **Sharding vs Database per Service** — these are different axes: *per service* is a boundary decision, *sharding* is a scale decision inside one service's store.

> [!tip] Sharding is not the first answer
> Exhaust indexing, query tuning, read replicas, caching ([[12 - Web API Service Concerns]]) and vertical scaling before sharding. Sharding buys write throughput and storage at the price of operational and query complexity — and it is **very** hard to undo.

## What is Correlation ID?

> [!info] Definition
> A **Correlation ID** is a unique identifier attached to a request when it enters the system, then **propagated to every downstream call, log line and event** it causes. It lets you reconstruct the full path of one logical operation across many services.

```text
  Client ──► API Gateway ──► OrderService ──► PaymentService ──► Bank (external)
   X-Correlation-ID: 8f3c…    (same header)     (same header)      (same header)

  All log lines carry correlationId=8f3c… → one search, one timeline
```

| Why it matters | What it enables |
| -------------- | --------------- |
| **Logging & diagnostics** | Filter by the ID and see every service's view of the request |
| **Debugging** | Follow a failing call chain hop by hop instead of guessing |
| **Support** | A user quotes one ID and you can find the exact request |
| **Audit** | One business action maps to one traceable identity |
| **Tracing** | The basis of distributed tracing (spans under one trace ID) |

> [!important] Generate once, propagate everywhere
> The ID must be created **at the edge** (if the caller sends one, reuse it) and forwarded to **every** outbound call, message and background job. A correlation ID that stops at the first service hop is just a local request ID.

> [!tip] In .NET
> ASP.NET Core exposes `HttpContext.TraceIdentifier`, and `System.Diagnostics.Activity` / OpenTelemetry propagate trace context (`traceparent`) automatically. The usual implementation is a middleware that reads `X-Correlation-ID`, creates one if missing, and pushes it into the logging scope — see the Http Client folder for the outbound half.

---

**Prev:** [[14 - Monolithic vs Microservice Deployment]] · **Index:** [[00 - Index]] · **Next:** [[16 - Service-Oriented Architecture]]

#microservices/observability
