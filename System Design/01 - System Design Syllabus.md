---
title: System Design Syllabus
chapter: 1
section: Foundations
tags:
  - system-design
  - foundations
  - syllabus
created: 2026-11-15
---

> [!abstract] Chapter 1 — Foundations
> The course is a **five-session curriculum**: *Foundations of System Design*, *Building Blocks*, *Scale*, *Observability / Security / Resiliency*, and a **final group project** (design a Spotify / Netflix / Uber-like system). This note keeps the complete syllabus — session by session, every sub-topic in the original order — plus the two reference links from the source.

# 1 — System Design Syllabus

## Sessions at a glance

| # | Session | Core idea | Detail |
| :-: | ------- | --------- | ------ |
| 1 | **Foundations** | Why design matters, the `-ilities`, styles, tiers, API styles | [[02 - Why System Design Matters]] → [[08 - Overview of API Styles]] |
| 2 | **Building Blocks** | Databases, caching, load balancing, message queues | [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]] → [[12 - Message Queues and Event-Driven Systems]] |
| 3 | **Scale** | CAP, consistency, consensus, CDN, rate limiting | [[13 - CAP Theorem and Consistency Models]] → [[16 - Rate Limiting, Throttling and Traffic Spikes]] |
| 4 | **Operability & Security** | Observability, auth at scale, resiliency, cost | [[17 - Observability - Logging, Monitoring, Metrics and Tracing]] → [[20 - Cost vs Performance Trade-offs]] |
| 5 | **Final project** | Design Spotify / Netflix / Uber-like systems | [[22 - Final Group Project]] |

> [!info] How to read this vault
> The syllabus in this note is a **map**, not the content. Every bullet below is expanded into a dedicated chapter — the links in the table point at the expanded version.

## Session 1 — Foundations of System Design

| # | Topic | Expanded in |
| :-: | ----- | ----------- |
| a | Why system design matters in software engineering | [[02 - Why System Design Matters]] |
| b | Key principles: scalability, availability, reliability, maintainability, fault tolerance | [[03 - Key Principles of System Design]] |
| c | Architectural styles: monolith vs. microservices vs. serverless | [[04 - Architectural Styles - Monolith, Microservices, Serverless]] |
| d | Client-server & 3-tier architecture basics | [[05 - Client-Server and 3-Tier Architecture]] |
| e | API styles | [[08 - Overview of API Styles]] |

## Session 2 — Building Blocks

| # | Topic | Expanded in |
| :-: | ----- | ----------- |
| a | Databases: SQL vs. NoSQL, sharding, replication, partitioning | [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]] |
| b | Caching: Redis, Memcached, when and why | [[10 - Caching - Redis, Memcached, When and Why]] |
| c | Load balancing & reverse proxies | [[11 - Load Balancing and Reverse Proxies]] |
| d | Message queues & event-driven systems (Kafka, RabbitMQ, …) | [[12 - Message Queues and Event-Driven Systems]] |

## Session 3 — Scale

| # | Topic | Expanded in |
| :-: | ----- | ----------- |
| a | CAP theorem, consistency models (strong vs eventual) | [[13 - CAP Theorem and Consistency Models]] |
| b | Distributed systems challenges: leader election, consensus, replication lag | [[14 - Distributed Systems Challenges]] |
| c | CDNs and edge computing (serving content globally) | [[15 - CDNs and Edge Computing]] |
| d | Rate limiting, throttling, and handling traffic spikes | [[16 - Rate Limiting, Throttling and Traffic Spikes]] |

## Session 4 — Operability, Security, Resiliency

| # | Topic | Expanded in |
| :-: | ----- | ----------- |
| a | Observability: logging, monitoring, metrics, tracing (Grafana, Prometheus, ELK) | [[17 - Observability - Logging, Monitoring, Metrics and Tracing]] |
| b | Security & authentication at scale (OAuth, JWT, API keys) | [[18 - Security and Authentication at Scale]] |
| c | Resiliency patterns: circuit breaker, retries, fallback | [[19 - Resiliency Patterns]] |
| d | Cost vs performance trade-offs in design | [[20 - Cost vs Performance Trade-offs]] |

## Session 5 — Final group project

> [!example] Deliverable
> **Design a Spotify / Netflix / Uber-like system.**
>
> - Teams present **design diagrams**.
> - **Peer feedback** and open discussion afterwards.

The grading checklist, a suggested design sequence and the questions the panel will ask are in [[22 - Final Group Project]].

## References

> [!quote] Source links from the original document
> - `https://www.linkedin.com/posts/systemdesign-one_if-youre-serious-about-system-design-in-share-7452333279862472704-Ib_6/`
> - `https://www.linkedin.com/feed/update/urn:li:activity:7424305668846899200/`

> [!tip] Recommended structure of a session
> 1. **Theory** — the definition and the mental model. 2. **Numbers** — latency, throughput, storage. 3. **Trade-off** — what you give up. 4. **Real system** — how a known product does it.

> [!info] Vault conventions
> - Every chapter has **Prev / Index / Next** links.
> - Every chapter carries a `section` property and a `#system-design/...` tag.
> - All colour and typography is documented in [[54 - Style Snippet]].

---

**Index:** [[00 - Index]] · **Next:** [[02 - Why System Design Matters]]

#system-design/foundations
