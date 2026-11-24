---
title: Why Aggregates
chapter: 39
section: Aggregates
tags:
  - ddd
  - aggregate
  - invariants
  - concurrency
created: 2026-11-14
---

> [!abstract] Chapter 39 — Aggregates
> Four concrete benefits: **atomic invariants**, **reduced coupling**, **manageable concurrency** and **clear homes for repositories and events**.

# 39 — Why Aggregates?

## The four reasons

> [!important] Why we draw aggregate boundaries
> 1. **Keep invariants consistent atomically** (within a single transaction).
> 2. **Reduce coupling** by hiding internals behind the root.
> 3. **Make concurrency manageable** (smaller write hotspots).
> 4. **Give you clear places for repositories and domain events.**

## 1. Atomic invariants

```text
   ┌────────────── Order ───────────────┐
   │  total = Σ lines                   │
   │  lines.Count ≥ 1                   │
   │  status ≠ Confirmed  ⇒ no edits    │
   └────────────────────────────────────┘
        all of these are true — or none are
```

| Without an aggregate | With an aggregate |
| -------------------- | ----------------- |
| "The order total must equal the sum of the lines" is a service's responsibility | The root recalculates on every change |
| A crash between two updates leaves a wrong total | One transaction, one save |

## 2. Reduced coupling

> [!info] Hiding internals
> External code holds a reference to the **root** only. It cannot reach into `OrderLine` and mutate it, so the internals can be **refactored freely** without touching a single caller.

| Before | After |
| ------ | ----- |
| `order.Lines.Clear(); order.Lines.Add(...)` | `order.ReplaceLines(...)` |
| Every caller knows the internal list | The root owns its representation |

## 3. Manageable concurrency

> [!example] Smaller hotspots
> If the aggregate is **one order**, two customers confirm two different orders → **no contention**. If the aggregate were "all orders of the day", every confirmation would fight for the same row.

| Aggregate size | Contention |
| -------------- | ---------- |
| Too large | Every write locks everything |
| Right size | Only writes to **the same aggregate** conflict |
| Too small | Invariants must be enforced across aggregates → eventual consistency everywhere |

> [!tip] Optimistic concurrency
> Add a `RowVersion` / `ConcurrencyToken` to the aggregate root. A conflict then means *"somebody changed this same aggregate"* — which is exactly the granularity you want to detect.

## 4. Clear homes for repositories and events

| Element | Boundary |
| ------- | -------- |
| **Repository** | One per **aggregate root** — not per entity ([[41 - Golden Rules]]) |
| **Domain event** | Raised by the **root**, describing something that happened to the aggregate ([[42 - Domain Events]]) |
| **Transaction** | Commits exactly one aggregate |

> [!info] Next
> How aggregates talk to each other — inside and across contexts — is the subject of [[40 - Communication between Aggregates]].

---

**Prev:** [[38 - Aggregates]] · **Index:** [[00 - Index]] · **Next:** [[40 - Communication between Aggregates]]
