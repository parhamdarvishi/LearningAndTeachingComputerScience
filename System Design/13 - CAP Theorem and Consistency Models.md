---
title: CAP Theorem and Consistency Models
chapter: 13
section: Scale
tags:
  - system-design
  - cap
  - consistency
  - distributed-systems
created: 2026-11-15
---

> [!abstract] Chapter 13 — Scale
> **CAP** says a distributed system cannot have **Consistency**, **Availability** and **Partition tolerance** perfectly at the same time. Because partitions are unavoidable, the real choice is **C or A when a partition happens**. This chapter also covers the **atomic data object**, how CAP differs from **ACID**, why **asynchrony** is the basis of the proof, and the consistency models that replace the binary choice.

# 13 — CAP Theorem and Consistency Models

## Why CAP matters

> [!info] CAP is the foundation of many other concepts
> - **NoSQL**
> - **Distributed databases**
> - **Replication**
> - **Microservices**
> - **Eventual consistency**
> - **Cloud systems**

## The three letters

> [!quote] In short
> The **CAP theorem** says you **cannot always have all three qualities perfectly at the same time**.

| Letter | Name | Meaning |
| :----: | ---- | ------- |
| **C** | **Consistency** | The read and write behaviour is the **same for all users** connected through the distributed system, **regardless of which node** a user accesses. |
| **A** | **Availability** | Data continues to **flow at all times**, regardless of failed nodes. The whole network should remain functional even if several nodes malfunction. |
| **P** | **Partition tolerance** | The system tolerates an **interrupted communication** between nodes. It must keep doing read/write operations despite malfunctioning nodes. |

### The same three, in plain language

| Letter | Plain definition |
| :----: | ---------------- |
| **Consistency** | When data changes, **every node sees the new data**. |
| **Availability** | **Every request gets a response**, even if some servers are broken. |
| **Partition tolerance** | If the **network between servers is cut**, the system **still works**. |

> [!important] Partition tolerance is not optional
> In a distributed system, **network partitions are unavoidable**, so **partition tolerance is mandatory**. The practical CAP question is therefore: **when a partition happens, do we answer (AP) or do we stay consistent (CP)?**

| Choice | Behaviour during a partition | Example |
| ------ | ---------------------------- | ------- |
| **CP** | Refuse or block writes to preserve consistency | strongly consistent stores, leader-only writes |
| **CA** | Only meaningful **without** partitions — a single node | a single relational server |

## Atomic data object

> [!info] Definition
> An **atomic data object** is one where the system behaves **as if there is only one server** — a single, indivisible value that all clients read and write.

> [!warning] Atomic data object vs. ACID
> - **ACID** is about **transactions** — grouping multiple operations so they all succeed or all fail.
> - **Atomic data object** is about **ordering** — every operation appears to take effect at a single point in time.
>
> They are different guarantees, and mixing them up is a classic interview mistake.

## Availability, precisely

> [!info] Availability ≠ "no errors"
> Availability means: the process must **not** return an **error** and must **not** time out. Still answering — even late — is what "available" means in CAP.

> [!important] Asynchrony is the basis of the proof
> In an **asynchronous** distributed system you **cannot tell** whether a message was **lost** or simply **delayed**. That indistinguishability is exactly what makes CAP provable: a node cannot know whether the other side is down or slow.

> [!example] When the network is cut, the system must choose one of two things
> - **Fast but possibly stale** answers, or
> - **No answer until the data is reconciled.**

## Exercise

> [!question] Exercise
> For the following systems, identify **which two of the three** properties they emphasise, and justify the choice:
>
> - a relational primary with read replicas
> - a multi-region key-value store
> - a payment ledger
> - a social feed
> - a shopping cart
> - a configuration/coordination service

## Consistency models beyond CAP

| Model | Guarantee |
| ----- | --------- |
| **Strong / linearizable** | every read sees the latest write |
| **Sequential** | all clients see writes in the same order |
| **Read-your-writes** | a client sees its own writes |
| **Monotonic reads** | a client never goes backwards in time |
| **Eventual** | replicas converge if writes stop |

> [!tip] How to answer "is it CP or AP?"
> Say **which operation**. The same system is often **CP for the balance** and **AP for the feed**: pick per use case, not per company.

> [!info] Next
> The mechanics behind the letters → [[14 - Distributed Systems Challenges]].

---

**Index:** [[00 - Index]] · **Prev:** [[12 - Message Queues and Event-Driven Systems]] · **Next:** [[14 - Distributed Systems Challenges]]

#system-design/scale
