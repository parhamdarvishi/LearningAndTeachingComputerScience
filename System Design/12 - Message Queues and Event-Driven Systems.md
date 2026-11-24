---
title: Message Queues and Event-Driven Systems
chapter: 12
section: Building Blocks
tags:
  - system-design
  - messaging
  - kafka
  - rabbitmq
created: 2026-11-15
---

> [!abstract] Chapter 12 — Building Blocks
> A **message queue** decouples *who produces work* from *who performs it*: the producer returns immediately, the consumer catches up at its own pace. **Event-driven systems** (Kafka, RabbitMQ, SNS/SQS, NATS) use that decoupling as the primary integration style — and inherit the hard problems: ordering, duplication, delivery guarantees and back-pressure.

# 12 — Message Queues and Event-Driven Systems

## Queue vs. log vs. event bus

| Model | Meaning | Example |
| ----- | ------- | ------- |
| **Queue** | each message is delivered to **one** consumer | RabbitMQ queue, SQS |
| **Log / stream** | an **append-only** sequence, each consumer has its own offset | Kafka, Kinesis |
| **Pub/Sub topic** | each message is copied to **every** subscription | SNS, RabbitMQ fan-out exchange |
| **Event bus** | a routing fabric with many subscribers | NATS, EventBridge |

## Kafka vs. RabbitMQ

| | **Kafka** | **RabbitMQ** |
| --- | --------- | ------------ |
| **Model** | partitioned, replicated **log** | message **broker** with exchanges and queues |
| **Retention** | keeps messages for a window; consumers **replay** | deleted after acknowledgement |
| **Ordering** | guaranteed **within a partition** | per-queue, weaker with concurrency |
| **Throughput** | very high, batched, sequential I/O | high, per-message routing |
| **Routing** | topic + partition key | exchanges: direct, topic, fan-out, headers |
| **Best fit** | event sourcing, streams, analytics pipelines, replay | task queues, work distribution, RPC-ish messaging |

## Why use a queue at all

> [!success] The benefits
> - **Load levelling** — absorb a spike, process at a steady rate.
> - **Decoupling** — producer and consumer do not know each other's address or availability.
> - **Retry & durability** — a failed consumer does not lose the work.
> - **Fan-out** — one event, many reactions.
> - **Latency hiding** — return `202 Accepted` now, do the work asynchronously.

> [!warning] The cost
> - **Eventual** consistency — the UI must model "in progress".
> - **Duplicate delivery** — consumers must be **idempotent**.
> - **Ordering** — only guaranteed per partition/queue.
> - **Operations** — a queue is a new system to monitor, size and secure.
> - **Poison messages** — one bad message can block a partition forever without a DLQ.

## Delivery semantics

| Guarantee | Meaning | Risk |
| --------- | ------- | ---- |
| **At most once** | fire and forget | message loss |
| **At least once** | retry until acknowledged | **duplicates** |
| **Exactly once** | broker + consumer transaction | expensive, narrow scope |

> [!important] The practical rule
> In almost every real system you get **at-least-once delivery + idempotent consumers**. Design the consumer to tolerate the same event twice (idempotency key, upsert, version check) instead of paying for exactly-once.

## The unavoidable failure points

```text
producer ──► broker ──► consumer ──► downstream
   │           │          │             │
   │           │          │             └─ slow/failing dependency
   │           │          └─ crash mid-processing → redelivery
   │           └─ disk full, rebalance, partition leader election
   └─ lost publish / retry storm
```

| Problem | Mitigation |
| ------- | ---------- |
| Consumer is slower than the producer | scale consumers, add partitions, batch |
| Poison message | retry limit + **dead-letter queue** |
| Rebalance storms | fewer, larger consumers; static membership |
| Out-of-order events | partition by entity id, version numbers, reconciliation |
| Duplicate side effects | idempotency keys, dedup store, upsert semantics |

> [!tip] Related chapters
> - Event-driven architecture style → **[[00 - Index|Architecture]]** `13`.
> - Orchestration vs. choreography → **[[00 - Index|Architecture]]** `32`.
> - Redis Streams as a lightweight queue → **[[00 - Index|Redis]]**.

> [!info] Next
> The theorem that governs all of this → [[13 - CAP Theorem and Consistency Models]].

---

**Index:** [[00 - Index]] · **Prev:** [[11 - Load Balancing and Reverse Proxies]] · **Next:** [[13 - CAP Theorem and Consistency Models]]

#system-design/building-blocks
