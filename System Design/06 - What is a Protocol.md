---
title: What is a Protocol
chapter: 6
section: Protocols and HTTP
tags:
  - system-design
  - protocols
  - networking
created: 2026-11-15
---

> [!abstract] Chapter 6 — Protocols and HTTP
> A **protocol** is a set of rules that defines how data is exchanged between systems, devices or software. It makes communication **standardised and predictable**, so independent systems can work together. Think of it as the **language** two devices agree to speak.

# 6 — What is a Protocol

> [!quote] Definition
> A **protocol** refers to a set of **rules or standards** that define how data or information is exchanged between systems, devices, or software. It ensures that communication happens in a **standardised, predictable way**, enabling different systems to work together efficiently.
>
> Think of a protocol as a **language** that two devices agree to use, so they can understand each other and exchange information correctly.

## The four families

| Family | Purpose | Examples |
| ------ | ------- | -------- |
| **1. Networking protocols** | Govern communication over a network; ensure data reaches the right destination correctly | **HTTP** (web browsing), **FTP** (file transfer), **TCP/IP** (the foundation of the internet) |
| **2. Communication protocols** | Allow devices or systems to exchange information in a structured way — format, timing and sequence of messages | **Bluetooth** (short-range wireless), **Wi-Fi** (wireless networking) |
| **3. Security protocols** | Ensure secure communication, usually by encrypting the data to prevent unauthorised access | **SSL/TLS** (secures the internet), **IPSec** (security at the network layer) |
| **4. Application protocols** | Used by software applications to talk to one another | **SMTP** (sending email), **POP3** (retrieving email) |

> [!info] Why the distinction matters
> The same word *"protocol"* is used at four different layers. A design question such as *“which protocol do we use?”* is meaningless until you say **which layer** you mean: transport (TCP), security (TLS), application (HTTP) or messaging (AMQP/MQTT).

## Protocol stack in a typical web request

```text
  application   HTTP / HTTPS / WebSocket / gRPC        ← what the request means
  ─────────────────────────────────────────────────
  security      TLS 1.2 / 1.3                          ← confidentiality, integrity
  ─────────────────────────────────────────────────
  transport     TCP (reliable, ordered) / UDP (fast)   ← delivery guarantees
  ─────────────────────────────────────────────────
  network       IP                                      ← addressing & routing
  ─────────────────────────────────────────────────
  link          Ethernet / Wi-Fi                        ← the wire
```

> [!tip] Reading the stack
> Each layer solves **one** problem and assumes the layer below did its job. That is why *“HTTP is stateless”* and *“TCP is reliable”* can both be true at the same time without contradicting each other.

## Protocols that appear in system design

| Protocol | Role in a design |
| -------- | ---------------- |
| **HTTP/HTTPS** | Client ↔ service, request/response, cacheable |
| **HTTP/2** | Multiplexed streams over one connection; the transport for gRPC |
| **WebSocket** | Bidirectional, long-lived channel (chat, live updates) |
| **SSE** | Server → client stream over plain HTTP |
| **gRPC** | Typed, binary RPC over HTTP/2 for service-to-service |
| **AMQP / MQTT** | Messaging between services and devices |
| **SMTP / POP3 / IMAP** | Email delivery |
| **DNS** | Name resolution before any of the above can happen |

> [!info] Next
> The protocol that carries almost every system-design interview → [[07 - HTTP - Overview and Status Codes]].

---

**Index:** [[00 - Index]] · **Prev:** [[05 - Client-Server and 3-Tier Architecture]] · **Next:** [[07 - HTTP - Overview and Status Codes]]

#system-design/protocols
