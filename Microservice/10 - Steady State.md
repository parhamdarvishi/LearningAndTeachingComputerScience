---
title: Steady State
chapter: 10
section: System Stability
tags:
  - microservices
  - stability
  - resilience
created: 2026-11-15
---

> [!abstract] Chapter 10 — System Stability
> **For anything you think about, think about its opposite too.** Every growth mechanism needs a matching drain mechanism — otherwise the system is not stable, it is just early.

# 10 — Steady State

## The rule

> [!important] The one rule
> **Whatever increases must also decrease.** For every "fill", design the "empty" **in the same release** — not as a follow-up ticket.

## The two columns

```text
        GROWTH  (what fills the system)          DRAIN  (the opposite)
   ┌────────────────────────────────┐      ┌────────────────────────────────┐
   │ disk filling up                │      │ log rotation                   │
   │ database slowing down          │      │ data purge                     │
   │ I/O errors                     │      │ cache eviction                 │
   │ latency increasing             │      │ queue consumer                 │
   │ server crashing                │      │ (back-pressure, capacity)      │
   └────────────────────────────────┘      └────────────────────────────────┘
      symptom you notice in prod               the mechanism that prevents it
```

| Growth symptom | What is actually accumulating | The drain you forgot |
| -------------- | ----------------------------- | -------------------- |
| **Disk filling up** | Logs, temp files, snapshots | **log rotation**, **data purge**, retention policy |
| **Database slowing down** | Rows, indexes, dead tuples, unbounded tables | **data purge**, archival, partitioning |
| **I/O errors** | Disk at its limit, write amplification | Retention + smaller writes + capacity limits |
| **Latency increasing** | Queues growing, pools saturated, cache misses | See [[11 - Fail Fast]] and [[06 - Bulkhead Pattern]] |
| **Server crashing** | Memory / connections never released | **cache eviction**, connection lifetime, leak detection |

> [!tip] Where this bites in microservices
> A service that *publishes* events but has no consumer ready, or a cache with no eviction policy, is a **Steady State violation** — and it usually gets noticed on a Monday, in production, at the worst possible time.

> [!warning] "It has run for months" is not proof
> Unbounded growth is invisible until it is fatal: 40 GB of logs looks fine on a 500 GB disk until an incident doubles the log rate. Steady state is a **rate** argument (in ≈ out), not an observation that "nothing has broken yet".

See also: [[09 - System Stability Factors]] for the other stability factor, manual fiddling.

---

**Prev:** [[09 - System Stability Factors]] · **Index:** [[00 - Index]] · **Next:** [[11 - Fail Fast]]

#microservices/stability
