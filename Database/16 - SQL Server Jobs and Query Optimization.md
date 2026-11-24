---
title: SQL Server Jobs and Query Optimization
chapter: 16
section: SQL Server Essentials
tags:
  - database
  - sql-server
  - agent-jobs
  - performance
created: 2026-11-14
---

> [!abstract] Chapter 16 — SQL Server jobs and query optimization
> Automating recurring work with **SQL Server Agent**, and four concrete levers for making queries faster.

# 16 — SQL Server Jobs and Query Optimization

## SQL Server jobs — use cases

> [!quote] Definition
> **SQL Server Jobs** are **automated tasks**, managed through **SQL Server Agent**, that can **run at specified times or intervals**. They can include tasks like **backups**, **data imports/exports**, or **report generation**.

| Use case | Example |
| -------- | ------- |
| **Backups** | Nightly full backup, hourly log backup |
| **Data import / export** | Pulling a nightly feed into a staging table |
| **Report generation** | Materialising a daily summary table |
| **Maintenance** | Index rebuild, statistics update, purging old rows |

> [!tip] Where the jobs live
> Job definitions and schedules are stored in the **`msdb`** system database — see [[12 - System Databases in SQL Server]].

## Optimising a table for faster querying

> [!quote] Four levers
> You can optimise a table by:
> - **adding appropriate indexes**,
> - **partitioning large tables**,
> - **denormalizing data where necessary**,
> - **ensuring that queries are optimised to avoid table scans**.

| Lever | What it fixes |
| ----- | ------------- |
| **Indexes** | Turns a scan into a **seek** (cost model in [[11 - Indexing]]) |
| **Partitioning** | Keeps very large tables manageable; lets the engine skip whole partitions |
| **Denormalisation** | Removes expensive joins at the cost of redundancy |
| **Scan-free queries** | `SARGable` predicates — avoid wrapping indexed columns in functions |

---

**Prev:** [[15 - Tables, Views and Stored Procedures]] · **Index:** [[00 - Index]] · **Next:** [[17 - Stored Procedures vs Functions and Paging]]

#database/sql-server
