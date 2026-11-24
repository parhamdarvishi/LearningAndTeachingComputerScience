---
title: Databases - SQL vs NoSQL, Sharding, Replication and Partitioning
chapter: 9
section: Building Blocks
tags:
  - system-design
  - database
  - sharding
  - replication
created: 2026-11-15
---

> [!abstract] Chapter 9 — Building Blocks
> The database is the first thing that stops scaling. Four techniques are used to push it further: **replication** (copies for reads and failover), **partitioning** (split one table), **sharding** (split data across nodes) and choosing **SQL vs. NoSQL** honestly.

# 9 — Databases

## SQL vs. NoSQL

| Aspect | SQL (relational) | NoSQL |
| ------ | ---------------- | ----- |
| **Model** | Tables, rows, joins | Documents, key-value, wide-column, graph |
| **Schema** | Enforced schema | Flexible / schema-on-read |
| **Transactions** | ACID by default | Often per-document; tunable consistency |
| **Scaling** | Vertical first, then read replicas, then shard | Horizontal by design |
| **Best fit** | Money, inventory, orders — anything needing joins and correctness | High write volume, huge keyspaces, flexible documents |

> [!warning] “NoSQL scales, SQL does not”
> A relational database handles a **very** large volume if the **access pattern** is right. Most "we need NoSQL" problems are really *missing indexes*, *N+1 queries* or *one giant table* problems. Full detail in **[[00 - Index|Database]]**.

## Replication

> [!info] Definition
> Keeping **multiple copies** of the same data on different nodes.

| Pattern | Behaviour | Trade-off |
| ------- | --------- | --------- |
| **Primary → replica** | All writes to the primary, reads from replicas | **Replication lag** — replicas can serve stale reads |
| **Multi-primary** | Writes accepted anywhere | Conflict resolution required |
| **Quorum** | Write/read to a majority | Tunable consistency vs. latency |

- **Benefit:** read scale-out, failover, geographic proximity, backups without stopping the primary.
- **Cost:** lag, divergence, failover time, extra storage.

## Partitioning vs. sharding

> [!info] Two words that are often mixed up
> - **Partitioning** — splitting **one logical dataset** into smaller pieces (by range, hash or list). It can be *inside one server*.
> - **Sharding** — **partitioning across separate nodes/servers**, so each shard has its own CPU, memory and I/O. It is partitioning **plus distribution**.

```text
            ┌──────────── all orders ────────────┐
            │                                    │
      shard A (2024 Q1-Q2)   shard B (2024 Q3-Q4)   shard C (2025 →)
      node 1                 node 2                 node 3
            │                                    │
            └────── application picks the shard by key ──────┘
```

| Decision | Options |
| -------- | ------- |
| **Shard key** | user id, tenant id, region, time bucket |
| **Fan-out risk** | queries hitting every shard are the new bottleneck |
| **Resharding** | consistent hashing avoids moving everything |
| **Hot shards** | one tenant or one celebrity user dominates a shard |

> [!warning] Shard late, shard once
> A bad shard key is far more expensive than a big table. Choose a key that (1) spreads writes evenly, (2) keeps related data together and (3) is present in **almost every query** — otherwise every request becomes a scatter-gather.

> [!info] Next
> The cheapest way to avoid a database round trip at all → [[10 - Caching - Redis, Memcached, When and Why]].

---

**Index:** [[00 - Index]] · **Prev:** [[08 - Overview of API Styles]] · **Next:** [[10 - Caching - Redis, Memcached, When and Why]]

#system-design/building-blocks
