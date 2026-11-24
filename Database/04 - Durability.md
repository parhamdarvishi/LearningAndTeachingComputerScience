---
title: Durability
chapter: 4
section: Memory, Disk and Durability
tags:
  - database
  - internals
  - durability
  - recovery
created: 2026-11-14
---

> [!abstract] Chapter 04 — Durability
> How an in-memory database survives a power cut (**log** and **backup**), how **checkpointing** keeps recovery short, why an *"in-memory database"* is **not** just a big disk database with a cache, and when in-memory actually makes sense.

# 04 — Durability

## 1. Guaranteeing durability in in-memory systems

Because **RAM is wiped when the power goes out**, these systems use two main techniques to keep the data safe:

> [!example] Log (`Write-ahead log`)
> Every operation, **before it becomes final** (`Commit`), is written to a file on disk called the **log**.

> [!example] Backup
> The database periodically writes a **backup copy** of its state to disk.

## 2. Checkpointing (recovery point)

This is one of the key ideas for making the system fast.

> [!info] The idea
> Instead of — every time the system starts — reading the whole giant log from beginning to end (**which takes a very long time**), from time to time the system takes a **"snapshot"** of the current state of the database.
>
> After that snapshot is taken, the old log entries that had already been applied are thrown away.

> [!success] Benefits
> - Recovery time becomes **very short**: after a failure the system does not have to replay the whole history.
> - Clients are **not blocked** while the backup is refreshed.

## 3. "Big database on disk **with a cache**" ≠ "in-memory database"

> [!warning] The author's warning
> Do not assume that a database keeping **all of its data in RAM cache** is the same thing as an **in-memory database**. The real difference is **in the data structures**.

| | **Disk-specific structure** | **Memory-specific structure** |
| --- | --- | --- |
| **Shape** | Optimised for *reading from disk* — **wide and short trees**, to minimise trips to disk (especially random access). | Memory is so fast that structures which would be catastrophic on disk become usable — e.g. **heavy use of pointers**. |
| **Cost per access** | Every visit needs a `Page` to be fetched. | Random access is cheap. |
| **Serialisation overhead** | The data must constantly be **serialised** so it fits into a `Page`. | You work **directly with memory addresses** (`Pointer`) — much faster. |

## 4. When does in-memory make sense?

> [!tip] The rule of thumb
> Using an in-memory database is **reasonable when your entire data set fits in memory**. The author's point is exactly that: fit in RAM → in-memory; does not fit → *disk is still the right answer*.

---

**Prev:** [[03 - Memory vs Disk-Based DBMS]] · **Index:** [[00 - Index]] · **Next:** [[05 - Column vs Row-Oriented DBMS]]

#database/durability
