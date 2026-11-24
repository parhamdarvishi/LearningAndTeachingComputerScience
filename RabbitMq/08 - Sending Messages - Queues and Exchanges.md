---
title: Sending Messages - Queues and Exchanges
chapter: 8
section: Messaging Model
tags:
  - rabbitmq
  - exchanges
  - queues
  - routing
created: 2026-11-15
---

> [!abstract] Chapter 08 — How to send a message to Rabbit
> There are two targets a publisher can address: a **queue** or an **exchange**. The first is simple but blind; the second is indirect but **selective**.

# 08 — Sending Messages — Queues and Exchanges

## Two ways to publish

> [!quote] From the source
> **Queues.** When a producer sends directly to a queue, the message is received by **all consumers of that queue**. But what if we want to selectively **send messages to different queues based on metadata** found in the message? This is where **exchanges** come into play.

```text
   direct to queue — no routing                via exchange — routed

   producer ─────────────► queue ─► c1        producer ─► exchange
                             └───► c2                        │  routing key / headers
                             └───► c3                        ├──► queue A
                        (everyone gets a copy)                ├──► queue B
                                                              └──► (discarded)
```

| | Publish to a **queue** | Publish to an **exchange** |
| --- | --- | --- |
| Target chosen by | producer, hard-coded | the exchange, from **metadata** |
| Adding a new consumer path | change the producer | add a binding |
| Selective delivery | impossible | direct / fanout / topic / headers |
| Use it for | trivial one-to-one, tests | everything real |

> [!info] What "all consumers of that queue" means
> Consumers on the **same** queue **compete** — each message goes to exactly one of them. Consumers on **different** queues each get their own copy. That distinction is the heart of RabbitMQ's model and is expanded in [[11 - Queues and Bindings]].

## The exchange as routing mediator

> [!quote] From the source
> In RabbitMQ, **a producer never sends a message directly to a queue**. Instead it uses an exchange as a routing mediator. The exchange decides whether the message goes to
> - one queue
> - multiple queues
> - or is simply discarded.

```text
               ┌──────────────── EXCHANGE ────────────────┐
   publish ──► │  binding rules: routing key / headers    │
               └───────┬──────────────┬───────────┬───────┘
                       ▼              ▼           ▼
                    queue 1        queue 2     unroutable
                   (c1, c2)       (c3)          ──► dropped
                                                   or alternate exchange
```

> [!warning] "Discarded" is the default, and it is silent
> If no binding matches and no **alternate exchange** is configured, RabbitMQ drops the message and (depending on the `mandatory` flag) may tell the publisher nothing. A typo in a routing key looks exactly like a healthy system. Set `mandatory`/`unroutable` handling or an alternate exchange — see [[10 - Exchange Configuration]].

> [!tip] The default exchange
> Every vhost has an unnamed **default exchange** (`""`) with `direct` type, where **every queue is automatically bound with its own name as the routing key**. That is why `publish(exchange: "", routingKey: "my-queue")` behaves like "send directly to `my-queue`" — it is not a special case, it is just one exchange among many.

> [!success] Recap
> Queues give you *delivery*; exchanges give you *routing*. Publishing directly to a queue is the special case; publishing through an exchange with a binding is the general one.

---

**Prev:** [[07 - Enable the Management Plugin]] · **Index:** [[00 - Index]] · **Next:** [[09 - Exchange Types]]

#rabbitmq/messaging-model/exchanges-intro
