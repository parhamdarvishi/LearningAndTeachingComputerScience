---
title: Tables, Views and Stored Procedures
chapter: 15
section: SQL Server Essentials
tags:
  - database
  - sql-server
  - views
  - indexing
created: 2026-11-14
---

> [!abstract] Chapter 15 — Tables, views and stored procedures
> Three interview-standard comparisons: **table vs. view**, **stored procedure vs. view**, and **clustered vs. non-clustered index**.

# 15 — Tables, Views and Stored Procedures

## Table vs. view

> [!quote] The difference
> A **table** is a **physical storage of data** in a database, whereas a **view** is a **virtual table based on a `SELECT` query**. Views do **not** store data themselves; they **display data from the underlying tables** and can **simplify complex queries** or **restrict access to specific data**.

| | **Table** | **View** |
| - | --------- | -------- |
| Stores data? | **Yes** — physically | **No** — it is a stored query |
| Data lives in | The table itself | The underlying tables |
| Purpose | Persistence | Simplification, security, reuse |

## Stored procedure vs. view

> [!quote] The difference
> A **stored procedure** is a **compiled group of SQL statements** that can **accept input parameters**, **perform operations** and **return results**. Unlike views, stored procedures can include **logic** such as **loops**, **conditional statements** and **error handling**.

| | **View** | **Stored procedure** |
| - | -------- | -------------------- |
| Parameters | No | **Yes** — input (and output) |
| Logic (loops, `IF`, `TRY…CATCH`) | No | **Yes** |
| Can modify data | Only through simple updatable views | **Yes** — `INSERT`, `UPDATE`, `DELETE` |
| Used like a table in `SELECT` | **Yes** | No — it is `EXEC`uted |

## Clustered vs. non-clustered index

> [!quote] The difference
> A **clustered index** determines the **physical order of data** in the table and is usually created on the **primary key**. A table can have **only one** clustered index. A **non-clustered index**, on the other hand, maintains a **separate structure** from the data and allows for **multiple** non-clustered indexes on a table.

| | **Clustered** | **Non-clustered** |
| - | ------------- | ----------------- |
| Physical order of rows | **Determined by the index** | Random — the data stays where it was |
| How many per table | **One** | **Many** |
| Reading a row | Directly — the data *is* the index | Two steps: read the index, then follow the pointer to the data |
| Range queries | **Fast** | Fast, but a second hop to the data |

> [!tip] Seen from the storage-engine chapters
> The clustered index is the *"sorted library"* layout — the map and the books are in the same place, so one disk seek answers the query. The non-clustered index costs an extra seek. Compare with the cost model in [[11 - Indexing]] and the index-organized tables described in [[06 - Storing Data in Files]].

---

**Prev:** [[14 - Table-Valued Functions, CTE and ROW_NUMBER]] · **Index:** [[00 - Index]] · **Next:** [[16 - SQL Server Jobs and Query Optimization]]

#database/sql-server
