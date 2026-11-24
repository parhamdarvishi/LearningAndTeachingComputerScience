---
title: System Architecture Diagram
chapter: 26
section: Requirements
tags:
  - system-design
  - diagram
  - hld
created: 2026-11-15
---

> [!abstract] Chapter 25 — Requirements
> The material carries one **end-to-end architecture sketch**: two products (A and B) behind a shared backend, a **front-end**, **monitoring**, **logging**, and one service (**Service B**) talking to an external provider. This chapter redraws that sketch as a clean, readable diagram and explains each block.

# 26 — System Architecture Diagram

## The diagram

```text
                         ┌───────────────────────────────────────────────┐
                         │                  CLIENTS                      │
                         │      Product A (web)      Product B (mobile)  │
                         └───────────────┬───────────────┬───────────────┘
                                         │               │
                                         ▼               ▼
                         ┌───────────────────────────────────────────────┐
                         │              API GATEWAY / EDGE               │
                         │   TLS · auth · rate limit · routing · cache   │
                         └───────────────┬───────────────────────────────┘
                                         │
              ┌──────────────────────────┼──────────────────────────┐
              ▼                          ▼                          ▼
     ┌────────────────┐        ┌────────────────┐        ┌────────────────┐
     │  Product A     │        │  Product B     │        │  Shared        │
     │  service(s)    │        │  service(s)    │        │  services      │
     └───────┬────────┘        └───────┬────────┘        │  auth · billing│
             │                         │                 └───────┬────────┘
             │                         │   ┌────────────────────┘
             ▼                         ▼   ▼
     ┌────────────────┐        ┌────────────────┐        ┌────────────────┐
     │  data store A  │        │  data store B  │        │  Service B     │──► external
     └────────────────┘        └────────────────┘        │  (integration) │    provider
                                                          └────────────────┘
                                         │
              ┌──────────────────────────┴──────────────────────────┐
              ▼                                                     ▼
     ┌────────────────────┐                              ┌────────────────────┐
     │  LOGGING           │                              │  MONITORING        │
     │  (centralised)     │                              │  (metrics, alerts) │
     └────────────────────┘                              └────────────────────┘
```

## Reading the blocks

| Block | Responsibility |
| ----- | -------------- |
| **Product A / B (clients)** | Two delivery surfaces on top of **one** backend — the requirement "mobile and web" |
| **API gateway / edge** | one public entry point: TLS, authentication, rate limiting, routing, caching |
| **Product services** | business logic per product; keep them separate so one product's load does not sink the other |
| **Shared services** | identity, billing, notifications — capabilities both products need |
| **Service B (integration)** | the **anti-corruption layer** in front of the external provider: retries, timeouts, mapping, quota |
| **Data stores** | one per service/domain — no shared table as an integration contract |
| **Logging** | centralised, structured, correlated by trace id |
| **Monitoring** | metrics, dashboards, alerting, health checks |

> [!warning] The most common missing arrow
> **Monitoring and logging are usually drawn last and built last** — which is exactly why incidents take hours. Treat the observability path as a first-class component in the HLD.

> [!tip] How to present this diagram
> Walk the **happy path first** (client → gateway → service → data), then the **asynchronous path**, then the **failure path** (provider down, replica lag, cache miss storm). Three passes over the same picture is what separates a sketch from a design.

> [!info] Next
> The interview questions this diagram is meant to survive → [[27 - Interview Questions Around System Design]].

---

**Index:** [[00 - Index]] · **Prev:** [[25 - High-Level Design and Low-Level Design]] · **Next:** [[27 - Interview Questions Around System Design]]

#system-design/diagrams
