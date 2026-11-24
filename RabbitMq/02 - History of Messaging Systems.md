---
title: History of Messaging Systems
chapter: 2
section: Motivation & History
tags:
  - rabbitmq
  - history
  - software-bus
  - pub-sub
  - jms
  - vendor-lock-in
created: 2026-11-15
---

> [!abstract] Chapter 02 — History around RabbitMQ
> From **one idea** (a software bus, 1983) through the **financial markets** (1985), the first modern MQ (**TIB**), the big vendors (**IBM MQ**, **MSMQ**, **TIBCO**), the dead end of **vendor lock-in**, the half-success of **JMS** (2001) — and the open standard that came next: **AMQP**, and with it **RabbitMQ**.

# 02 — History of Messaging Systems

## 🔹 The original idea: software bus (1983)

> [!quote] From the source
> In **1983**, **Vivek Ranadivé** raised an important idea: *why, when a computer motherboard has a **bus**, shouldn't software also have a **shared path for communication**?*
> Instead of every program connecting directly to every other program, all of them connect to a **central bus**.

```text
   point-to-point mesh                  software bus

   A ── B        A ── C                A ─┐    ┌─ B
   │ ╲ │ ╲      │ ╲                    B ─┼────┼─ C
   C ──┘  D     B ── D                 C ─┘    └─ D
   n(n-1)/2 links                       n links
```

> [!info] The seed
> This is where the concept of the **message bus / messaging system** begins. Everything in this folder — exchanges, queues, bindings — is a refinement of "everyone connects to one shared path".

## 🔹 The first real use: financial markets (1985)

> [!quote] From the source
> In **1985** the idea was used in financial firms such as **Goldman Sachs**.
> **What was the problem?** Every trader had several separate systems and monitors; the data was siloed and duplicated.
> **The solution:** all data goes into one central system, and programs only **subscribe** to the data they want.

```text
   trader's desk, before            trader's desk, after

   screen 1: prices                 ┌──────────────────────────┐
   screen 2: positions              │  one central data system │
   screen 3: news                   └──────────────────────────┘
   screen 4: blotter                      ▲      ▲      ▲
   (each fed separately)                  │      │      │
                                        prices  news  positions
                                       (subscribe to what you need)
```

> [!success] Publish/Subscribe (Pub/Sub) is born
> One publisher writes once; zero or more subscribers each receive a copy of what they asked for. This is exactly the model RabbitMQ exposes through **exchanges** — see [[09 - Exchange Types]].

## 🔹 The birth of the first modern MQ: TIB

> [!quote] From the source
> The company **Teknekron** built a system called **TIB (The Information Bus)**. Its important properties:
> - programs **do not know each other**
> - programs only **publish** or **subscribe** to messages
> - the result: **decoupling**, because adding a new system requires no change to the existing ones

| Property | Consequence |
| -------- | ----------- |
| No mutual knowledge between programs | a producer can be replaced without touching consumers |
| Publish or subscribe — nothing else | the contract is a topic and a payload |
| Add a system without modifying the old ones | incremental growth, no big-bang releases |

## 🔹 Growth and competition

> [!quote] From the source
> Big companies entered the field. Teknekron later became **TIBCO**. **IBM** shipped **IBM MQ**, **Microsoft** shipped **Microsoft Message Queue (MSMQ)**.
> These tools were used mostly in **banks, telecoms and news agencies**, because those businesses need **real-time data**.

```text
   1983 ──── 1985 ──── 1988 ─────── 1990s ─────────────────►
   idea      Goldman   TIB /        IBM MQ · MSMQ · TIBCO
   (bus)     Sachs     Teknekron    banks · telecom · news
                                    (real-time data)
```

## 🔹 The big problem: vendor lock-in

> [!quote] From the source
> Although MQ was very powerful, it had one fundamental problem: **every vendor had its own system** — a different API, a different protocol, and incompatible with the rest.
> In other words: if you used **TIBCO**, you could not easily connect to **IBM MQ**.
> Which meant: **heavy dependence on one vendor**, **high cost**, and **low flexibility**.

| Symptom | What it cost |
| ------- | ------------ |
| Different API per vendor | new code and new skills for every broker |
| Different protocol per vendor | no interoperability, no bridging |
| Incompatible with the rest | replacing a broker meant rewriting the system |
| Dependence on one vendor | weak negotiating position — **high cost, low flexibility** |

> [!danger] Lock-in is an architectural risk, not a purchasing detail
> When the protocol is proprietary, the broker becomes part of your application's source code. The exit cost is the real price of the licence.

## 🔹 The attempt to fix it: JMS (2001)

> [!quote] From the source
> In **2001** a standard called **Java Message Service (JMS)** was created. The goal: one shared **API** for all MQs.
> The idea: `App → JMS API → MQ (IBM / TIBCO / …)`.
> **But the problem:** it only worked on **Java**, the abstraction was not complete, and the differences remained underneath. 😄 It was like gluing different fabrics together.

```text
   App ──► JMS API ──► IBM MQ / TIBCO / ...
                        (each with its own behaviour underneath)
```

| Goal | Reality |
| ---- | ------- |
| One API for all MQs | **API only** — Java-only, so C#, Python and C++ were excluded |
| Hide vendor differences | the abstraction leaked; semantics differed per vendor |
| Portability | moving vendors still needed code changes |

> [!warning] An API is not a protocol
> JMS standardised the *shape of the calls*, not the *bytes on the wire*. Two brokers could both "support JMS" and still not talk to each other — which is why the next step was a **wire-level** standard: AMQP ([[03 - What is RabbitMQ and AMQP]]).

## 🔹 History summary

> [!quote] From the source
> 1. MQ started from a simple idea — a **software bus**.
> 2. It grew in the **financial industry**, because of the need for **real-time** data.
> 3. Big companies turned it into complex, **expensive** tools.
> 4. **Vendor lock-in** blocked general adoption.
> 5. Attempts such as **JMS** were not fully successful.
> 6. There was a need for an **open, simpler standard** — which is where **AMQP** came from, and with it **RabbitMQ**.

```text
   1983  💡 software bus idea
   1985  🏦 Goldman Sachs — pub/sub in trading
   1988  🚌 TIB / Teknekron  → later TIBCO
   1990s 🏢 IBM MQ · MSMQ · TIBCO   ── vendor lock-in ──┐
   2001  ☕ JMS: an API, still Java-only, still leaking │
   2006  📨 AMQP 0-9-1  ────────────────────────────────┘
         └── RabbitMQ: open protocol, open source, cross-platform
```

> [!success] The lesson in one line
> Every design decision in RabbitMQ — an **open wire protocol**, **multiple language clients**, **pluggable exchange types** — is a direct answer to a specific failure in this history.

---

**Prev:** [[01 - Why Messaging - The Scenario]] · **Index:** [[00 - Index]] · **Next:** [[03 - What is RabbitMQ and AMQP]]

#rabbitmq/history/overview

