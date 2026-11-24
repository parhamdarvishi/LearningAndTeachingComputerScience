---
title: MassTransit
chapter: 13
section: Working with the Broker
tags:
  - rabbitmq
  - masstransit
  - dotnet
  - service-bus
  - transports
created: 2026-11-15
---

> [!abstract] Chapter 13 — What is MassTransit?
> A free, open-source **distributed application framework for .NET**. It hides the broker's plumbing behind a **code-first message contract**, and gives you the patterns you would otherwise write yourself — retry, circuit breaker, outbox.

# 13 — MassTransit

## The one-paragraph definition

> [!quote] From the source
> **MassTransit** is a free, open-source, distributed application framework for .NET applications. **It abstracts away the underlying logic required to work with message brokers such as RabbitMQ, making it easier to create message-based, loosely coupled applications.** It **uses a fanout exchange by default**.

```text
   your code                       MassTransit                     broker
   ─────────                       ───────────                     ──────
   Publish(new OrderCreated{…}) ──► serialise · route · retry  ──►  exchange (fanout)
   consumer class                ◄─ deserialise · dispatch · ack ◄─ queue  ──► consumer
```

> [!info] Why "fanout by default" matters
> Publishing an **event** should reach every subscriber, not one arbitrary queue. MassTransit's default topology gives you that behaviour automatically — the [[09 - Exchange Types|fanout exchange]] from note 09, created for you.

## Fundamental concepts and words

> [!quote] From the source
> - **Service Bus** — usually shortened to **Bus**: the type of application that handles the movement of messages.
> - **Transports** — the different types of message brokers MassTransit works with: RabbitMQ, InMemory, Azure Service Bus, and more.
> - **Message** — a contract, defined **code first** by creating a .NET class or interface.
> - **Command** — a message type used to tell a service to **do** something. Commands are **sent** to an endpoint (queue) and are named with a **verb–noun** sequence.
> - **Events** — a message type signifying that **something has happened**. Events are **published** to one or many consumers and are named with a **noun–verb (past tense)** sequence.

| Term | Meaning | Verb in code | Naming | Reaches |
| ---- | ------- | ------------ | ------ | ------- |
| **Bus** | the application that moves messages | — | — | — |
| **Transport** | the broker adapter (RabbitMQ, InMemory, Azure Service Bus, …) | — | — | — |
| **Message** | the contract — a .NET class or interface | — | — | — |
| **Command** | "please do this" | `Send` | `CreateOrder`, `CancelPayment` (verb–noun) | **one** endpoint |
| **Event** | "this happened" | `Publish` | `OrderCreated`, `PaymentCancelled` (noun–verb, past) | **all** subscribers |

```text
   COMMAND  — Send  —► one queue            EVENT  — Publish —► every subscriber

   api ──Send(CreateOrder)──► [ queue: create-order ]   auth ──Publish(UserLoggedIn)──┬─► audit queue
                                  ▲ one consumer                                        ├─► fraud queue
                                                                                       └─► analytics queue
```

> [!tip] Naming is a design tool
> If you cannot decide between `Send` and `Publish`, look at the name: **verb–noun → command → `Send`**; **noun–past-tense → event → `Publish`**. Getting this wrong is the usual cause of "two services received the same command".

> [!warning] A message is a contract, so treat it as one

## Why use MassTransit?

> [!quote] From the source
> 1. **By abstracting the underlying message-broker logic, we can work with multiple message brokers** — an **in-memory transport when working locally**, another transport such as **Azure Service Bus in production**.
> 2. When we work with a message-based architecture, **there are a lot of specific patterns we need to be aware of and implement, such as _retry_, _circuit breaker_ and _outbox_ — MassTransit handles all of this for us**.
> 3. Along with many other features such as **exception handling**, **distributed transactions** and **monitoring**.

| Benefit | What it replaces in your code |
| ------- | ----------------------------- |
| **Transport abstraction** | InMemory locally, RabbitMQ / Azure Service Bus in production, same handlers |
| **Retry** | hand-written loops around `BasicConsume` |
| **Circuit breaker** | custom state machines per dependency |
| **Outbox** | avoiding the "saved to DB but failed to publish" dual write |
| **Exception handling** | dead-letter / `_error` queues and error consumers |
| **Distributed transactions** | state machines and sagas |
| **Monitoring** | OpenTelemetry / metrics integration |

> [!info] The outbox is the important one
> Without it, `SaveChanges()` and `Publish()` are two separate writes to two systems — one can succeed while the other fails. The **outbox** stores the outgoing message in the same database transaction as the state change, then publishes it. See [[17 - Dead Letter Queue and DLX]] for what happens to messages that still fail.

## Packages

> [!quote] From the source
> - **MassTransit**
> - **MassTransit.AspNetCore** — only when we need DI
> - **MassTransit.RabbitMQ**

```bash
dotnet add package MassTransit
dotnet add package MassTransit.AspNetCore   # only when you need DI wiring
dotnet add package MassTransit.RabbitMQ     # the RabbitMQ transport
```

| Package | When you need it |
| ------- | ---------------- |
| `MassTransit` | always — the core bus, contracts and pipeline |
| `MassTransit.AspNetCore` | only when hosting in ASP.NET Core and using **dependency injection** |
| `MassTransit.RabbitMQ` | always, for this folder — the RabbitMQ transport |

> [!success] Recap
> MassTransit = **code-first contracts + transport abstraction + the patterns you would otherwise reimplement**. Commands go `Send` (one endpoint, verb–noun); events go `Publish` (all subscribers, noun–past). Default exchange type: **fanout**.

---

**Prev:** [[12 - Rabbit Client Package - Connections and Channels]] · **Index:** [[00 - Index]] · **Next:** [[14 - Filters and Middleware - Throttling]]

#rabbitmq/masstransit/overview

> Changing a property name in a published event breaks every subscriber at **runtime**, not at compile time. Version your contracts (additive changes only, or a new `V2` message type) — the compiler will not save you.
