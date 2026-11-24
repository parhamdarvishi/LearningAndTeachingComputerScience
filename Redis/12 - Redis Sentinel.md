---
title: Redis Sentinel
chapter: 12
section: High Availability
tags:
  - redis
  - sentinel
  - failover
  - replication
created: 2026-11-15
---

> [!abstract] Chapter 12 — Redis Sentinel
> Sentinel is the high-availability tool for a **primary-replica** deployment: it **monitors** instances, **detects** failures, and **promotes** a replica automatically.

# 12 — Redis Sentinel

## The deployment

```text
                       ┌──────────┐   ┌──────────┐   ┌──────────┐
                       │Sentinel 1│◄─►│Sentinel 2│◄─►│Sentinel 3│   (quorum,
                       └────┬─────┘   └────┬─────┘   └────┬─────┘    they talk)
                            │  monitor     │  monitor     │
                            ▼              ▼              ▼
                     ┌─────────────────────────────────────────┐
                     │  Redis server      Redis server         │
                     │  (primary)   ────► (replica)            │
                     │       │                             ▲   │
                     │       └────────► (replica) ─────────┘   │
                     └─────────────────────────────────────────┘
```

## What it does

> [!quote] From the source
> Redis Sentinel is a **high availability tool** that **monitors** Redis instances and provides **automatic failover** for a **primary-replica architecture**. When the primary node becomes unavailable, Sentinel **promotes one of the replicas to primary** and **updates the remaining replicas to sync with the new primary**.

> [!quote] Sentinel — four jobs (translated from the Persian source line)
> **Monitoring, detection, protection, and notification.**
> A sentinel continuously checks that the monitored instances are healthy, recognises when they are not, protects the deployment by failing over, and signals the change to clients and operators.

| Job | In practice |
| ---- | ----------- |
| **Monitoring** | `PING` every primary/replica/sentinel; `SDOWN` when one sentinel considers a node down |
| **Detection** | `ODOWN` when the sentinel quorum agrees the node is really down |
| **Protection** | Elect a leader sentinel, promote a replica, reconfigure the other replicas |
| **Notification** | Clients ask `SENTINEL get-master-addr-by-name` and reconnect to the new primary |

> [!example] A minimal sentinel configuration
> ```text
> port 26379
> sentinel monitor mymaster 10.0.0.10 6379 2      # quorum of 2
> sentinel down-after-milliseconds mymaster 5000
> sentinel failover-timeout mymaster 60000
> sentinel parallel-syncs mymaster 1
> ```

> [!warning] Sentinel is not sharding
> Sentinel replicates the **whole dataset** on every node — it solves uptime, not capacity. When the dataset no longer fits one machine, you need the sharding described in [[13 - Redis Cluster]].

> [!danger] Always run an odd number ≥ 3
> A single sentinel is a single point of failure, and two sentinels cannot form a safe majority. Use **3 or 5** sentinels on separate machines, and make sure clients also respect the `sentinel` / `SENTINEL` connection string so they follow the new primary.

---

**Prev:** [[11 - Cluster vs Sentinel]] · **Index:** [[00 - Index]] · **Next:** [[13 - Redis Cluster]]

#redis/high-availability/sentinel
