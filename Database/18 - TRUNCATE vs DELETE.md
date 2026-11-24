---
title: TRUNCATE vs DELETE
chapter: 18
section: SQL Server Essentials
tags:
  - database
  - t-sql
  - ddl
  - dml
created: 2026-11-14
---

> [!abstract] Chapter 18 — `TRUNCATE` vs. `DELETE`
> Both empty a table, but one is **DDL** and the other is **DML** — and that single difference explains the performance, the triggers, the rollback and the restrictions.

# 18 — TRUNCATE and DELETE

> [!quote] The six differences
> `TRUNCATE` removes **all rows** without logging individual deletions; `DELETE` removes rows **by condition**. Everything below follows from that.

| Aspect | **`TRUNCATE`** | **`DELETE`** |
| ------ | -------------- | ------------ |
| **Operation type** | **DDL** (Data Definition Language) — removes all rows without logging individual row deletions | **DML** (Data Manipulation Language) — removes rows based on a condition, or all rows if no condition is given |
| **Performance** | **Faster** — no per-row deletion logs, and it **resets the identity seed** | **Slower** — logs each deleted row and keeps transaction logs for rollback |
| **Conditions** | **No filtering** — always removes **all** rows | Allows filtering with a **`WHERE`** clause |
| **Triggers** | Does **not** activate `AFTER DELETE` triggers | **Activates** `AFTER DELETE` triggers if defined |
| **Rollback** | Can be rolled back **if used within a transaction** | **Always** supports rollback — it is fully logged |
| **Usage restrictions** | **Cannot** be used on tables referenced by a **foreign-key constraint** | **Can** be used on tables with foreign keys, but requires proper **cascading** or constraint handling |

```sql
-- DELETE: logged, filtered, fires triggers, always rollback-able
DELETE FROM dbo.OrderLines WHERE OrderId = 1001;

-- TRUNCATE: DDL, all rows, no AFTER DELETE trigger, resets IDENTITY
TRUNCATE TABLE dbo.LogEntries;
```

> [!warning] The trap people fall into
> Because `TRUNCATE` is *"not row-logged"*, it is easy to assume it is **not recoverable**. Inside a transaction it **can** be rolled back — so a stray `TRUNCATE` in a transaction is recoverable, while the same statement outside one is not. Also note that `TRUNCATE` **fails** on a table referenced by a foreign key (see [[13 - SQL Constraints]]).

> [!tip] Choosing between them
> - Clearing **everything** in a large staging table → `TRUNCATE` (fast, resets identity).
> - Removing **some** rows, or needing triggers/audit → `DELETE`.

---

**Prev:** [[17 - Stored Procedures vs Functions and Paging]] · **Index:** [[00 - Index]] · **Next:** [[19 - Style Snippet]]

#database/t-sql
