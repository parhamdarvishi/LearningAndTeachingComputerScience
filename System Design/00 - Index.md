---
title: System Design — Index
tags:
  - system-design
  - index
created: 2026-11-15
---

> [!abstract] System Design — from the syllabus to the interview
> A complete, chapter-by-chapter reference of the **System Design** material: **foundations** (principles, styles, tiers, API styles), **protocols and HTTP**, the **building blocks** (databases, caching, load balancing, queues), **scale** (CAP, consensus, CDN, rate limiting), **operability and security**, **requirements** for two real scenarios, the **architecture foundations**, then the infrastructure vocabulary, **reliability and stability patterns**, **data** and finally **concurrency**.
>
> **53 notes + 1 appendix** · ordered exactly like the source material · every Persian passage rewritten in English.

---

# System Design — Index

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 1. Foundations · `01 – 08`

| # | Note |
| :-: | ---- |
| 01 | [[01 - System Design Syllabus]] |
| 02 | [[02 - Why System Design Matters]] |
| 03 | [[03 - Key Principles of System Design]] |
| 04 | [[04 - Architectural Styles - Monolith, Microservices, Serverless]] |
| 05 | [[05 - Client-Server and 3-Tier Architecture]] |
| 06 | [[06 - What is a Protocol]] |
| 07 | [[07 - HTTP - Overview and Status Codes]] |
| 08 | [[08 - Overview of API Styles]] |

## 🟦 2. Building Blocks · `09 – 12`

| # | Note |
| :-: | ---- |
| 09 | [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]] |
| 10 | [[10 - Caching - Redis, Memcached, When and Why]] |
| 11 | [[11 - Load Balancing and Reverse Proxies]] |
| 12 | [[12 - Message Queues and Event-Driven Systems]] |

## 🟩 3. Scale · `13 – 16`

| # | Note |
| :-: | ---- |
| 13 | [[13 - CAP Theorem and Consistency Models]] |
| 14 | [[14 - Distributed Systems Challenges]] |
| 15 | [[15 - CDNs and Edge Computing]] |
| 16 | [[16 - Rate Limiting, Throttling and Traffic Spikes]] |

## 🟨 4. Operability and Security · `17 – 20`

| # | Note |
| :-: | ---- |
| 17 | [[17 - Observability - Logging, Monitoring, Metrics and Tracing]] |
| 18 | [[18 - Security and Authentication at Scale]] |
| 19 | [[19 - Resiliency Patterns]] |
| 20 | [[20 - Cost vs Performance Trade-offs]] |

## 🟧 5. Requirements and Design Workflow · `21 – 27`

| # | Note |
| :-: | ---- |
| 21 | [[21 - Requirements Engineering - The Ride-Hailing Scenario]] |
| 22 | [[22 - Final Group Project]] |
| 23 | [[23 - What is System Design]] |
| 24 | [[24 - Requirements Engineering - The Crypto Exchange Scenario]] |
| 25 | [[25 - High-Level Design and Low-Level Design]] |
| 26 | [[26 - System Architecture Diagram]] |
| 27 | [[27 - Interview Questions Around System Design]] |

> [!info] Two scenarios, one method
> [[21 - Requirements Engineering - The Ride-Hailing Scenario]] — the ride-hailing teaching scenario (actors, trips, payments, support).
> [[24 - Requirements Engineering - The Crypto Exchange Scenario]] — the crypto exchange brief (mobile + web, KYC, pricing, spikes).

## ⬛ 6. Architecture Foundations · `28 – 31`

| # | Note |
| :-: | ---- |
| 28 | [[28 - Introduction to Architecture]] |
| 29 | [[29 - Architecture Characteristics]] |
| 30 | [[30 - Architecture Style]] |
| 31 | [[31 - Top 30 System Design Concepts]] |

## 🟫 7. Infrastructure · `32 – 35`

| # | Note |
| :-: | ---- |
| 32 | [[32 - What is a Server]] |
| 33 | [[33 - DNS]] |
| 34 | [[34 - Domain and Subdomain]] |
| 35 | [[35 - IP and Port]] |

## 🟦 8. Protocols and APIs, Revisited · `36 – 38`

| # | Note |
| :-: | ---- |
| 36 | [[36 - What is a Protocol]] |
| 37 | [[37 - HTTP - Revisited]] |
| 38 | [[38 - REST and RESTful APIs]] |

## 🟩 9. Performance and Scaling · `39 – 40`

| # | Note |
| :-: | ---- |
| 39 | [[39 - Latency and Throughput]] |
| 40 | [[40 - Scaling - Vertical and Horizontal]] |

## 🟨 10. Reliability · `41 – 42`

| # | Note |
| :-: | ---- |
| 41 | [[41 - RTO and RPO]] |
| 42 | [[42 - Software Process and Deployment Strategy]] |

## 🟥 11. Stability and Concurrency · `43 – 45`, `52 – 55`

| # | Note |
| :-: | ---- |
| 43 | [[43 - Cracks Propagate]] |
| 44 | [[44 - Half-Open Connections and Dead Connection Detection]] |
| 45 | [[45 - Reconciliation and the Reconciliation Loop]] |
| 52 | [[52 - Concurrency - The Last Item Problem]] |
| 53 | [[53 - Redis and the Single-Thread Question]] |
| 55 | [[55 - Distributed Lock]] |

## 🟧 12. Data · `46 – 49`

| # | Note |
| :-: | ---- |
| 46 | [[46 - Types of Data]] |
| 47 | [[47 - Batch Processing vs Stream Processing]] |
| 48 | [[48 - Vector Databases]] |
| 49 | [[49 - Blob Storage]] |

## 🟪 13. API and Integration · `50 – 51`

| # | Note |
| :-: | ---- |
| 50 | [[50 - API Gateways]] |
| 51 | [[51 - Idempotency]] |

## ⬛ Appendix

| # | Note |
| :-: | ---- |
| — | [[54 - Style Snippet]] *(optional CSS for this folder)* |
| — | [[System Design]] *(original source material)* |

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `section` property and a `#system-design/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] Styling
> See [[54 - Style Snippet]] for the optional `system-design-notes.css` snippet — it is installed at `.obsidian/snippets/` and adds the System Design colour palette, colour-coded callouts, card-style headings and a calmer code palette, scoped to this folder only.

> [!note] Translation policy
> The original file mixes English and Persian (and was partly written right-to-left, so some Persian lines arrived reversed and fragmented). In these notes **every Persian passage has been rewritten in English**; the English technical term is kept everywhere, including inside tables, diagrams and the running text.

> [!info] Related folders
> **[[00 - Index|Architecture]]** — styles, characteristics, style trade-offs, microservice design concerns.
> **[[00 - Index|Clean Architecture]]** — the layered core inside a service.
> **[[00 - Index|Domain Driven Design]]** — bounded contexts and aggregates behind service boundaries.
> **[[00 - Index|Microservice]]** — resilient inter-service communication.
> **[[00 - Index|Redis]]** — caching, locking and the single-thread question in depth.
> **[[00 - Index|Database]]** and **[[00 - Index|Entity Framework]]** — indexing, transactions, concurrency.
> **[[00 - Index|Docker]]** and **[[00 - Index|Virtualization]]** — deployment and isolation.
> **[[00 - Index|REST API with ASP.NET Core]]**, **[[00 - Index|GraphQl]]**, **[[00 - Index|ASP.net Core gRPC]]** — API implementations.

#system-design/index
