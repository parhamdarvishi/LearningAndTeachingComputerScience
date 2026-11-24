---
title: What is RabbitMQ and AMQP
chapter: 3
section: RabbitMQ & AMQP
tags:
  - rabbitmq
  - amqp
  - broker
  - protocol
  - interoperability
created: 2026-11-15
---

> [!abstract] Chapter 03 — What is it, and what is AMQP?
> **RabbitMQ** is an **AMQP** message broker — the most popular open-source, cross-platform one. **AMQP** is the open, wire-level protocol that makes "a .NET publisher, a Node.js consumer" possible.

# 03 — What is RabbitMQ and AMQP

## What is RabbitMQ?

> [!quote] From the source
> **RabbitMQ** is an **AMQP** messaging broker and it is the most popular open source and cross-platform message broker. RabbitMQ is also a way to exchange data between different platform applications — a message sent from a **.NET** application can be read by a **Node.js** application or a **Java** application.

```text
   .NET publisher        Node.js consumer        Java consumer
        │                       ▲                      ▲
        ▼                       │                      │
   ┌─────────────────────────────────────────────────────────┐
   │        RabbitMQ broker   (speaks AMQP on the wire)     │
   └─────────────────────────────────────────────────────────┘
        protocol is the contract — runtime is irrelevant
```

| Term | Meaning here |
| ---- | ------------ |
| **message broker** | a process that accepts, stores and forwards messages between applications |
| **AMQP** | the open **application-layer wire protocol** the broker speaks |
| **cross-platform** | runs on Linux, Windows and in containers; clients exist for most languages |
| **exchange** | the routing component a publisher writes to (never a queue directly) |

> [!info] The name that matters
> RabbitMQ is an *implementation*; AMQP is the *contract*. Swapping the implementation should be possible without rewriting producers and consumers — the opposite of the [[02 - History of Messaging Systems|vendor lock-in]] era.

## What is AMQP?

> [!quote] From the source
> The **Advanced Message Queuing Protocol (AMQP)** is an open standard application-layer protocol for message-oriented middleware. Its features are **message orientation**, queuing, routing (including point-to-point and publish-and-subscribe), reliability and security.

| Feature | What it gives you |
| ------- | ----------------- |
| **Message orientation** | the unit of work is a message, not a method call |
| **Queuing** | messages wait for a consumer, they are not lost if it is busy |
| **Routing** | point-to-point *and* publish-and-subscribe, chose per exchange |
| **Reliability** | acknowledgements, publisher confirms, durable queues |
| **Security** | authentication and (optionally) TLS on the connection |

## AMQP's design goals

> [!quote] From the source
> AMQP was designed with the following main characteristics as goals:

- **Security**
- **Reliability**
- **Interoperability** — the ability of different systems to work together
- **Standard**
- **Open**

> [!tip] Why "interoperability" is listed separately from "standard"
> A standard that only one vendor implements is just a brochure. AMQP is specified at the **byte level**, so a Python client and a C# client are interchangeable against the same broker — that is interoperability, and it is what JMS never delivered ([[02 - History of Messaging Systems]]).

> [!warning] AMQP is the protocol, not the payload
> RabbitMQ does not look inside your message. Two AMQP peers can still disagree about the JSON schema, the field names or the version. **Message format is your contract** — which is exactly why MassTransit formalises it in code ([[13 - MassTransit]]).

> [!success] Recap
> - RabbitMQ = broker; AMQP = the open wire protocol it speaks.
> - Goals: security, reliability, interoperability, standard, open.
> - The broker guarantees *transport*, never *meaning* — the message contract is yours.

---

**Prev:** [[02 - History of Messaging Systems]] · **Index:** [[00 - Index]] · **Next:** [[04 - Kafka vs RabbitMQ]]

#rabbitmq/amqp/what-is
