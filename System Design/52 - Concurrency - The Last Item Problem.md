---
title: Concurrency - The Last Item Problem
chapter: 52
section: Concurrency
tags:
  - system-design
  - concurrency
  - locking
created: 2026-11-15
---

> [!abstract] Chapter 51 — Concurrency
> *"Why doesn't a company sell the last item to two people? How do large companies make sure the last item is not sold twice?"* The answer is **atomic updates, optimistic locking and concurrency control** — and the same three tools solve the wallet race condition at 1 000 requests per second.

# 52 — Concurrency

## The question

> [!question] The last-item problem
> **Why is the last item not sold to two people? How do large companies make sure the last item is not sold twice?**
>
> To control this situation, systems typically use **techniques such as**:
> - **Atomic database updates**
> - **Optimistic locking**
> - **Concurrency control**

## The race condition

```text
inventory.qty = 1

  TX A: read qty = 1                                  ← both read 1
  TX B: read qty = 1
  TX A: check 1 >= 1 ✔  → write qty = 0  → COMMIT     ← A wins
  TX B: check 1 >= 1 ✔  → write qty = 0  → COMMIT     ← B also wins  ✗
                                           sold twice
```

| Fix | How |
| --- | --- |
| **Atomic decrement** | `UPDATE inventory SET qty = qty - 1 WHERE sku = @s AND qty >= 1` — one statement, 0 rows affected means sold out |
| **Optimistic locking** | `UPDATE … SET qty = qty - 1, version = version + 1 WHERE sku = @s AND version = @v` — retry on 0 rows |
| **Pessimistic locking** | `SELECT … FOR UPDATE` (row lock held for the transaction) |
| **Unique constraint** | the second reservation insert fails at the database |
| **Distributed lock** | Redis / DB lock per SKU when the check spans services |
| **Reserve then confirm** | create a short-lived reservation, expire it if unpaid |
| **Queue per SKU** | serialise the operations that touch the same key |

> [!important] Push the decision into one atomic step
> The bug is always **read → decide → write** across two round trips. Either do it in one statement (`WHERE qty >= 1`), or let the database detect the conflict (version / unique constraint) and retry.

## The wallet scenario

> [!example] Wallet service at 1 000+ requests/second
> A `Wallet` service must handle `Deposit`, `Withdraw` and `Transfer` at **more than 1 000 requests per second**. These operations run **concurrently on the same wallet**, so a **race condition** is likely.
>
> **How do you balance data consistency and throughput against latency?**

| Strategy | Consistency | Throughput | Note |
| -------- | ----------- | ---------- | ---- |
| Row lock per wallet (`FOR UPDATE`) | strong | limited — serialises per wallet | simple, correct |
| Optimistic version + retry | strong | good, but retries under contention | retry budget needed |
| Atomic `UPDATE … SET balance = balance - @x WHERE balance >= @x` | strong | very good | no read-modify-write |
| **Per-wallet serialisation** (single-consumer queue / actor) | strong | high, parallel **across** wallets | the standard answer |
| Ledger append + asynchronous balance projection | eventual | very high | reads may lag; audit is perfect |

> [!tip] The usual production shape
> **Append-only ledger** (immutable double-entry rows, the source of truth) **+** an idempotency key per operation **+** per-wallet serialisation for the balance check. Throughput scales because different wallets are independent; consistency holds because each wallet is handled by one writer at a time.

> [!danger] Transfers are not local
> A transfer touches **two** wallets — it needs an ordering (lock the lower id first) to avoid deadlocks, or a saga with compensation when it crosses services. See **[[00 - Index|Architecture]]** `32 – Orchestration vs Choreography`.

> [!info] Next
> Why Redis, a single-threaded server, handles all of this fast → [[53 - Redis and the Single-Thread Question]]; the lock that spans machines → [[55 - Distributed Lock]].

---

**Index:** [[00 - Index]] · **Prev:** [[51 - Idempotency]] · **Next:** [[53 - Redis and the Single-Thread Question]]

#system-design/concurrency
