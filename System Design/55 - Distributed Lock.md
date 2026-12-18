---
title: Distributed Lock
chapter: 55
section: Concurrency
tags:
  - system-design
  - distributed-lock
  - concurrency
  - locking
created: 2026-12-16
---

> [!abstract] Chapter 55 — Concurrency
> A **distributed lock** is a mutual-exclusion lock that works **across multiple machines and processes**: only one node at a time may hold it. It is the tool you reach for when the thing that must not be done twice is spread over several instances — stock, a scheduled job, a leader, a wallet — and a plain `lock` in one process is no longer enough.

# 55 — Distributed Lock

## The problem it solves

A normal in-process lock (`lock`, `Monitor`, `SemaphoreSlim`, `sync.Mutex`) only protects **one process**. The moment you run **two replicas** behind a load balancer, each replica has its own lock, so **both can acquire it at the same time**:

```text
        web-1                    web-2
          │                        │
      lock(sku:42) ✔           lock(sku:42) ✔      ← two different locks!
          │                        │
     qty 1 → 0                qty 1 → 0            ← sold twice
```

> [!question] The question
> **How do two independent machines agree on who may do the work right now — without a shared memory address?**

> [!info] Definition
> A **distributed lock** is a shared, expiring ownership record (a "lease") stored in an external system that every node can see. Acquiring it succeeds for **exactly one** caller; everyone else waits, retries, or gives up.

| Property | What it means |
| -------- | ------------- |
| **Mutual exclusion** | at most one holder at any moment |
| **Safety under failure** | if the holder dies, the lock is released (TTL / session) |
| **Liveness** | a blocked caller eventually gets an answer (acquire or timeout) |
| **Ownership** | only the holder can release it — never someone else |
| **Reentrancy (optional)** | the same thread/request may re-enter without deadlocking itself |

## Where the lock lives

| Backend | Primitive | Strengths | Weaknesses |
| ------- | --------- | --------- | ---------- |
| **Redis** | `SET key token NX PX ttl` | fast (sub-ms), simple, ubiquitous | TTL-only; a paused holder can lose it silently |
| **etcd** | lease + transaction (`Compare-and-Swap`) | revision numbers, watches, official lock recipes | ops overhead, smaller footprint |
| **ZooKeeper** | ephemeral **sequential** znodes | session-bound deletion, client ordering | heavier, more JVM ops |
| **Database** | `SELECT … FOR UPDATE`, `sp_getapplock`, unique row | one fewer system; transactional | row-lock latency, connection pressure |
| **Kubernetes Lease** | `coordination.k8s.io/v1` Lease | perfect for "only one replica runs this job" | cluster-scoped, not a hot path |
| **Consul / DynamoDB / S3** | KV + conditional write | managed, no ops | higher p99 latency (10–100 ms) |

> [!important] Pick by what you already run
> Most teams already have **Redis** or a **database**. A Redis lock is the default for short hot-path locks (milliseconds–seconds); a database lock and a **dedicated state machine without locks** are the defaults when the locked work is long and must be transactional.

## How to acquire it correctly

The naive version is broken. The correct Redis recipe is a single atomic command with **both** `NX` (only if not exists) and a TTL:

```text
# 1) acquire: one atomic round trip, never SETNX + EXPIRE separately
SET lock:sku:42  "3f8a-…-token"  NX  PX 30000
      │              │           │     └ expires in 30 s → crash releases it
      │              │           └ only if the key does not exist
      │              └ the unique owner token (never a constant!)
      └ key that encodes what is being protected

# 2) release: compare-and-delete, only the owner may release
-- release.lua — runs atomically on the Redis server
if redis.call("GET", KEYS[1]) == ARGV[1] then
  return redis.call("DEL", KEYS[1])
end
return 0
```

> [!danger] The three classic mistakes
> 1. **`SETNX` then `EXPIRE` as two calls** — crash between them and the lock has *no expiry*: it is held forever.
> 2. **`DEL` without checking the token** — the first holder runs past its TTL, a second holder acquires, then the first calls `DEL` and deletes *the second holder's* lock.
> 3. **A constant value** as the token — when the same request retries, it cannot tell "my lock" from "someone else's lock". Always generate a **unique token** (UUID) per acquisition and release only with it.

```text
   acquire(key, ttl) ──► SET key token NX PX ttl
                          ├─ OK    → you hold the lock
                          └─ nil   → someone else does → wait / retry / fail

   release(key, token) ─► EVAL release.lua 1 key token
                          └─ 1 = released by us · 0 = not ours (ignore)
```

## The expiry problem (the part interviews love)

A TTL is what makes the lock **self-healing** — and also what makes it **unsafe** if the work outlives the lease:

```text
t=0.0s  A acquires lock (ttl 30s), starts work
t=10s   A is paused — GC stop-the-world, VM migration, slow disk, network stall
t=30s   lease expires in Redis
t=31s   B acquires the lock, starts the same work
t=35s   A wakes up and writes to the database   ← now A and B both write  ✗
```

| Mitigation | What it gives you | Limit |
| ---------- | ------------------ | ----- |
| **Short TTL + renew** (heartbeat every TTL/3) | a healthy holder keeps the lock | a pause longer than the TTL still loses it |
| **Fencing token** — a monotonically increasing number issued with the lock, checked by the downstream store | *stale* holders are rejected even after a pause | the resource must honour the token (`WHERE fence < @fence`) |
| **Make the work idempotent** | a duplicate execution is harmless | requires an idempotency key (see [[51 - Idempotency]]) |
| **Watchdog** (renew in a background task) | fewer false expiries | must stop renewing the moment the token is lost |
| **No TTL** (session-based, e.g. ZooKeeper ephemeral znode) | released on disconnect, not on a timer | session timeouts vs. partitions are still trade-offs |

> [!warning] Fencing is the real fix
> A lease gives you **liveness** (work eventually proceeds); a **fencing token** gives you **safety** (no stale writer can commit). The lock holder receives `fence = 7`, then `fence = 8`; the storage rejects any write whose token is lower than the highest it has seen. Without that check, the lock alone is a **best-effort** guess.

## Redlock and its controversy

> [!info] What Redlock is
> **Redlock** acquires the same lock in **N independent Redis masters** (typically 5), counting a success only when a **majority** (≥ 3) grant it within a bounded time. It removes the single-Redis failure point without Redis replication.

| View | Argument |
| --- | -------- |
| **For Redlock** | kills single-node failure; simple client library; widely deployed |
| **Against (Kleppmann)** | clocks, pauses and network delays mean a holder may already have lost the lease — **fencing is still required**; Redlock solves nothing that a proper fencing token does not, while adding complexity |
| **Honest middle** | use single-node Redis + fencing for correctness; use Redlock (or etcd/ZooKeeper) only when you genuinely need "the lock survives a Redis node dying" |

> [!tip] Rule of thumb
> If correctness depends on the lock, then **the database write should also be conditional** (version, fence, unique key). The lock becomes an optimization for contention; the data store remains the referee.

## Designing with distributed locks

| Concern | Design decision |
| ------- | --------------- |
| **Granularity** | lock the **smallest** key that protects the invariant (`sku:42`, not `inventory`) |
| **Contention** | wait with jittered backoff and a timeout; never a tight `while(true)` spin |
| **Fairness** | Redis locks are not FIFO; for order use a **queue per key** (see [[52 - Concurrency - The Last Item Problem]]) or a ZooKeeper sequential znode |
| **Reentrancy** | include an owner id + depth in the value, or forbid nesting entirely (simpler, avoids self-deadlock) |
| **Multi-key** | acquire in a **canonical order** (lower id first) or you will deadlock (A locks 1→2, B locks 2→1) |
| **Long work** | renew (watchdog) or switch from "hold a lock while working" to "claim → confirm → expire" reservation |
| **Failure** | always release in a `finally`; crash safety comes from the TTL; log acquire time and hold duration |
| **Observability** | track lock wait time, acquire failures and **stale-holder detections** (`fence` rejections) |

## Scenario 1 — the last item, across services

> [!example] Inventory on three replicas
> An **Inventory** service runs **3 pods**. A flash sale hits SKU-42 (qty = 1) from 2 000 carts at once. The checkout path now spans the inventory, payment and order services, so a database row lock is not enough — the **decision** is spread across code.
>
> 1. Checkout asks for `lock:sku:42` → `SET lock:sku:42 <token> NX PX 5000`.
> 2. **One** pod gets the lock; the other 1 999 fail and either retry later or receive *sold out*.
> 3. The winner runs the atomic check-and-decrement: `UPDATE inventory SET qty = qty - 1 WHERE sku = '42' AND qty >= 1`.
> 4. It releases via the Lua **compare-and-delete** — never an unconditional `DEL`.
>
> **Why not rely on the lock alone?** The 5 s TTL can expire while the winner is in a GC pause. The `WHERE qty >= 1` clause is the **fence**: even if a stale winner commits after a new winner, the database itself refuses to oversell.

## Scenario 2 — exactly one scheduled job

> [!example] The 03:00 settlement job
> A cron-style job is deployed in every replica. With 5 replicas, it runs 5 times and double-posts 5 settlements — a classic bug, invisible in dev where there is only one replica.
>
> | Approach | How |
> | -------- | --- |
> | **Distributed lock** | job starts → `SET job:settlement <token> NX PX 600000` (10 min). Only the winner runs; losers exit immediately. Renew while running so a slow run does not lose the lease. |
> | **Kubernetes Lease / leader election** | one replica is elected leader and owns the job (`coordination.k8s.io` Lease, or a sidecar with `leader-elect`) |
> | **Database row lock** | `sp_getapplock` / `SELECT … FOR UPDATE` on a single-row `job_registry` table |
> | **Scheduler that owns it** | a dedicated scheduler (Quartz cluster, CronJob `concurrencyPolicy: Forbid`) — no lock code at all |
>
> The goal is **singleton execution**: not "fast", just "once". Forgetting this is how you find **duplicate payouts** after a scale-out.

## Scenario 3 — a wallet transfer and leader-only work

> [!example] Transfer between two wallets, and "who is the leader?"
> **Transfer**: the operation touches **two** keys `wallet:7` and `wallet:9`. Acquire both in a **canonical order** (7 first, then 9) so two opposite transfers cannot deadlock; on partial failure release in reverse order. Where the transfer crosses services, replace the lock with a **saga** (compensation) instead of holding one lock across network calls.
>
> **Leader-only work**: one node must own a partition or a write path. The lease *is* the election: whoever holds `leader:orders` with a renewing TTL is the leader; the rest watch the key and retry. The leader's writes carry a **fencing token**, and the storage rejects tokens behind the highest it has seen (see [[14 - Distributed Systems Challenges]]).
>
> In both cases the lock is an **orchestration guard**, not the source of truth: the ledger/database still enforces the invariant.

## Choosing an alternative

| Instead of a lock | When it is better |
| ----------------- | ----------------- |
| **Atomic DB update** (`WHERE qty >= 1`) | the invariant fits in one statement — the cheapest correct answer ([[52 - Concurrency - The Last Item Problem]]) |
| **Unique constraint / dedup table** | "exactly once" work can be named by a natural key ([[51 - Idempotency]]) |
| **Queue per key / single-writer actor** | serialising the *same* key is the actual requirement ([[12 - Message Queues and Event-Driven Systems]]) |
| **Reserve → confirm → expire** | the work is long but failure-tolerant (cart holds stock for 10 min) |
| **Optimistic version + retry** | contention is low and retries are cheap |
| **Saga / orchestration** | the work spans services and cannot be held under one lock |

> [!important] Locks are a last resort
> A distributed lock is **advisory cooperation**, not a guarantee: a pause, a stale TTL, or a lost packet can always let two nodes believe they own the key. Design so that **the database still rejects the bad write** (atomic predicate, unique constraint, fencing token, or idempotency key). The lock reduces contention; the data store enforces correctness.

> [!tip] Related chapters
> The race-condition foundation → [[52 - Concurrency - The Last Item Problem]]. Why Redis can serve the lock fast → [[53 - Redis and the Single-Thread Question]]. Leader election and split-brain → [[14 - Distributed Systems Challenges]]. Safe retries → [[51 - Idempotency]]. Event ordering and queues → [[12 - Message Queues and Event-Driven Systems]]. The Redis track → **[[00 - Index|Redis]]**.

> [!info] Next
> The optional styling appendix → [[54 - Style Snippet]].

---

**Index:** [[00 - Index]] · **Prev:** [[53 - Redis and the Single-Thread Question]] · **Next:** [[54 - Style Snippet]]

#system-design/concurrency
