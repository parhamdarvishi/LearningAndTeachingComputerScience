---
title: Redis Cluster
chapter: 13
section: High Availability
tags:
  - redis
  - cluster
  - sharding
  - horizontal-scaling
created: 2026-11-15
---

> [!abstract] Chapter 13 — Redis Cluster
> Cluster adds **horizontal scaling** on top of high availability: the keyspace is split into shards, each shard has a primary and replicas, and every node takes part in failure detection.

# 13 — Redis Cluster

## The topology

```text
   ┌──────────────────────┐   ┌──────────────────────┐   ┌──────────────────────┐
   │  Shard 1             │   │  Shard 2             │   │  Shard 3             │
   │  ─────────           │   │  ─────────           │   │  ─────────           │
   │  primary     ──► sla │   │  primary     ──► sla │   │  primary     ──► sla │
   │  (0–5460)            │   │  (5461–10922)        │   │  (10923–16383)       │
   └──────────────────────┘   └──────────────────────┘   └──────────────────────┘
            ▲                           ▲                            ▲
            └───────────── gossip bus: every node knows every node ──┘
                            (data shards, replicated per shard)
```

## What it does

> [!quote] From the source
> Redis Cluster provides **high availability and horizontal scaling**. It **divides the data into shards**, distributed across multiple nodes. **Each shard has a primary node and replicas for fault tolerance**. This allows Redis Cluster to handle **larger datasets** and **higher write throughput**.

| Property | Meaning |
| -------- | ------- |
| **Sharding** | 16384 hash slots (`CRC16(key) mod 16384`) spread over the primaries |
| **Per-shard replication** | Each primary has its own replicas; a replica is promoted when its primary fails |
| **Fault tolerance** | Nodes gossip, and a majority of primaries must agree before a failover |
| **Write throughput** | Writes are split across shards, so throughput scales with node count |
| **Larger datasets** | Data no longer has to fit on one machine's RAM |

> [!quote] Note from the source
> **You use Redis Cluster *OR* Redis Sentinel. You do *NOT* use Redis Sentinel within a Redis Cluster, and a Redis Cluster does *NOT* require Sentinel.**

> [!example] Keys that must live together
> ```bash
> # different slots → a MULTI/EXEC across them is rejected
> SET user:1:name ali
> SET user:1:plan pro
>
> # hash tag forces both keys into the same slot
> MSET {user:1}:name ali {user:1}:plan pro
> ```

> [!warning] Cluster-aware clients only
> A plain single-node client sees `MOVED 5461 …` errors for keys owned by another shard. Use a cluster-aware client. The .NET setup in [[14 - Scripting with Lua and the .NET Client]] is a single container — a Cluster needs a topology of at least **3 primaries**.

> [!danger] Shrinking is not free
> Resharding moves hash slots between nodes while they serve traffic. Plan the shard count up front, keep slot migrations during quiet hours, and monitor `cluster_state` — a `fail` state rejects all writes.

---

**Prev:** [[12 - Redis Sentinel]] · **Index:** [[00 - Index]] · **Next:** [[14 - Scripting with Lua and the .NET Client]]

#redis/high-availability/cluster
