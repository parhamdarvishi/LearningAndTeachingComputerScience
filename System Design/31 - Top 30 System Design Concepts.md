---
title: Top 30 System Design Concepts
chapter: 31
section: Architecture Foundations
tags:
  - system-design
  - checklist
  - concepts
created: 2026-11-15
---

> [!abstract] Chapter 30 — Architecture Foundations
> The material's own **TOP 30** list — the vocabulary you are expected to use fluently. Each entry here is a one-line definition plus a link to the chapter that expands it.

# 31 — Top 30 System Design Concepts

| # | Concept | In one line | Expanded in |
| :-: | ------- | ----------- | ----------- |
| 1 | **Client-Server Architecture** | clients request, servers answer | [[05 - Client-Server and 3-Tier Architecture]] |
| 2 | **IP Address** | the numeric address of a machine on a network | [[35 - IP and Port]] |
| 3 | **DNS** | translates names to IPs before any request | [[33 - DNS]] |
| 4 | **Proxy / Reverse Proxy** | an intermediary on behalf of the client / the servers | [[11 - Load Balancing and Reverse Proxies]] |
| 5 | **Latency** | time for one round trip | [[39 - Latency and Throughput]] |
| 6 | **HTTP / HTTPS** | the web protocol, and its TLS-protected form | [[07 - HTTP - Overview and Status Codes]] |
| 7 | **APIs** | the contract between provider and consumer | [[08 - Overview of API Styles]] |
| 8 | **REST API** | resources + HTTP verbs, stateless | [[38 - REST and RESTful APIs]] |
| 9 | **GraphQL** | one endpoint, client-shaped queries | [[08 - Overview of API Styles]] |
| 10 | **Databases** | the durable state of the system | [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]] |
| 11 | **SQL vs. NoSQL** | joins & ACID vs. horizontal scale & flexible shape | [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]] |
| 12 | **Vertical Scaling** | a bigger machine (scale up) | [[40 - Scaling - Vertical and Horizontal]] |
| 13 | **Horizontal Scaling** | more machines (scale out) | [[40 - Scaling - Vertical and Horizontal]] |
| 14 | **Load Balancers** | distribute requests, remove dead nodes | [[11 - Load Balancing and Reverse Proxies]] |
| 15 | **Database Indexing** | a sorted structure that avoids full scans | [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]] |
| 16 | **Replication** | copies for reads and failover | [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]] |
| 17 | **Sharding** | splitting data across nodes | [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]] |
| 18 | **Vertical Partitioning** | splitting columns / tables by access pattern | [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]] |
| 19 | **Caching** | serving from memory instead of the source | [[10 - Caching - Redis, Memcached, When and Why]] |
| 20 | **Denormalization** | duplicating data for read speed | [[09 - Databases - SQL vs NoSQL, Sharding, Replication and Partitioning]] |
| 21 | **CAP Theorem** | C, A, P — pick two under a partition | [[13 - CAP Theorem and Consistency Models]] |
| 22 | **Blob Storage** | object storage for files, images, video | [[49 - Blob Storage]] |
| 23 | **CDN** | cache and serve content close to users | [[15 - CDNs and Edge Computing]] |
| 24 | **WebSockets** | long-lived, bidirectional channel | [[08 - Overview of API Styles]] |
| 25 | **Webhooks** | HTTP callbacks for event notification | [[08 - Overview of API Styles]] |
| 26 | **Microservices** | small independent deployable services | [[04 - Architectural Styles - Monolith, Microservices, Serverless]] |
| 27 | **Message Queues** | asynchronous, decoupled work distribution | [[12 - Message Queues and Event-Driven Systems]] |
| 28 | **Rate Limiting** | cap the request rate per caller | [[16 - Rate Limiting, Throttling and Traffic Spikes]] |
| 29 | **API Gateways** | the single entry point for all APIs | [[50 - API Gateways]] |
| 30 | **Idempotency** | the same request twice has the same effect | [[51 - Idempotency]] |

> [!tip] How to use this list
> Pick three concepts per day and explain each **out loud for one minute**, including one **failure mode** and one **mitigation**. Fluency is built by speaking, not by reading.

> [!info] Next
> The first component every design has → [[32 - What is a Server]].

---

**Index:** [[00 - Index]] · **Prev:** [[30 - Architecture Style]] · **Next:** [[32 - What is a Server]]

#system-design/concepts
