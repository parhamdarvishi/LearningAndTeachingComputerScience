---
title: Design Patterns Catalog
chapter: 2
section: Foundations
tags:
  - microservices
  - foundations
  - patterns
created: 2026-11-15
---

> [!abstract] Chapter 02 — Foundations
> The whole microservices vocabulary on one page: **five families of patterns**, each answering a different question — *how do I split it*, *how do the pieces talk*, *where does the data live*, *how do I see what is happening*, *what does every service need anyway*.

# 02 — Design Patterns Catalog

## The map

```text
                        Design Patterns for Microservices
                                     │
   ┌──────────────┬─────────────────┼──────────────────┬──────────────────┐
   │              │                 │                  │                  │
Decomposition   Integration      Database         Observability     Cross-Cutting
  Patterns        Patterns        Patterns           Patterns     Concern Patterns
   │              │                 │                  │                  │
• Decompose by   • API Gateway     • Database per     • Log Aggregation  • External
  Business         Pattern           Service          • Performance        Configuration
  Capability     • Service         • Database           Metrics
• Decompose by     Aggregation       Shared (anti-    • Distributed
  Subdomain        Pattern           pattern)           Tracing
• Decompose      • Proxy Pattern   • Event Sourcing   • Health Check
  Transactions   • Gateway                              Pattern
  by Strangler     Routing
  Pattern        • Chained
                   Pattern
                 • Client-side
                   Composition
                   Pattern
```

## The five families

| Family | Question it answers | Patterns |
| ------ | ------------------- | -------- |
| **Decomposition** | How do I cut the monolith into the right pieces? | Decompose by Business Capability · Decompose by Subdomain · Decompose Transactions by Strangler Pattern |
| **Integration** | How do the pieces talk, and how does the client reach them? | API Gateway · Service Aggregation · Proxy · Gateway Routing · Chained · Client-side Composition |
| **Database** | Who owns the data? | Database per Service · Database Shared *(anti-pattern)* · Event Sourcing |
| **Observability** | How do I know what is happening across many processes? | Log Aggregation · Performance Metrics · Distributed Tracing · Health Check |
| **Cross-Cutting Concern** | What must every service get right before it is production-ready? | External Configuration · Circuit Breaker · Blue-Green Deployment |

## Where each pattern lives in these notes

| Pattern | Note |
| ------- | ---- |
| Decompose by Business Capability | [[04 - Decompose by Business Capability]] |
| Decompose by Subdomain | [[03 - Decomposition Pattern]] *(see also the DDD folder)* |
| Strangler / Decompose Transactions | [[05 - Strangler Pattern]] |
| Database per Service · Event Sourcing · Shared database | [[13 - Data Integration]] |
| Circuit Breaker | [[07 - Circuit Breaker]] |
| Bulkhead *(a sibling of Circuit Breaker)* | [[06 - Bulkhead Pattern]] |
| Sidecar | [[08 - Sidecar Pattern]] |
| External Configuration · Health Check · Metrics · Tracing | [[12 - Web API Service Concerns]] |
| API Gateway / Aggregation / Routing / Proxy | [[17 - Inter-Service Communication]] |
| Sharding *(data scaling, not a pattern in the map)* | [[15 - Sharding and Correlation ID]] |

> [!tip] The mental model
> **Decomposition** is *design time*, **Integration / Database / Observability** are *run time*, and **Cross-cutting concerns** are the *non-functional* price of admission. A microservice that ignores the last column is a demo, not a service.

> [!warning] The catalog is not a checklist
> You do not "choose" a pattern from the map because it exists. Each pattern answers a **specific force** — if the force is not present in your system (for example, one shared reporting database is genuinely fine), applying the pattern adds cost with no benefit.

---

**Prev:** [[01 - What is a Microservice]] · **Index:** [[00 - Index]] · **Next:** [[03 - Decomposition Pattern]]

#microservices/patterns
