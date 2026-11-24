---
title: RabbitMQ — Index
tags:
  - rabbitmq
  - messaging
  - index
created: 2026-11-15
---

> [!abstract] RabbitMQ — from the messaging idea to the dead-letter queue
> A complete, chapter-by-chapter reference of the **RabbitMQ** notes: why we need a message broker in the first place (**the auth-module scenario**), the **history** of the software bus, **AMQP** and how the broker works, **RabbitMQ vs Kafka**, **installation with Docker**, the **management plugin**, **exchanges, queues and bindings**, the **.NET client and channel lifetimes**, **MassTransit** and its **filters and middleware**, then the flow-control family — **push vs pull**, **throttling**, **debouncing**, **load shedding**, **backpressure** — and finally the **Dead Letter Queue / DLX**.
>
> **17 notes** · ordered exactly like the source material · every Persian passage rewritten in English.

---

# RabbitMQ — Index

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟧 1. Motivation & History · `01 – 02`

| # | Note |
| :-: | ---- |
| 01 | [[01 - Why Messaging - The Scenario]] |
| 02 | [[02 - History of Messaging Systems]] |

## 🟦 2. RabbitMQ & AMQP · `03 – 04`

| # | Note |
| :-: | ---- |
| 03 | [[03 - What is RabbitMQ and AMQP]] |
| 04 | [[04 - Kafka vs RabbitMQ]] |

## 🟩 3. Running RabbitMQ · `05 – 07`

| # | Note |
| :-: | ---- |
| 05 | [[05 - How RabbitMQ Works]] |
| 06 | [[06 - Install RabbitMQ with Docker]] |
| 07 | [[07 - Enable the Management Plugin]] |

## 🟪 4. Messaging Model · `08 – 11`

| # | Note |
| :-: | ---- |
| 08 | [[08 - Sending Messages - Queues and Exchanges]] |
| 09 | [[09 - Exchange Types]] |
| 10 | [[10 - Exchange Configuration]] |
| 11 | [[11 - Queues and Bindings]] |

## 🟫 5. Working with the Broker · `12 – 13`

| # | Note |
| :-: | ---- |
| 12 | [[12 - Rabbit Client Package - Connections and Channels]] |
| 13 | [[13 - MassTransit]] |

## 🟨 6. Flow Control · `14 – 17`

| # | Note |
| :-: | ---- |
| 14 | [[14 - Filters and Middleware - Throttling]] |
| 15 | [[15 - Push vs Pull Model]] |
| 16 | [[16 - Debouncing, Load Shedding and Backpressure]] |
| 17 | [[17 - Dead Letter Queue and DLX]] |

## ⬛ Appendix

| # | Note |
| :-: | ---- |
| — | [[Style Snippet]] *(optional CSS for this folder)* |
| — | `RabbitMQ.md` *(original source material)* |

**Start reading:** [[01 - Why Messaging - The Scenario]]

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `section` property and a `#rabbitmq/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] Styling
> See [[Style Snippet]] for the optional CSS snippet — plus the ready-to-use file `_css/rabbitmq-notes.css` and its registered copy in `.obsidian/snippets/rabbitmq-notes.css` — that adds the RabbitMQ orange palette, colour-coded callouts, card-style headings and a calmer code palette for this folder.

> [!note] Translation policy
> The original file mixes English and Persian, and the Persian passages arrived right-to-left with fragmented words. In these notes **every Persian sentence has been rewritten in English** — nothing was dropped, only translated. The technical term is kept everywhere, including inside tables, diagrams and running text.

> [!info] Related material in this vault
> **[[00 - Index|Microservice]]** — inter-service communication and the reliability patterns that sit around a broker (Bulkhead, Circuit Breaker, `17 - Inter-Service Communication`).
> **[[00 - Index|System Design]]** — `16 - Rate Limiting, Throttling and Traffic Spikes` for the flow-control family covered in notes 14–17.
> **[[00 - Index|Docker]]** — containers, images and `docker run` used in [[06 - Install RabbitMQ with Docker]].
> **[[00 - Index|DotnetNet Aspire]]** — orchestration and the client-version consideration in [[12 - Rabbit Client Package - Connections and Channels]].

#rabbitmq/index
