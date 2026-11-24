---
title: Cluster vs Sentinel
chapter: 11
section: High Availability
tags:
  - redis
  - sentinel
  - cluster
  - high-availability
  - sharding
created: 2026-11-15
---

> [!abstract] Chapter 11 — Cluster vs. Sentinel
> Two different answers to two different problems: **Sentinel** keeps one dataset available, **Cluster** keeps one dataset available *and* spread across machines. They are alternatives, not layers.

# 11 — Cluster vs. Sentinel

## The comparison at a glance

| | **Redis Sentinel** | **Redis Cluster** |
| --- | --- | --- |
| **Problem solved** | **High availability** — automatic failover | **High availability + horizontal scaling** — sharding |
| **Topology** | 1 primary + N replicas + sentinel quorum | N shards; each shard has a primary + replicas |
| **Data** | One copy of the whole dataset per shard | Split into **16384 hash slots** across nodes |
| **Failover** | Sentinel promotes a replica | Cluster nodes vote and promote a replica of the failed shard |
| **Client** | Talks to Sentinel for the current primary address | Cluster-aware client follows `MOVED` / `ASK` redirects |
| **Grouped `MULTI`** | Supported | Only within one hash slot (use `{hashtag}` keys) |
| **When to reach for it** | Your dataset fits one node and you need uptime | The dataset or write throughput no longer fits one node |

```text
      SENTINEL                                CLUSTER
  ┌────────────────────┐              ┌───────────┐  ┌───────────┐  ┌───────────┐
  │ Primary  (writes)  │              │ Shard 1   │  │ Shard 2   │  │ Shard 3   │
  │        │           │              │ primary   │  │ primary   │  │ primary   │
  │        ▼ replicas  │              │   │repl.  │  │   │repl.  │  │   │repl.  │
  └────────────────────┘              └───────────┘  └───────────┘  └───────────┘
  sentinels vote on failover          keys spread by hash slot, each shard
                                      keeps its own replicas for failover
```

> [!quote] Note from the source
> **You use Redis Cluster *OR* Redis Sentinel. You do *NOT* use Redis Sentinel within a Redis Cluster, and a Redis Cluster does *NOT* require Sentinel.**

> [!warning] The most common misconception
> Sentinel is **not** a monitoring add-on for a Cluster. A Cluster does its own failure detection and failover; adding sentinels to it is a misconfiguration, not an upgrade.

> [!info] Reference
> [Understanding Redis high availability — Cluster vs. Sentinel](https://medium.com/@khandelwal.praful/understanding-redis-high-availability-cluster-vs-sentinel-420ecaac3236) — the article the source points to.

## Where each is covered next

| Note | Subject |
| ---- | ------- |
| [[12 - Redis Sentinel]] | Monitor, detect, protect, act — failover in a primary-replica setup |
| [[13 - Redis Cluster]] | Sharding, replicas per shard, larger datasets and write throughput |

---

**Prev:** [[10 - Memory Management and Eviction Policies]] · **Index:** [[00 - Index]] · **Next:** [[12 - Redis Sentinel]]

#redis/high-availability/comparison
