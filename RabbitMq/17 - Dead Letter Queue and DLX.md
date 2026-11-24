---
title: Dead Letter Queue and DLX
chapter: 17
section: Flow Control
tags:
  - rabbitmq
  - dlq
  - dead-letter-exchange
  - retry
  - ttl
created: 2026-11-15
---

> [!abstract] Chapter 17 — Dead Letter Queue (DLQ)
> A **DLQ is not a special RabbitMQ feature** — it is a *regular queue* that receives the messages nobody could handle. The feature that *sends* them there is the **dead-letter exchange (DLX)**.

# 17 — Dead Letter Queue (DLQ)

## A DLQ is just a queue

> [!quote] From the source
> A **DLQ** is not a special RabbitMQ feature by itself — it's just a _regular queue_ that receives messages that cannot be processed successfully.

```text
   normal path                        park-and-inspect path

   exchange ──► [ orders ] ──► consumer          [ orders ] ──✘ (rejected / expired / full)
                    │                                                     │
                    ✓ ack → gone                                          ▼
                                                              x-dead-letter-exchange
                                                                          │
                                                              [ dlx.exchange ]
                                                                          │
                                                                          ▼
                                                              [ orders.dead ]  ──► alerting / replayer
```

## When does a message move to the DLQ?

> [!quote] From the source
> Messages get moved into a DLQ when certain conditions happen, like:
> - the message is **rejected** (`basic.reject` or `basic.nack`) _with_ `requeue = false`
> - the message **expires** (TTL exceeded)
> - the queue itself **overflows** (max length/size reached)

| Trigger | What happened | Must you configure a DLX? |
| ------- | ------------- | ------------------------- |
| **`basic.reject` / `basic.nack` with `requeue = false`** | the consumer refused it | **yes** — otherwise it is dropped |
| **TTL exceeded** (`x-message-ttl`, per-message `expiration`) | nobody consumed it in time | **yes** |
| **Queue overflow** (`x-max-length`, `x-max-length-bytes`) | the queue hit its cap | **yes** |

> [!warning] `requeue = true` does **not** dead-letter
> Requeueing puts the message straight back at the head of the same queue — so a message that always fails loops forever and starves everything behind it. Reject with `requeue: false` (or let the retry policy exhaust) so it reaches the DLX.

> [!danger] No DLX configured = the message is silently discarded
> When a queue has no `x-dead-letter-exchange`, all three conditions above result in **deletion**. Same trap as the missing alternate exchange in [[10 - Exchange Configuration]] — and just as invisible from the producer's point of view.

## Dead-letter exchange (DLX) — the actual feature

> [!quote] From the source
> In Rabbit we have (DLX) concepts!

```csharp
// declare the DLX and its queue first
channel.ExchangeDeclare("dlx.exchange", ExchangeType.Fanout, durable: true);
channel.QueueDeclare("orders.dead", durable: true, exclusive: false, autoDelete: false);
channel.QueueBind("orders.dead", "dlx.exchange", routingKey: "");

// then point the working queue at it
var args = new Dictionary<string, object>
{
    ["x-dead-letter-exchange"]    = "dlx.exchange",
    ["x-dead-letter-routing-key"] = "orders.dead",   // optional: fixed key instead of the original
    ["x-message-ttl"]             = 60_000,          // expired messages go to the DLX too
    ["x-max-length"]              = 10_000,          // overflow goes to the DLX too
    ["x-queue-type"]              = "quorum"         // v7-friendly default
};

channel.QueueDeclare("orders", durable: true, exclusive: false, autoDelete: false, arguments: args);
```

| Argument | Effect |
| -------- | ------ |
| `x-dead-letter-exchange` | where undeliverable messages go (**required** for a DLQ) |
| `x-dead-letter-routing-key` | rewrites the routing key; without it the original key is kept |
| `x-message-ttl` | after this many ms, a message is dead-lettered |
| `x-max-length` / `x-max-length-bytes` | overflow policy trigger |
| `x-queue-type` | `classic` or `quorum` — a **mismatch now fails** in v7 ([[12 - Rabbit Client Package - Connections and Channels]]) |

> [!tip] The classic retry pattern — a queue with a TTL and no consumer
> Point the retry exchange at a queue whose messages **expire** and whose **DLX is the original exchange**. Messages wait, expire, and are automatically re-published — a delay loop without any consumer code:

```text
   [ orders ]──✘ reject requeue=false──► [ retry.exchange ]
                                                  │
                                                  ▼
                                       [ orders.retry ]  (ttl = 30 s, no consumer)
                                                  │ expires
                                                  ▼
                                       x-dead-letter-exchange ──► [ orders.exchange ] ──► [ orders ]
```

> [!info] In MassTransit this is already built
> An exhausted message goes to `<queue>_error`, and retry/scheduling filters provide the delay loops. Access the `_error` queue in the management UI ([[07 - Enable the Management Plugin]]) and replay with the *shovel* plugin or a small tool — see [[13 - MassTransit]].

> [!success] Recap
> A **DLQ** is a normal queue; the **DLX** is the routing feature that fills it. Configure `x-dead-letter-exchange` on every real queue, reject with `requeue: false`, and **alarm on the depth of the dead queue** — an unmonitored DLQ is just a slower way of losing messages.

---

**Prev:** [[16 - Debouncing, Load Shedding and Backpressure]] · **Index:** [[00 - Index]] · **Next:** [[Style Snippet]]

#rabbitmq/flow-control/dlq
