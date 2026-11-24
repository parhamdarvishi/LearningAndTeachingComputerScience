---
title: Exchange Configuration
chapter: 10
section: Messaging Model
tags:
  - rabbitmq
  - exchanges
  - durability
  - auto-delete
  - alternate-exchange
created: 2026-11-15
---

> [!abstract] Chapter 10 — Exchange configuration
> Six properties decide what an exchange *is*: **name**, **type**, **durability**, **auto-delete**, **internal** and **alternate exchange**. They are declared once, and a mismatched redeclaration is a hard error.

# 10 — Exchange Configuration

> [!quote] From the source
> | Property | Meaning |
> | -------- | ------- |
> | **Name** | the exchange name you set, and it must be unique |
> | **Type** | the required exchange type — topic, fanout, etc. — depending on your requirements |
> | **Durability** | with `durable` the exchange survives a broker restart; with `transient` it does not |
> | **Auto delete** | whether the exchange can be deleted when you unbind the assigned queues |
> | **Internal** | if `yes`, the exchange may not be used directly by publishers, only by binding it to other exchanges |
> | **Alternate-exchange** | if publishing to the exchange fails, the message is routed to the specified alternate exchange |

## The six properties

| Property | Values | Default | Why it matters |
| -------- | ------ | ------- | -------------- |
| **Name** | any unique string | — | the producer's only address; renaming is a breaking change |
| **Type** | `direct` · `fanout` · `topic` · `headers` (+ plugin types) | `direct` | the routing semantics — [[09 - Exchange Types]] |
| **Durability** | `durable` · `transient` | `durable` | survives a broker restart when durable |
| **Auto-delete** | `true` · `false` | `false` | removes the exchange when its **last binding** is removed |
| **Internal** | `true` · `false` | `false` | usable only as a target of another exchange's binding |
| **Alternate-exchange** (`alternate-exchange`) | an exchange name | none | a safety net for unroutable messages |

```text
   durable + auto-delete = false          internal exchange

   broker restart ──► exchange still there     publisher ──┐
                                                      ✘    │  (blocked)
   unbind last queue ──► exchange stays                  [ internal ]
                                                              ▲
                                              another exchange ┘
                                              binds to it (exchange-to-exchange)
```

> [!warning] `durable` only protects the **exchange definition**
> A durable exchange with **non-durable queues** still loses those queues on restart. Durability must be chosen consistently across exchange, queue and message (`delivery_mode = 2`) — otherwise you have durability theatre.

> [!info] Auto-delete is about **bindings**, not messages
> "Auto delete" deletes the exchange when the last **queue is unbound** from it — not when it is empty. This is why auto-delete exchanges are common in temporary topologies (a consumer that creates its own exchange and disappears).

## Exchange-to-exchange bindings and Internal

> [!quote] From the source
> If this property is set to yes, the exchange may not be used directly by publishers, but **only when bound to other exchanges**.

```text
   publisher ──► [ public.orders ]  (internal = false)
                        │ binding
                        ▼
                 [ audit.events ]    (internal = true)   ✘ publishers blocked
                        │
                        ▼
                    queue: audit
```

> [!tip] Why an internal exchange is useful
> It enforces an **architecture rule** at the broker level: everything must pass through the public entry exchange, so routing, logging or fan-out policy cannot be bypassed. Combined with an **alternate exchange**, an internal exchange becomes a central "router of routers".

## Alternate exchange — the safety net

> [!quote] From the source
> If there is an issue in publishing a message to the exchange, then by using this property we can specify an **alternate exchange** to send the message to a queue.

```text
   publish "order.crated" (typo) ──► [ orders ]      no binding matches
                                          │
                                          ▼  alternate-exchange
                                     [ orders.unrouted ]
                                          │
                                          ▼
                                     queue: unrouted-messages  ──► alerting
```

> [!danger] Silent drops are the classic RabbitMQ bug
> Without an alternate exchange (or `mandatory` + a return handler), an unroutable message is **accepted by the exchange and thrown away**. The publisher sees success. An alternate exchange turns that silence into a queue you can monitor — see also [[17 - Dead Letter Queue and DLX]], which handles messages that *were* routed but could not be processed.

> [!success] Recap
> Declare **name + type + durability** explicitly (a redeclaration with different properties fails the channel). Use **auto-delete** for throw-away topologies, **internal** to enforce routing discipline, and an **alternate exchange** so nothing is ever lost silently.

---

**Prev:** [[09 - Exchange Types]] · **Index:** [[00 - Index]] · **Next:** [[11 - Queues and Bindings]]

#rabbitmq/messaging-model/exchange-config
