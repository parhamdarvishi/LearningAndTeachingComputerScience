---
title: Reconciliation and the Reconciliation Loop
chapter: 45
section: Reliability
tags:
  - system-design
  - reconciliation
  - consistency
created: 2026-11-15
---

> [!abstract] Chapter 44 — Reliability
> **Reconciliation** is the mechanism that detects and repairs the difference between the **actual state** and the **desired state** of the system — one of the most important tools for achieving **eventual consistency** in distributed systems. The **reconciliation loop** runs it periodically. This chapter keeps both the service variant and the retry comparison.

# 45 — Reconciliation and the Reconciliation Loop

> [!info] Definition
> **Reconciliation** is a mechanism for **detecting and correcting the difference** between the **actual state** and the **expected (desired) state** of the system. In distributed systems it is considered one of the most important tools for achieving **eventual consistency**.

> [!important] The method
> There is a **Reconciliation Service** or **Reconciliation Worker** that **scans the data periodically** and **fixes the inconsistencies**.

> [!example] Examples
> - The **Controller** in Kubernetes constantly checks the state.
> - **Payment statuses** in a financial system.
> - **Event-driven architecture** (EDA) where derived state can drift.

## Why it is always needed

> [!quote] In distributed systems there is always a chance of:
> - **Network partition**
> - **Message loss**
> - **Service crash**
> - **Race condition**
> - **Event duplication**
> - **Eventual consistency** itself

## What reconciliation provides

> [!success] The benefits
> - Keeps data **consistent**.
> - Repairs **temporary errors**.
> - Supports **eventual consistency**.
> - **Reduces the need for manual intervention**.

## The loop

```text
        ┌──────────────────────────────────────────────┐
        │                                              │
        ▼                                              │
   OBSERVE  ──►  COMPARE  ──►  ACT (repair)  ──►  RECORD / emit
   actual        actual vs       idempotent        metric + event
   state         desired         fix, or nothing
        │
        └── fixed interval (e.g. every 5 min), or event-triggered
```

| Phase | Detail |
| ----- | ------ |
| **Observe** | read the actual state from the source of truth |
| **Compare** | diff against the desired state (a record, an event log, an expected total) |
| **Act** | apply an **idempotent** repair; never a blind overwrite |
| **Record** | emit a metric (`mismatch.count`) and an audit event |

> [!warning] A reconciliation loop that lies
> If the loop repairs by **writing the actual state back to the desired state**, it hides bugs instead of fixing them. The repair must move the data *towards* the desired state — and every repair must be **logged**, otherwise you cannot tell whether the system is converging or thrashing.

## Reconciliation vs. retry

| | **Retry** | **Reconciliation** |
| --- | --------- | ------------------ |
| **Trigger** | immediately after a failure, with backoff | a **periodic** schedule |
| **Scope** | a single operation | the whole dataset / entity set |
| **Assumption** | the operation can succeed later | the operation was lost or never issued |
| **Failure it fixes** | transient errors | permanent loss, split-brain, silent drops |
| **Risk** | retry storms, duplicates | scanning load, repair races |
| **Belongs to** | request path | background loop |

> [!important] The two together
> **Retry** means *"it will probably work soon"*. **Reconciliation** means *"we do not know what happened, so compare reality with intent"*. Any system that moves money or owns a state machine needs **both** — the loop is the safety net under the retries.

> [!tip] Implementation rules
> - Make every repair **idempotent** (set to a target value, not increment).
> - Use a **watermark / window** so a run does not scan the whole history.
> - Bound each run (**max items**, **max duration**) so a backlog does not become an outage.
> - Emit a **mismatch metric** — a rising `mismatch.count` is an early warning, long before users complain.
> - Alert on **age of the last successful run**, not only on errors.

> [!info] Next
> Data has the same problem at a different scale → [[46 - Types of Data]].

---

**Index:** [[00 - Index]] · **Prev:** [[44 - Half-Open Connections and Dead Connection Detection]] · **Next:** [[46 - Types of Data]]

#system-design/reliability
