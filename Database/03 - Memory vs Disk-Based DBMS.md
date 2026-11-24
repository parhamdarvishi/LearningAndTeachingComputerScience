---
title: Memory vs Disk-Based DBMS
chapter: 3
section: Memory, Disk and Durability
tags:
  - database
  - internals
  - in-memory
  - durability
created: 2026-11-14
---

> [!abstract] Chapter 03 — Memory- vs disk-based DBMS
> The single difference between the two families is **where the primary copy of the data lives**: in **RAM** or on **disk**. Then: why RAM is attractive, why not everything runs in memory, and what **NVM** is changing.

# 03 — Memory- Versus Disk-Based DBMS

## 1. Where the main data lives

| Family | Where the data lives | What the rest is for |
| ------ | -------------------- | -------------------- |
| **In-Memory DBMS** | The main data sits in **RAM**. | Disk is used **only** for **logging** and for preventing data loss — i.e. **recovery**. |
| **Disk-Based DBMS** | Almost all data lives on **disk (HDD / SSD)**. | **RAM** acts as a **buffer** (`Caching`) — purely to speed up access, a kind of temporary storage. |

## 2. Why RAM? (advantages)

> [!success] Three reasons
> - **Speed** — access to RAM is **several orders of magnitude faster** than disk.
> - **Programming simplicity** — memory management is largely abstracted by the operating system; allocating and freeing memory is simple.
> - **No disk complexity** — managing data on disk is much harder: the programmer has to deal with references, serialisation formats, free space and data **fragmentation**.

## 3. Why isn't everything in-memory? (limitations)

> [!danger] RAM forgets
> - **Volatility** — if the power is cut or the system crashes, RAM loses its information: this is the loss of **durability**.
> - **Cost** — RAM is **much more expensive** than disk.
> - **Maintenance** — there are workarounds such as **UPS** (backup batteries) so memory is not wiped, but they are costly and need operational expertise. That is why disks are still more economical and easier to maintain.

## 4. The future: NVM

**Non-Volatile Memory (NVM)** is meant to be the **bridge between RAM and disk**:

- information is **not lost when the power goes out**;
- speed is very high, with **byte-level** access (like RAM).

This technology is gradually erasing today's gap between read and write speed in modern systems.

---

**Prev:** [[02 - Storage Engine]] · **Index:** [[00 - Index]] · **Next:** [[04 - Durability]]

#database/in-memory
