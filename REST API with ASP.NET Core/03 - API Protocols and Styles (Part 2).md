---
title: API Protocols and Styles (Part 2)
chapter: 3
section: Fundamentals
tags:
  - rest-api
  - aspnet-core
  - protocols
  - api-design
created: 2026-11-14
---

> [!abstract] Chapter 03 — Fundamentals
> The second half of the API style list: **event-driven**, **real-time**, **RPC** and **messaging** protocols.

# 03 — API Protocols (or API Styles) — Part 2

| # | Style | One-line intuition |
| :-: | ----- | ------------------ |
| 6 | **Event-Driven Architecture (EDA)** | Systems communicate through events, which keeps them loosely coupled and scalable. |
| 7 | **WebSockets** | Real-time chat or collaborative editing — two-way communication between client and server over one connection. |
| 8 | **Simple Object Access Protocol (SOAP)** | A set of structured rules for communication; reliable and secure for specific scenarios. |
| 9 | **gRPC (Remote Procedure Calls)** | High-performance and efficient; uses **Protocol Buffers** for faster service-to-service communication. |
| 10 | **Message Queuing Telemetry Transport (MQTT)** | Lightweight protocol that excels with IoT devices and low-latency communication. |
| 11 | **Advanced Message Queuing Protocol (AMQP)** | Versatile and feature-rich; ideal for scalable and robust messaging systems. |

## Quick comparison

| Style | Direction | Payload format | Best fit |
| ----- | --------- | -------------- | -------- |
| **EDA** | Event → subscriber | Varies | Decoupled microservices |
| **WebSockets** | Bidirectional (full-duplex) | Frames (text/binary) | Chat, live collaboration |
| **SOAP** | Request/Response | XML | Enterprise, ACID, WS-Security |
| **gRPC** | Unary / streaming | Protocol Buffers (binary) | High-throughput internal services |
| **MQTT** | Pub/Sub | Binary, tiny packets | IoT, constrained networks |
| **AMQP** | Pub/Sub + queues | Binary | Enterprise messaging brokers |

---

**Prev:** [[02 - API Protocols and Styles (Part 1)]] · **Next:** [[04 - API Use Cases (Part 1)]]

#rest-api/protocols
