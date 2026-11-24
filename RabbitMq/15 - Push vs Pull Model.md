---
title: Push vs Pull Model
chapter: 15
section: Flow Control
tags:
  - rabbitmq
  - push
  - pull
  - kafka
  - flow-control
created: 2026-11-15
---

> [!abstract] Chapter 15 — Push model vs pull model
> Two ways a consumer gets a message: the **broker pushes** it (RabbitMQ), or the **consumer pulls** it (Kafka). The difference decides who controls the rate — and therefore who gets blamed for a backlog.

# 15 — Push vs Pull Model

```text
   PUSH MODEL  (RabbitMQ / AMQP basic.consume)
   ┌──────────┐   1. producer sends    ┌────────┐   2. consumer receives   ┌──────────┐
   │ Producer │ ─────────────────────► │ Broker │ ───────────────────────► │ Consumer │
   └──────────┘                        └────────┘   3. message pushed      └──────────┘
                                         (the broker decides when)

   PULL MODEL  (Kafka / AMQP basic.get)
   ┌──────────┐   1. producer sends    ┌────────┐ ◄── 2. consumer pulls ─── ┌──────────┐
   │ Producer │ ─────────────────────► │ Broker │ ─────── batch ─────────► │ Consumer │
   └──────────┘                        └────────┘   (the consumer decides when)
```

| | **Push** (RabbitMQ) | **Pull** (Kafka) |
| --- | --- | --- |
| Who starts the transfer | the **broker** | the **consumer** |
| Rate control | `prefetch` / `basic.qos`, concurrency limit | the consumer's polling loop and batch size |
| Latency for a single message | immediate | bounded by the poll interval |
| Natural fit | task distribution, low volume per consumer | batch processing, high throughput |
| Risky when | a slow consumer is flooded (unbounded push) | the poll interval is longer than the SLA |
| Backlog visibility | queue depth | consumer lag |

> [!info] Push is not really "unbounded push"
> A broker cannot shove messages into an application that is not ready, so RabbitMQ's push is **credit-based**: `basic.qos(prefetch_count = N)` tells the broker *"never give me more than N unacknowledged messages"*. That is why throttling in [[14 - Filters and Middleware - Throttling|note 14]] is expressed as *prefetch* and *concurrency limit*.

> [!tip] Q: why not a small, continuous stream or chunking instead?
> This question from the source about Kafka's 1 MB limit has a flow-control answer: a **continuous small stream** is exactly what the pull model provides — the consumer requests what it can handle. Chunking a large record, by contrast, breaks the atomicity of a log entry: a partially consumed record has no meaningful offset. That is why the recommended fix is **claim-check** (bytes in object storage, pointer in the message), not chunking — see [[04 - Kafka vs RabbitMQ]].

> [!warning] Both models need backpressure
> Push floods the consumer when it is slow; pull can stall the pipeline when the consumer is too cautious. Neither removes the need for the pressure signal described in [[16 - Debouncing, Load Shedding and Backpressure]].

> [!success] Recap
> **Push** = broker-driven, low latency, bounded by prefetch. **Pull** = consumer-driven, batch-friendly, bounded by the polling loop. RabbitMQ is push; Kafka is pull.

---

**Prev:** [[14 - Filters and Middleware - Throttling]] · **Index:** [[00 - Index]] · **Next:** [[16 - Debouncing, Load Shedding and Backpressure]]

#rabbitmq/flow-control/push-vs-pull
