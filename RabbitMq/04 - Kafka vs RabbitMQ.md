---
title: Kafka vs RabbitMQ
chapter: 4
section: RabbitMQ & AMQP
tags:
  - rabbitmq
  - kafka
  - comparison
  - throughput
  - retention
created: 2026-11-15
---

> [!abstract] Chapter 04 — Kafka vs RabbitMQ
> Two different answers to "move data between systems". RabbitMQ is a **smart broker with dumb consumers**; Kafka is a **dumb log with smart consumers**. The table below is the source material's own comparison, expanded.

# 04 — Kafka vs RabbitMQ

> [!quote] From the source
> The source compares the two brokers on protocol, performance, payload size, retention, exchange model and typical users.

## The comparison

| Dimension | **RabbitMQ** | **Kafka** |
| --------- | ------------ | --------- |
| Popularity driver | protocol choice: **AMQP** | became the popular choice for **event-driven** and **microservice** architecture |
| Throughput | ~**30–40 K msg/sec** per node | ~**2 million msg/sec** per cluster |
| Payload size | **no constraint** (practical limit = memory/disk) | default limit **1 MB**, configurable |
| Message retention | **acknowledgement based** — the message is gone once consumed | **policy based** — e.g. *retain 2 days* regardless of consumption |
| Routing model | **exchange types:** direct, fanout, topic, headers | **topic-partitions**; effectively publish/subscribe by key |
| Where it lives | enterprise systems: finance, monitoring, operational data | **~7 000 customers**; monitoring, logs, stock, operational data |

```text
   RabbitMQ — push, delete on ack        Kafka — append-only log, replayable

   producer ─► exchange ─► queue ─► consumer   producer ─► topic/partition
                             │                                   │
                        ack → message                         offset 0 1 2 3 4 5
                        is discarded                          consumers read at
                                                              their own offset
```

## The question the source asks

> [!question] Why is the Kafka payload limited to 1 MB — and why not use a small, continuous stream or chunking?
> Because a big blob breaks the log's core promise: **cheap sequential appends and cheap replay**. A 1 MB ceiling keeps each record cache-friendly and keeps `log.segment` / index maths simple. If the data is genuinely large (video, images, big JSON), the right pattern is **claim-check**: send the *pointer* through the broker and the *bytes* through object storage. In RabbitMQ there is no such limit, so it is easy to accidentally build a queue of 50 MB messages — which hurts memory and ack latency far more than it helps.

| If you need... | Choose |
| -------------- | ------ |
| complex routing rules per message (**headers**, pattern matching) | RabbitMQ |
| replay of past events for a new consumer | Kafka |
| very high raw throughput, batch pipelines | Kafka |
| per-message acknowledgements and priority queues | RabbitMQ |
| large payloads (with caution) | RabbitMQ |
| a permanent event log as the system of record | Kafka |

> [!warning] Do not pick by benchmark alone
> 30–40 K/sec versus 2 M/sec compares **apples to oranges** — one number is a broker pushing acknowledged messages, the other is a partitioned append-only log. Pick by *semantics*: does a consumer need to **replay**, and is the message **deleted on ack** or **retained by policy**?

> [!info] Same idea, different noun
> RabbitMQ's **fanout / topic exchange** and Kafka's **topic** both implement publish/subscribe. The difference is *who remembers*: RabbitMQ forgets after the ack, Kafka remembers until the retention window ends.

> [!success] Recap
> - RabbitMQ: smart routing, ack-based retention, no payload cap, modest throughput.
> - Kafka: partition-based, policy retention (replayable), ~1 MB records, huge throughput.
> - Payload limit is a design consequence of the log, not an arbitrary rule.

---

**Prev:** [[03 - What is RabbitMQ and AMQP]] · **Index:** [[00 - Index]] · **Next:** [[05 - How RabbitMQ Works]]

#rabbitmq/comparison/kafka
