---
title: Distributed Systems Challenges
chapter: 14
section: Scale
tags:
  - system-design
  - distributed-systems
  - consensus
created: 2026-11-15
---

> [!abstract] Chapter 14 — Scale
> Once the system is more than one machine, four problems appear that do not exist on a single server: **who is in charge** (leader election), **how do we all agree** (consensus), **how do we keep the copies together** (replication and lag), and **how does the truth get repaired** (reconciliation).

# 14 — Distributed Systems Challenges

## Leader election

> [!info] Problem
> Some work must be done by **exactly one** node at a time: accepting writes, running a scheduled job, owning a partition, issuing sequence numbers.

| Mechanism | How it works | Notes |
| --------- | ------------ | ----- |
| **Lease / TTL lock** | a node renews a lock in Redis/etcd; others wait | simple; a paused node can lose its lease silently |
| **Bully / ring** | the highest id wins | fast, weak under partitions |
| **Raft / Paxos election** | majority vote with terms | safe; needs a quorum |
| **External elector** | ZooKeeper, etcd, Kubernetes Lease | do not build your own |

> [!warning] The split-brain
> Under a network partition, **both** sides can believe they are leader. Every write path needs a **fencing token** (a monotonically increasing number) so a stale leader's writes are rejected downstream.

## Consensus

> [!info] Definition
> A set of nodes agreeing on **one value** (or one order of values) despite failures and message loss.

| Algorithm | Role |
| --------- | ---- |
| **Paxos** | the original; hard to implement correctly |
| **Raft** | understandable consensus: leader + log replication + majority commit |
| **ZAB** | the protocol behind ZooKeeper |
| **Quorum (NWR)** | `R + W > N` gives read/write overlap |

> [!tip] Quorum in one line
> With `N` replicas, require `W` acknowledgements per write and `R` responses per read; if **`W + R > N`**, every read overlaps the latest write.

## Replication and lag

| Concept | Meaning | Consequence |
| ------- | ------- | ----------- |
| **Replication lag** | replica is behind the primary in time | stale reads, inconsistent UI |
| **Read-your-writes** | the client must see its own write on the next read | route the client to the primary after a write |
| **Monotonic reads** | never move backwards in time | pin a session to one replica |
| **Failover** | promoting a replica | possible **data loss window** (see RPO) |
| **Log shipping** | applying the write stream | the basis of Kafka / CDC pipelines |

> [!danger] Lag is a product decision
> "The item appeared as available but checkout said sold out" is a **replica lag** bug. Either read the authoritative node on the critical path, or design the UI to say *"being confirmed"* instead of *"confirmed"*.

## Reconciliation

> [!info] Reconciliation and the reconciliation loop
> **Reconciliation** is the mechanism that **detects and repairs** the difference between the **actual state** and the **desired state** of the system. In distributed systems it is one of the most important tools for reaching **eventual consistency**.
>
> The method: a **Reconciliation Service** or **Reconciliation Worker** that **periodically** scans the data and **repairs inconsistencies**.

> [!example] Examples
> - The **controller** in Kubernetes continuously reconciles *desired* vs. *actual* state.
> - Financial systems reconciling **payment statuses**.
> - **Event-driven architecture** where the state is rebuilt from a stream.

### Why distributed systems always need reconciliation

> [!quote] In a distributed system there is always a chance of:
> - **Network partition**
> - **Message loss**
> - **Service crash**
> - **Race condition**
> - **Event duplication**
> - **Eventual consistency**

### What reconciliation gives you

> - Keeps data **consistent**.
> - Repairs **temporary** errors.
> - Supports **eventual consistency**.
> - Reduces the need for **manual intervention**.

## Retry vs. reconciliation

| | **Retry** | **Reconciliation** |
| --- | --------- | ------------------ |
| **Trigger** | immediately after a failure, with backoff | a **periodic** schedule |
| **Scope** | one operation | the whole dataset / entity set |
| **Assumption** | the operation can succeed later | the operation was lost, or never issued |
| **Risk** | retry storm, duplicates | load from scanning, repair races |
| **Needed when** | transient errors | permanent loss, split-brain, silent drops |

> [!important] They are complementary
> **Retry** handles *"it will probably work soon"*. **Reconciliation** handles *"we do not know what happened, so let us compare reality with intent."* Every serious financial or state machine system needs both.

> [!info] Next
> Pushing data physically closer to users → [[15 - CDNs and Edge Computing]].

---

**Index:** [[00 - Index]] · **Prev:** [[13 - CAP Theorem and Consistency Models]] · **Next:** [[15 - CDNs and Edge Computing]]

#system-design/scale
