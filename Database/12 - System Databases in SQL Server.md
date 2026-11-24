---
title: System Databases in SQL Server
chapter: 12
section: SQL Server Essentials
tags:
  - database
  - sql-server
  - system-databases
  - tempdb
created: 2026-11-14
---

> [!abstract] Chapter 12 — System databases in SQL Server
> Every SQL Server instance ships with four system databases — **`master`**, **`msdb`**, **`model`** and **`tempdb`** — and each one carries a different part of the platform's memory.

# 12 — System Databases in SQL Server

> [!quote] Four databases, four jobs
> SQL Server has four main system databases: **`master`**, **`msdb`**, **`model`** and **`tempdb`**.

| Database | What it holds |
| -------- | ------------- |
| **`master`** | **Server-wide configuration** — login information and system-level metadata. |
| **`msdb`** | Information for **scheduling jobs** and **backups**. |
| **`model`** | The **template** used when creating new databases. |
| **`tempdb`** | **Temporary storage** of objects, temporary tables and **session-related** data. |

> [!warning] `tempdb` performance
> Performance considerations include using **fast storage (SSD)** and ensuring **sufficient space** — heavy use of `tempdb` can cause **bottlenecks**. Every session shares it, so contention there slows the whole instance.

> [!info] `model` is a real setting
> Because `model` is copied on every `CREATE DATABASE`, anything placed in `model` (a recovery model, file growth settings, even objects) becomes the **default for every new database**.

> [!tip] `msdb` is the agent's memory
> Job schedules, backup history and operator definitions live in `msdb` — which is why it should be part of your backup strategy, even though it is a *system* database. See [[16 - SQL Server Jobs and Query Optimization]].

---

**Prev:** [[11 - Indexing]] · **Index:** [[00 - Index]] · **Next:** [[13 - SQL Constraints]]

#database/sql-server
