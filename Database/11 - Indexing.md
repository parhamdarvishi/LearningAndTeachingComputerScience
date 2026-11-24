---
title: Indexing
chapter: 11
section: Schema and Indexing
tags:
  - database
  - indexing
  - performance
  - sql-server
created: 2026-11-14
---

> [!abstract] Chapter 11 — Indexing
> What an index costs and what it buys: the **types of access** it enables, the **time** it saves (and spends) on reads, inserts and deletes, the **space** it consumes, and the columns that deserve one.

# 11 — Indexing

## The five things an index is measured by

> [!info] 1. Access types
> The kinds of access the index makes possible — such as a **value-based search** (equality) or **range access**.

> [!info] 2. Access time
> The time needed to **find a particular data element, or a set of elements**.

> [!info] 3. Insertion time
> The time taken to **find the appropriate space and insert new data** — the index has to be maintained too.

> [!info] 4. Deletion time
> The time taken to **find an item and delete it**, as well as to **update the index structure**.

> [!info] 5. Space overhead
> The **additional space** the index itself requires.

## The balance

| Operation | With an index | Without an index |
| --------- | ------------- | ---------------- |
| `SELECT … WHERE key = ?` | **Fast** — direct access | Full scan |
| `INSERT` | Slower — the index must be updated | Fast |
| `DELETE` | Slower — the index must be updated | Fast |
| Disk space | **Extra** — the overhead | None |

> [!note] Rule of thumb
> **Indexing should be applied based on the columns frequently used in `WHERE`, `JOIN` and `ORDER BY` clauses.**

> [!tip] Reading this together with the layout chapter
> An index is exactly the *"map"* described in [[06 - Storing Data in Files]]: it trades **space** and **write time** for **read time**. For how ordered data removes an extra disk seek, see [[15 - Tables, Views and Stored Procedures]] (index-organized tables).

---

**Prev:** [[10 - Schema and Schemaless]] · **Index:** [[00 - Index]] · **Next:** [[12 - System Databases in SQL Server]]

#database/indexing
