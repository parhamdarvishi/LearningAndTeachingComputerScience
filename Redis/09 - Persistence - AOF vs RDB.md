---
title: Persistence - AOF vs RDB
chapter: 9
section: Durability and Memory
tags:
  - redis
  - persistence
  - rdb
  - aof
  - durability
created: 2026-11-15
---

> [!abstract] Chapter 09 — Data persistence and durability guarantees
> Redis is an in-memory database, so persistence is a **choice with trade-offs**: **RDB** snapshots versus the **AOF** write log.

# 09 — Persistence — AOF vs RDB

## The two mechanisms

```text
        ┌──────────────────────── Redis persistence ────────────────────────┐
        │                                                                   │
        │   AOF  (Append-Only File)          RDB  (Redis Database)          │
        │   ───────────────────────          ─────────────────────          │
        │   record every write operation     capture snapshots of the       │
        │   in a log file                    dataset at specified intervals │
        │                                                                   │
        │   recover by replaying the log      recover by loading the file   │
        │                                                                   │
        │   ✔ maximal durability             ✔ faster recovery              │
        │   ✔ no data gap (per fsync)        ✔ compact, resource efficient  │
        │   ✘ larger file                    ✘ loses data since last        │
        │   ✘ slower recovery                  snapshot                     │
        └───────────────────────────────────────────────────────────────────┘
```

## The challenge

> [!quote] From the source
> Redis is an **in-memory database**. By default, if the server crashes without persistence enabled, **all your data is gone**. While Redis offers persistence options (**RDB** and **AOF**), understanding their **trade-offs** and ensuring proper configuration for data durability is critical and often overlooked.

## RDB — Redis Database

> [!quote] From the source
> **Point-in-time snapshots** of your dataset. It is **great** for backups and **disaster recovery**, as it is a compact file. However, if Redis crashes **between snapshots**, you lose data since the last snapshot.

> [!example] Snapshot configuration
> ```text
> save 900 1      # snapshot if ≥ 1 key changed in 900s
> save 300 10     # snapshot if ≥ 10 keys changed in 300s
> save 60  10000  # snapshot if ≥ 10000 keys changed in 60s
> dbfilename dump.rdb
> ```

## AOF — Append Only File

> [!quote] From the source
> Logs **every** write operation received by the server. You can configure the **fsync policy** (`always`, `everysec`, `no`). **`everysec`** is a common compromise, but even then a crash can lead to the loss of **up to one second** of data.

| `appendfsync` | Data loss window | Cost |
| ------------- | ---------------- | ---- |
| **`always`** | ~none — every write is flushed before the reply | Safest, significantly slower — the note in the source |
| **`everysec`** | up to **1 second** | The usual compromise: fast, predictable |
| **`no`** | whatever the OS buffered | Fastest, but the OS decides when to flush |

> [!warning] `always` is safest but slower
> **Note from the source:** `always` is the safest policy but it is **significantly slower**, because every write waits for the disk. Use it only when losing a single command is unacceptable.

> [!tip] Best of both worlds
> Run **both**: AOF for durability and RDB for fast restarts and backups. On restart Redis prefers the AOF when `aof-use-rdb-preamble` / the append-only setup is enabled, and RDB remains a clean point-in-time file to ship off the box.

> [!success] Decision guide
> | Requirement | Choose |
> | ----------- | ------ |
> | Pure cache, data can be rebuilt | **Neither** — or only RDB for warm restarts |
> | Periodic backups, fast recovery | **RDB** |
> | At most ~1s of loss acceptable | **AOF `everysec`** |
> | No loss acceptable, latency tolerated | **AOF `always`** |

---

**Prev:** [[08 - Search Autocompletion]] · **Index:** [[00 - Index]] · **Next:** [[10 - Memory Management and Eviction Policies]]

#redis/durability/persistence
