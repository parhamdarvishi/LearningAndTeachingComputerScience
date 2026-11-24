---
title: Storage Engine
chapter: 2
section: Architecture of a DBMS
tags:
  - database
  - internals
  - storage-engine
  - transactions
created: 2026-11-14
---

> [!abstract] Chapter 02 — The storage engine
> The beating heart of the database for the **physical management of data**: the **transaction manager**, the **lock manager**, the **access methods**, the **buffer manager** and the **recovery manager**.

# 02 — Storage Engine

## 3. Storage (the physical layer)

This is the part of the database that touches real bytes on real hardware. It is made of five vital components.

| Component | Responsibility |
| --------- | -------------- |
| **Transaction Manager** | Guarantees transactions run **consistently** — e.g. per the **ACID** principles — and that the database never lands in an *inconsistent* (corrupt) state. |
| **Lock Manager** | Prevents **concurrent** interference — e.g. if two people try to change the same record at the same time. |
| **Access Methods** | How data is **organised on disk** — e.g. with a **B-Tree** structure or an **LSM-Tree** structure. |
| **Buffer Manager** | Keeps hot data in **memory (RAM)** so the system stays fast. |
| **Recovery Manager** | After a failure (e.g. a power cut) brings the database back to its last **healthy** state using the **log**. |

> [!info] Transactions and locks work together
> `Transaction Manager` + `Lock Manager` are a team: their cooperation is what makes **concurrency control** actually happen.

> [!tip] Logical integrity vs physical integrity
> The **transaction manager** protects *logical* integrity (all-or-nothing, no in-between state), while the **lock manager** protects *physical* integrity (two writers never overwrite each other's rows).

> [!warning] Why access methods matter
> Disk access is **slow**. Access methods decide how many times the engine has to knock on the disk's door — the fewer, the faster the system.

---

**Prev:** [[01 - Architecture of DBMS]] · **Index:** [[00 - Index]] · **Next:** [[03 - Memory vs Disk-Based DBMS]]

#database/storage-engine
