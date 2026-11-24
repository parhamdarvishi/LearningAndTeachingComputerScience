---
title: API Use Cases (Part 2)
chapter: 5
section: Fundamentals
tags:
  - rest-api
  - aspnet-core
  - use-cases
  - soap
  - grpc
created: 2026-11-14
---

> [!abstract] Chapter 05 — Fundamentals
> When **SOAP** and **gRPC** are the right tool instead of REST.

# 05 — API Use Cases — Part 2

## 🟣 SOAP (Simple Object Access Protocol)

> A protocol for exchanging structured information in web services, using **XML**.

**Use it for:**

- Web services that require **high security** and **transactional reliability**.
- **Enterprise-level** services where **ACID compliance** and robustness are mandatory.

> [!warning] SOAP is not dead
> Banking, insurance and government integrations still rely on SOAP because of **WS-Security**, **WS-AtomicTransaction** and a strict, machine-readable contract (WSDL).

## 🟣 gRPC (gRPC Remote Procedure Calls)

> A high-performance, open-source universal RPC framework developed by **Google**.

**Use it for:**

- **Microservices** architectures where efficient communication between services is crucial.
- **Streaming** data between clients and servers in real-time applications.

## Contract-first comparison

| Concern | SOAP | gRPC |
| ------- | ---- | ---- |
| Contract | WSDL (XML) | `.proto` file |
| Payload | XML (verbose) | Protocol Buffers (compact binary) |
| Transport | HTTP (usually) | HTTP/2 (required) |
| Browser support | Yes | Limited (needs gRPC-Web) |
| Streaming | Not native | Unary, server, client and bidirectional |

---

**Prev:** [[04 - API Use Cases (Part 1)]] · **Next:** [[06 - API Use Cases (Part 3)]]

#rest-api/use-cases
