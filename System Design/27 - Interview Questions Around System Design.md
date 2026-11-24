---
title: Interview Questions Around System Design
chapter: 27
section: Requirements
tags:
  - system-design
  - interview
  - questions
created: 2026-11-15
---

> [!abstract] Chapter 26 — Requirements
> The material carries a set of **"what would break?"** prompts — WhatsApp, Instagram, Netflix, Uber, Amazon, Twitter, online exams, Google Maps, Spotify offline mode — and then the **objectives of system design** they are all aimed at. Use them as warm-up drills: each one forces you to name a **bottleneck** and a **technique**.

# 27 — Interview Questions Around System Design

## The drill questions

| Scenario | The real question underneath |
| -------- | ---------------------------- |
| **Messenger challenge** — WhatsApp gets **1 billion *new users in a week***. What breaks first, and how do you fix it? | write amplification, connection count, presence fan-out, storage |
| **Application scale-up** — make Instagram's **infinite scroll** never run out of posts without overloading servers | pagination / cursors, feed fan-out, cache hot pages |
| **Application at 8 PM** — everyone presses play at the same moment. What happens to Netflix's servers? | regional pre-positioning, CDN, capacity planning, admission control |
| **Uber in your city** — match drivers and passengers **within seconds** at peak | geospatial index, matching, consistent assignment |
| **Amazon shopping cart** — two people buy the **last item** at the exact same time | optimistic locking, atomic decrement, idempotency |
| **Twitter trending topics** — track trending hashtags **globally in real time** without slowing down tweets | streaming aggregation, sketches, separate read path |
| **Online exams** — 1 million students start at once; prevent cheating **and** crashes | admission control, session isolation, load shedding |
| **Google Maps traffic** — how does it know a street is jammed **in real time**? | location ingestion, stream processing, aggregation, freshness |
| **Spotify offline mode** — listen to playlists without internet | local-first storage, sync, DRM, reconciliation |

> [!tip] How to answer any of them
> 1. **Clarify** — scale, read/write ratio, freshness, consistency requirement.
> 2. **Estimate** — requests/s, storage/day, connection count.
> 3. **Draw** — client → edge → services → stores, plus the async path.
> 4. **Name the bottleneck** — the first thing that breaks.
> 5. **Fix it** — cache, shard, queue, replica, CDN; and say what each one costs.

## Objectives of system design

> [!info] What the answer should optimise
> - **Practicality** — it can be built and operated.
> - **Efficiency** — no wasted work.
> - **Accuracy** — correct data.
> - **Reliability** — it keeps working.
> - **Scalability** — it survives growth.
> - **Optimization** — effort goes to the hot path.

```text
              ┌──────────── Objectives of System Design ────────────┐
              │                                                     │
      Practicality ── Accuracy ── Reliability ── Scalability ── Optimization
              │                                                     │
              └────────────────────── Efficiency ───────────────────┘
```

## Question set — availability, faults, scale

> [!question] How would you design a system that supports high availability?
> High availability is achieved through **redundancy and fault tolerance**:
> - **Load balancers** to distribute traffic across multiple servers.
> - **Replication** of data across regions or availability zones.
> - **Failover** mechanisms to switch to backup servers during downtime.
> - Databases with high-availability features, such as **SQL Server Always On** or **Cassandra**.

> [!question] How do you approach designing a fault-tolerant system?
> Through **redundancy** and **graceful degradation**. Components should have backup systems, and the system should **detect and handle failures automatically**. **Circuit breakers, retries and fallbacks** keep it operational when some components fail.

> [!question] How do you ensure a system is reliable and stable?
> **Stress tests**, **health checks** and **redundant deployments**. Monitoring tools track **uptime, latency and error rates** to detect issues early.

> [!question] How do you design a system for fault isolation?
> Use **microservices or isolated modules** so that a failure in one part does not propagate. **Circuit breakers, retries and separate deployment units** also isolate faults.

> [!question] How would you design a distributed system to handle millions of requests per second?
> - **Horizontal scaling** with load balancing.
> - **Distributed or sharded** databases.
> - **Caching** (Redis) and a **CDN** for static content.
> - **Asynchronous processing** so the request thread is never blocked.

> [!question] How would you design a high-performance cache for a large-scale system?
> A **distributed cache** (Redis, Memcached) for frequently accessed data, which removes load from the database by serving from memory. **Invalidation** matters as much as storage: **TTL** and eviction policies (**LRU, LFU**).

## Question set — communication, consistency, tenancy

> [!question] How do you handle inter-service communication in microservices?
> - **Synchronous** HTTP/REST or **gRPC** for real-time communication.
> - **Asynchronous** messaging with brokers (RabbitMQ, Kafka).
> - **Event-driven** communication for decoupled services.
>
> Each approach trades **latency, complexity and fault tolerance**.

> [!question] How do you design a system for data consistency across distributed databases?
> - **2PC (Two-Phase Commit)** for strong consistency.
> - **Eventual consistency** with conflict resolution and **quorum reads/writes**.
> - Databases with built-in distributed consistency models (Cassandra, Cosmos DB).

> [!question] How do you design a multi-tenant system? What are the key considerations?
> Multiple clients (tenants) share the same infrastructure while their data stays isolated:
> - **Tenant isolation** — separate databases vs. a shared database with tenant ids.
> - **Security** of tenant data.
> - **Customisability** per tenant without affecting others.

## Question set — architecture vocabulary

> [!question] What is an N-tier architecture, and how does it differ from a layered architecture?
> **N-tier** is a layered architecture whose layers (presentation, business, data) are **physically separated**, often on different machines (tiers). **Layered** architecture is **logical** separation, without requiring physical separation.

> [!question] What is the difference between a component and a module?
> A **component** is a smaller, self-contained part of the system responsible for specific functionality (a class or a method). A **module** is a **collection of related components** that together provide a broader functionality or service — modules are the larger organisational units.

> [!question] What are the key components in a three-tier architecture?
> - **Presentation layer** — the user interface / front end.
> - **Business logic layer** — the core functionality and logic.
> - **Data access layer** — interactions with the database or data source.

> [!info] Next
> The `-ilities` these answers keep referring to → [[29 - Architecture Characteristics]].

---

**Index:** [[00 - Index]] · **Prev:** [[26 - System Architecture Diagram]] · **Next:** [[28 - Introduction to Architecture]]

#system-design/interview
