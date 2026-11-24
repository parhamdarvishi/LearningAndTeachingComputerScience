---
title: Domain Events
chapter: 42
section: Events and Services
tags:
  - ddd
  - domain-event
  - integration-event
created: 2026-11-14
---

> [!abstract] Chapter 42 — Events and Services
> A **Domain Event** is a first-class part of the model: a representation of **something that happened** in the domain, named in the past tense.

# 42 — Domain Events

## The definition

> [!quote] Eric Evans
> *A **domain event** is a **full-fledged part of the domain model**, a **representation of something that happened in the domain**. Ignore irrelevant domain activity while making explicit the events that the domain experts want to track or be notified of, or which are associated with **state changes** in the other model objects.*

Three phrases matter:

| Phrase | Meaning |
| ------ | ------- |
| **Full-fledged part of the model** | Not a technical side channel — it is a domain concept with a name from the UL |
| **Something that happened** | Always **past tense**: `OrderConfirmed`, not `ConfirmOrder` |
| **The experts want to track it** | If the business does not care, it is not a domain event |

## Naming

| ✅ Past tense | ❌ Imperative |
| ------------- | ------------- |
| `OrderPlaced` | `PlaceOrder` |
| `PaymentReceived` | `ReceivePayment` |
| `ShipmentDispatched` | `DispatchShipment` |

> [!tip] The naming test
> A domain expert should be able to read the event name and say *"yes, that is a thing that happens in our business"*. If they say *"what?"*, the event is either technical or mis-named.

## What goes inside

```csharp
public sealed record OrderConfirmed(
    OrderId OrderId,
    CustomerId CustomerId,      // reference by Id ([[41 - Golden Rules]])
    Money Total,
    DateTimeOffset OccurredAt);
```

| Include | Exclude |
| ------- | ------- |
| The aggregate **Id** | The whole aggregate |
| The **facts** the business needs | Internal collections |
| A **timestamp** | Behaviour / methods |
| A stable **event Id** (idempotency) | Infrastructure concerns |

## Domain Event vs Integration Event

| | **Domain Event** | **Integration Event** |
| --- | ---------------- | --------------------- |
| Scope | Inside one Bounded Context | **Across** contexts |
| Dispatch | Application layer ([[40 - Communication between Aggregates]]) | Message broker / outbox ([[31 - Transaction Script Problems]]) |
| Model | May contain domain types | **Published language only** ([[26 - Open-Host Service]]) |
| Consistency | Immediate within the request | Eventual |
| Failure handling | Exception / rollback | Retry, dead letter, idempotency |

> [!warning] The classic leak
> Publishing the **domain event object itself** on a message bus. The moment a consumer depends on it, your internal model becomes a public contract and you can no longer refactor it.

## Event flow in practice

```text
  command ──► aggregate method ──► AddDomainEvent(...)
                                        │
                                 SaveAsync (transaction)
                                        │
                 Application layer dispatches ──► in-process handler
                                        │
                                 outbox row ──► publisher ──► other contexts
```

> [!danger] Raise, do not send
> The aggregate **records** the event; the application layer **publishes** it. Sending from inside the entity publishes events for state that may never be committed.

## Handlers must be idempotent

| Delivery guarantee | Consequence |
| ------------------ | ----------- |
| **At-least-once** (typical) | A handler can run twice → deduplicate on the event Id |
| At-most-once | A message can be lost → business data drifts |
| Exactly-once | Practically requires idempotent handlers anyway |

---

**Prev:** [[41 - Golden Rules]] · **Index:** [[00 - Index]] · **Next:** [[43 - Domain Services]]
