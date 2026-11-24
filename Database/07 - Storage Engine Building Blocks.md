---
title: Storage Engine Building Blocks
chapter: 7
section: Data Layout and Files
tags:
  - database
  - internals
  - storage-engine
  - buffering
created: 2026-11-14
---

> [!abstract] Chapter 07 — Storage engine building blocks
> Three decisions that shape a storage engine: do writes go through a **buffer in RAM**, are records **mutable in place**, and are records kept **ordered** on disk?

# 07 — Storage Engine Building Blocks

## 1. Buffering — do the data pass through RAM before hitting disk?

Because **disk is slow**, the engine has two good reasons to buffer:

- it can **collect several changes** into one batch;
- it can then **write them all at once**.

> [!tip] The trade-off
> Batching writes makes the disk **much** happier — but the data lives in RAM for a while, so a crash before the flush is exactly the case the **log** (see [[04 - Durability]]) exists to cover.

## 2. Mutability — can a record be changed in place?

A storage engine has to answer a simple question: *when a row changes, is the old bytes region overwritten, or is a new version written somewhere else?*

| Style | Behaviour | Consequence |
| ----- | --------- | ----------- |
| **Mutable** | The record is updated **in place** | Small writes, but scattered updates and in-place locks |
| **Immutable / append-only** | A **new version** is appended; the old one is superseded | Excellent write throughput, but it needs **tombstones** and **garbage collection** (see [[06 - Storing Data in Files]]) |

## 3. Ordering — are the records kept sorted?

| Style | Behaviour | Consequence |
| ----- | --------- | ----------- |
| **Ordered** | Records are stored **sorted by a key** | Fast **range scans**; insertion must find the right place |
| **Unordered** | Records are appended **wherever there is free space** | Very fast inserts; needs an **index** to find anything |

> [!info] Why these three questions matter
> *Buffering*, *mutability* and *ordering* together explain almost every behaviour described earlier: why writes are batched, why deletes are only marked, and why some engines are great for point lookups while others are great for range queries.

---

**Prev:** [[06 - Storing Data in Files]] · **Index:** [[00 - Index]] · **Next:** [[08 - Database Types]]

#database/storage-engine
