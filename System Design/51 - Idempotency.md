---
title: Idempotency
chapter: 51
section: API and Integration
tags:
  - system-design
  - idempotency
  - reliability
created: 2026-11-15
---

> [!abstract] Chapter 50 — API and Integration
> **Idempotency** means that performing the same operation twice has the **same effect as performing it once**. In a world of retries, redeliveries and duplicate events, it is the property that separates a reliable system from one that charges customers twice.

# 51 — Idempotency

> [!quote] Definition
> An operation is **idempotent** when applying it **N times** leaves the system in the **same state** as applying it **once**.

| Operation | Idempotent? | Why |
| --------- | :---------: | --- |
| `GET /orders/42` | ✔ | read only |
| `PUT /orders/42 {status:"paid"}` | ✔ | sets an absolute value |
| `DELETE /orders/42` | ✔ | already deleted = same state |
| `POST /orders` | ✘ | creates a second order |
| `POST /wallet/withdraw 100` | ✘ | **dangerous** |
| `x = 5` | ✔ | assignment |
| `x = x + 5` | ✘ | increment |

## Why it matters

> [!warning] The three sources of duplicates
> 1. **Client retries** after a timeout — the request may have succeeded.
> 2. **Broker redelivery** — at-least-once messaging delivers the same message again.
> 3. **Network duplication / user double-click** — two identical requests in flight.

> [!danger] The classic bug
> A payment call times out. The client retries. Both requests reach the service. The customer is charged **twice**, and no log line looks wrong. This is why every money-moving endpoint needs an idempotency key.

## How to make an operation idempotent

| Technique | How |
| --------- | --- |
| **Idempotency key** | client sends a unique key; the server stores `key → result` and replays the stored result for repeats |
| **Natural key / unique constraint** | `UNIQUE(order_id, payment_id)` makes the duplicate fail harmlessly |
| **Upsert** | `INSERT … ON CONFLICT DO NOTHING/UPDATE` |
| **Set, not increment** | send the **target state**, not the delta |
| **Version / ETag** | reject stale writes (`If-Match`) |
| **Dedup table / store** | keep processed message ids for a retention window |
| **State machine guard** | only allow `Pending → Paid`, never `Paid → Paid` |

```text
POST /payments
Idempotency-Key: 9f1c2b7e-…

  1. look up key ──► found?  ─► return the stored response (same status, same body)
  2. not found  ──► acquire lock on key
  3. execute    ──► store { key, request-hash, response, status }
  4. release lock ─► return response
```

> [!important] The key belongs to the client, the storage belongs to the server
> The client generates the key **per logical attempt** (one key for one checkout, reused across its retries). The server stores key **and a hash of the request body** — the same key with a *different* body is a client bug and must be rejected (`422`).

## Rules of thumb

- **Retries are safe only on idempotent operations** — otherwise add a key.
- **Key retention** must outlive the maximum retry window (24 h is a common default).
- **Asynchronous consumers** need their own dedup; the broker's guarantee ends at delivery.
- **Make the repair idempotent too** — reconciliation loops re-run.

> [!tip] Related chapters
> Retries and circuit breakers → [[19 - Resiliency Patterns]]. Distributed consistency → [[13 - CAP Theorem and Consistency Models]]. Reconciliation → [[45 - Reconciliation and the Reconciliation Loop]].

> [!info] Next
> The concurrency problem behind "the last item" → [[52 - Concurrency - The Last Item Problem]].

---

**Index:** [[00 - Index]] · **Prev:** [[50 - API Gateways]] · **Next:** [[52 - Concurrency - The Last Item Problem]]

#system-design/api
