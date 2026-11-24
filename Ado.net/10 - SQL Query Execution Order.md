---
title: SQL Query Execution Order
chapter: 10
section: Query Processing and Security
tags:
  - ado-net
  - sql
  - sql-statements
  - query-processing
created: 2026-11-14
---

> [!abstract] Chapter 10 — Query Processing and Security
> You **write** a query in the order `SELECT … FROM … WHERE …`, but the database **executes** it in a different order: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`. Understanding that order explains every alias error you will ever see.

# 10 — SQL Query Execution Order

## The logical order

```text
  WRITTEN ORDER                        EXECUTION ORDER
  ─────────────────────────            ────────────────────────────────────
  1  SELECT   column_a, column_b        1  FROM      table / joins        ← build the row set
  2  FROM     t1                        2  JOIN      ... ON ...           ← combine & filter rows
  3  JOIN     t2 ON t1.a = t2.a         3  WHERE     constraint_expression← filter individual rows
  4  WHERE    constraint_expression     4  GROUP BY  column               ← collapse into groups
  5  GROUP BY column                    5  HAVING    constraint_expression← filter whole groups
  6  HAVING   constraint_expression     6  SELECT    column_a, column_b   ← pick & shape columns
  7  ORDER BY column ASC / DESC          7  DISTINCT                         ← remove duplicates
  8  LIMIT    count;                    8  ORDER BY  column ASC / DESC   ← sort the final rows
                                        9  LIMIT     count (OFFSET)       ← cut the final page
```

> [!info] Two statement shapes
> The source material shows the skeleton twice — once **without** the select-list (the minimal form) and once with an explicit field list, `JOIN … ON` and `LIMIT count;`. Both describe the same pipeline above.

## The full source query

```sql
SELECT DISTINCT character.class,
       AVG(stats.experience_points) AS average_experience
FROM   character
JOIN   stats ON character.character_id = stats.character_id
WHERE  stats.level >= 10
GROUP BY character.class
HAVING AVG(stats.experience_points) > 2000
ORDER BY average_experience DESC
LIMIT  10 OFFSET 5;
```

## The same query, step by step

| # | Step | What happens to the data |
| :-: | ---- | ------------------------ |
| **1** | `FROM character` | the base row set: one row per character |
| **2** | `JOIN stats ON …` | each character is **paired** with its stats row |
| **3** | `WHERE stats.level >= 10` | rows below level 10 are **dropped** *(before grouping)* |
| **4** | `GROUP BY character.class` | the remaining rows are **collapsed** into one row per class |
| **5** | `HAVING AVG(…) > 2000` | **groups** whose average is ≤ 2000 are dropped *(after grouping)* |
| **6** | `SELECT DISTINCT …` | only `class` and the average are kept; duplicates removed |
| **7** | `ORDER BY average_experience DESC` | sorted by the **alias**, i.e. after `SELECT` |
| **8** | `LIMIT 10 OFFSET 5` | skip the first 5 rows, take the next 10 |

> [!tip] The single most useful consequence
> Because **`SELECT` runs after `WHERE`**, a column alias does **not exist yet** inside `WHERE` —
> but it **does** exist in `ORDER BY`, which runs after `SELECT`.
> ```sql
> -- ✗  invalid: "average_experience" is not defined in WHERE
> SELECT AVG(x) AS average_experience FROM t WHERE average_experience > 2000;
>
> -- ✓  repeat the expression...
> SELECT AVG(x) AS average_experience FROM t WHERE AVG(x) > 2000;
>
> -- ✓  ...or use HAVING, which is evaluated after grouping
> SELECT AVG(x) AS average_experience FROM t GROUP BY g HAVING AVG(x) > 2000;
>
> -- ✓  ORDER BY sees the alias, so this is fine
> SELECT AVG(x) AS average_experience FROM t GROUP BY g ORDER BY average_experience DESC;
> ```

> [!warning] `WHERE` vs `HAVING`
> - **`WHERE`** filters **rows**, before `GROUP BY`, and cannot contain aggregates (`SUM`, `AVG`, `COUNT`).
> - **`HAVING`** filters **groups**, after `GROUP BY`, and is *where* aggregate conditions belong.
> Putting an aggregate in `WHERE` is the classic error; putting a plain row filter in `HAVING` is merely slow.

> [!note] `LIMIT` / `OFFSET` across engines
> | Engine | Paging syntax |
> | ------ | ------------- |
> | **SQL Server** | `ORDER BY col OFFSET 5 ROWS FETCH NEXT 10 ROWS ONLY` (SQL Server 2012+) — no `LIMIT` keyword |
> | **PostgreSQL / MySQL / SQLite** | `LIMIT 10 OFFSET 5` |

The remaining risk in every query built from user input: [[11 - SQL Injection]].

---

**Prev:** [[09 - Delete]] · **Next:** [[11 - SQL Injection]]

#ado-net/sql-statements/query-processing
