---
title: Inter-Service Communication
chapter: 17
section: Deployment & Distributed Concerns
tags:
  - microservices
  - communication
  - messaging
created: 2026-11-15
---

> [!abstract] Chapter 17 — Deployment & Distributed Concerns
> Three ways services talk: **synchronous**, **asynchronous** and **event-driven**. Each one trades **latency**, **complexity** and **fault tolerance** against the others.

# 17 — Inter-Service Communication

## The question

> [!question] How do you handle inter-service communication in microservices?
> Once an application is a set of processes, every "method call" is now a network call — with latency, partial failure and no shared transaction.

## The three approaches

> [!info] Options
> Inter-service communication can be handled using:
> - **Synchronous HTTP/REST or gRPC** for real-time communication
> - **Asynchronous communication** using message brokers (e.g., RabbitMQ, Kafka)
> - **Event-driven communication** for decoupled services
>
> Each approach has trade-offs in terms of **latency**, **complexity** and **fault tolerance**.

| Approach | Shape | Latency | Coupling | Fault tolerance | Good for |
| -------- | ----- | ------- | -------- | --------------- | -------- |
| **Sync HTTP/REST** | Request / response | Predictable, but additive | Temporal + contract | Low — caller waits, failures propagate | CRUD, queries, simple integrations |
| **Sync gRPC** | Request / response, binary | **Lowest** (HTTP/2, protobuf, streaming) | Temporal + contract (strongly typed) | Same as HTTP, but failures are explicit | High-throughput internal calls, streaming |
| **Async messaging** (RabbitMQ, Kafka) | Queue / topic, publish → consume | Decoupled from producer | Lower — broker in the middle | High — broker buffers, consumers retry | Work queues, background jobs, spikes |
| **Event-driven** | Event published, many subscribers | Decoupled | **Lowest** — publisher does not know consumers | High — but **eventually consistent** | Notifications, integration, audit, sagas |

```text
  Synchronous                         Asynchronous / Event-driven
  ────────────                        ───────────────────────────
  A ──request──► B                    A ──OrderPlaced──► [ Broker ] ──► B
  A ◄─response── B                                                  └─► C
  A waits, A knows B                  A knows nothing about B or C
  B down ⇒ A fails (unless guarded)    B down ⇒ A unaffected; B catches up later
```

## Choosing between them

> [!important] Rules of thumb
> - **Read / query, and the user is waiting** → synchronous (REST, or gRPC when it is internal and hot).
> - **Notification, fan-out, long-running work, spikes** → asynchronous.
> - **A business fact that several services care about** → event.
> - **A business transaction across services** → neither; use a **saga** with compensation (see [[13 - Data Integration]]).

> [!warning] Synchronous chains are availability chains
> If A calls B and B calls C, then A's availability is the **product** of all three. Ten hops at 99.9 % each gives roughly 99 % — the classic distributed-systems trap. Break chains with async where the business allows it, and guard the rest with timeouts, retries and breakers ([[11 - Fail Fast]], [[07 - Circuit Breaker]]).

> [!tip] The contract is the service
> Whatever transport you choose, the **contract** (DTOs, error shapes, versioning) is what other teams depend on. Treat it as a published API: version it, document it with OpenAPI/protobuf, and never let an internal type leak into it — see [[12 - Web API Service Concerns]].

---

**Prev:** [[16 - Service-Oriented Architecture]] · **Index:** [[00 - Index]] · **Next:** [[18 - Style Snippet]]

#microservices/communication
