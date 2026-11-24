---
title: Exchange Types
chapter: 9
section: Messaging Model
tags:
  - rabbitmq
  - exchanges
  - direct
  - fanout
  - topic
  - headers
created: 2026-11-15
---

> [!abstract] Chapter 09 — The four exchange types
> **Direct**, **fanout**, **topic** and **headers** — four routing strategies over the same publish call. Choosing the type is choosing the **routing key semantics**.

# 09 — Exchange Types

> [!quote] From the source
> Depending on the routing strategy, we have **four exchange types to choose from**:
> - **Direct** — the exchange forwards the message to a queue based on a **routing key**
> - **Fanout** — the exchange ignores the routing key and forwards the message to **all bound queues**
> - **Topic** — routes using a **pattern** defined on the binding against the routing key attached to the message
> - **Headers** — uses the message **header attributes** instead of the routing key

| Type | Routes on | Match rule | Copy to | Typical use |
| ---- | --------- | ---------- | ------- | ----------- |
| **Direct** | routing key | exact string equality | one queue per matching key | work distribution, commands |
| **Fanout** | nothing | always matches | **every** bound queue | broadcast, cache invalidation, events |
| **Topic** | routing key | wildcard pattern (`*` one word, `#` zero or more) | all matching queues | multi-dimensional events |
| **Headers** | `x-match` + headers | header equality / presence | all matching queues | routing on several attributes |

## Direct

> [!quote] From the source
> The exchange forwards the message to a queue based on a routing key.

```text
                       routing key = "mumbai"
   publisher ──► [ Direct ] ──binding "mumbai"──► queue: mumbai    ✔
                          ╲──binding "delhi"  ──► queue: delhi     ✘
                           ╲─binding "mumbai" ──► queue: mumbai-2  ✔
                                         (both queues with the same key get a copy)
```

## Fanout

> [!quote] From the source
> The exchange ignores the routing key and forwards the message to all bounded queues.

```text
   publisher ──► [ Fanout ] ──► queue: hyderabad  ✔
                          ├──► queue: bangalore  ✔   (routing key ignored)
                          ├──► queue: chennai    ✔
                          └──► queue: mumbai     ✔
```

> [!info] Fanout is what MassTransit uses by default
> See [[13 - MassTransit]] — "**uses fanout exchange by default**". One published event reaches every queue that subscribed, which is exactly the [[01 - Why Messaging - The Scenario|extensibility]] promise from note 01.

## Topic

> [!quote] From the source
> The exchange routes the message to bound queues using the match between a **pattern** defined on the binding and the **routing keys** attached to the messages.

```text
   routing key:  order.created.eu
                 └──┬──┘ └──┬──┘ └┬┘
                  word1   word2  word3

   binding pattern              match?
   ─────────────────────────    ────────────────────────────
   order.created.eu             ✔ exact
   order.*.eu                   ✔ `*` = exactly one word
   order.#                      ✔ `#` = zero or more words
   *.created.*                  ✔
   order.updated.#              ✘ (second word differs)
```

| Symbol | Matches | Note |
| ------ | ------- | ---- |
| `*` | exactly **one** word | `order.*` matches `order.created`, not `order.created.eu` |
| `#` | **zero or more** words | `order.#` matches `order` and `order.created.eu` |
| `.` | word separator | there is no other separator |

> [!tip] Topic is the flexible one — use it by default for events
> It gives you fanout (`#`), direct (`exact.key`) and anything in between, with the same exchange. The cost is that the *routing contract* now lives in strings that nobody compiles — document them.

## Headers

> [!quote] From the source
> In this case the message **header attributes** are used, instead of the routing key, to bind an exchange to one or more queues.

```text
   message headers:  format = excel
                     region = eu

   binding (x-match = all):  format = excel, region = eu   ✔
   binding (x-match = any):  format = pdf,   region = eu   ✔ (region matches)
```

| `x-match` | Behaviour |
| --------- | --------- |
| `all` | **every** bound header must equal the message header |
| `any` | **at least one** bound header must match |

> [!warning] Headers exchanges are the least common choice
> They are harder to inspect in the UI than a routing key, and some libraries/clients abstract headers for their own metadata. They are worth knowing, but `topic` usually expresses the same intent more visibly.

> [!success] Decision guide
> **One destination by name** → direct. **Everyone** → fanout. **A hierarchy with wildcards** → topic. **Several independent attributes** → headers. Everything else is a binding problem, not a type problem — [[11 - Queues and Bindings]].

---

**Prev:** [[08 - Sending Messages - Queues and Exchanges]] · **Index:** [[00 - Index]] · **Next:** [[10 - Exchange Configuration]]

#rabbitmq/messaging-model/exchange-types
