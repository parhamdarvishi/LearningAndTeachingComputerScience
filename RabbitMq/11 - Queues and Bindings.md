---
title: Queues and Bindings
chapter: 11
section: Messaging Model
tags:
  - rabbitmq
  - queues
  - bindings
  - fifo
  - exclusive
created: 2026-11-15
---

> [!abstract] Chapter 11 — Queues and bindings
> A queue is the **buffer** that holds messages until a consumer takes them, delivered in **FIFO** order. A **binding** is the rule that connects an exchange to a queue.

# 11 — Queues and Bindings

## Queues

> [!quote] From the source
> Similar to other messaging brokers, the RabbitMQ queues **deliver messages to consumers based on a FIFO model**.

```text
   queue: "orders"

   ┌─────┬─────┬─────┬─────┐        consumer 1 takes m1, then m3, ...
   │ m1  │ m2  │ m3  │ m4  │ ──►    consumer 2 takes m2, then m4, ...
   └─────┴─────┴─────┴─────┘
     head            tail
     in order of arrival — first in, first out
```

> [!info] FIFO is a delivery order, not a processing order
> With **several consumers** on one queue, FIFO means *"in the order they were enqueued, each to whichever consumer is free"* — so two messages can finish **out of order**. If order matters, use a single consumer per queue (or split ordering keys across queues).

## Queue configuration

> [!quote] From the source
> - **Name** — the name of the queue; if not defined, the broker generates one
> - **Durability** — if enabled, the broker will not remove the queue on a restart
> - **Exclusive** — if enabled, the queue is used by **one connection** and removed when that connection closes
> - **Auto-delete** — if enabled, the broker deletes the queue when the **last consumer unsubscribes**
> - **Optional arguments** — extra behaviour, e.g. TTL, max length, dead-letter exchange

| Property | Values | Effect | Typical choice |
| -------- | ------ | ------ | -------------- |
| **Name** | string | empty → broker generates `amq.gen-…` | name it explicitly for durable queues |
| **Durability** | `durable` / `transient` | definition survives a restart | `durable` for real queues |
| **Exclusive** | `true` / `false` | one connection only; deleted when it closes | `true` for reply queues |
| **Auto-delete** | `true` / `false` | removed when the last consumer leaves | `true` for temporary consumer-owned queues |
| **Arguments** | map | `x-message-ttl`, `x-max-length`, `x-dead-letter-exchange`, `x-queue-type` … | per workload |

```text
   durable=false  ──► broker restart ──► queue gone (and its messages)
   exclusive=true ──► second connection ──► 405 RESOURCE_LOCKED
   auto-delete    ──► last consumer cancels ──► queue deleted
   x-max-length   ──► queue full ──► reject / drop head / dead-letter
```

> [!warning] The "immortal queue" trap
> A queue that is `durable` but whose **messages are not persistent** keeps the *queue* after a restart and loses the *messages*. Persistence is a per-message flag (`delivery_mode = 2`), not a queue property.

> [!tip] Consumer-owned queues
> A queue declared `exclusive` + `auto-delete` + a generated name is the safe pattern for **RPC reply queues** and for temporary subscriptions: nothing leaks when the consumer disconnects.

## Bindings

> [!quote] From the source
> Exchanges use **bindings** to route messages to specific queues.

```text
                    binding = (exchange, queue, key/arguments)

   [ orders.topic ]──"order.created.#"──► queue: order-created
                 └──"order.*.eu"──────► queue: eu-orders
                 └──"#", headers ──────► queue: audit-all
```

| Binding ingredient | Used by |
| ------------------ | ------- |
| routing key | `direct`, `topic` |
| argument map (`x-match`, headers) | `headers` |
| nothing | `fanout` — every binding matches |

> [!info] A queue can be bound to many exchanges
> Bindings are **many-to-many**: one exchange can fan out to many queues, and one queue can collect from many exchanges. That is how you build a single "all events" queue for auditing without touching producers.

> [!success] Recap
> Queues: **FIFO delivery**, and the four properties *name / durability / exclusive / auto-delete* plus optional arguments. Bindings: the rule that turns an exchange into a router. The exchange never knows about queues by name — only through bindings.

---

**Prev:** [[10 - Exchange Configuration]] · **Index:** [[00 - Index]] · **Next:** [[12 - Rabbit Client Package - Connections and Channels]]

#rabbitmq/messaging-model/queues-bindings
