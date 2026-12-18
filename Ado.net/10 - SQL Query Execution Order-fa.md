---
title: ترتیب اجرای Query در SQL
lang: fa
dir: rtl
chapter: 10
section: پردازش Query و امنیت
tags:
  - ado-net
  - sql
  - sql-statements
  - query-processing
created: 2026-11-14
---

> [!abstract] فصل ۱۰ — پردازش Query و امنیت
> یک query را به ترتیب `SELECT … FROM … WHERE …` **می‌نویسید**، اما پایگاه داده آن را به ترتیب دیگری **اجرا** می‌کند: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`. فهمیدن همین ترتیب، هر خطای alias را که خواهید دید توضیح می‌دهد.

# ۱۰ — ترتیب اجرای Query در SQL

## ترتیب منطقی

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

> [!info] دو شکل دستور
> مطالب منبع اسکلت را دو بار نشان می‌دهد — یک بار **بدون** select-list (شکل کمینه) و یک بار با فهرست صریح fieldها، `JOIN … ON` و `LIMIT count;`. هر دو همان pipeline بالا را توصیف می‌کنند.

## query کامل منبع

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

## همان query، گام‌به‌گام

| # | گام | چه اتفاقی برای داده می‌افتد |
| :-: | ---- | ------------------------ |
| **۱** | `FROM character` | مجموعهٔ سطرهای پایه: یک سطر برای هر character |
| **۲** | `JOIN stats ON …` | هر character با سطر stats خودش **جفت** می‌شود |
| **۳** | `WHERE stats.level >= 10` | سطرهای زیر سطح ۱۰ **حذف** می‌شوند *(پیش از grouping)* |
| **۴** | `GROUP BY character.class` | سطرهای باقی‌مانده به یک سطر برای هر class **فشرده** می‌شوند |
| **۵** | `HAVING AVG(…) > 2000` | **گروه‌هایی** که میانگینشان ≤ ۲۰۰۰ است حذف می‌شوند *(پس از grouping)* |
| **۶** | `SELECT DISTINCT …` | فقط `class` و میانگین نگه داشته می‌شوند؛ تکراری‌ها حذف می‌شوند |
| **۷** | `ORDER BY average_experience DESC` | بر اساس **alias** مرتب می‌شود، یعنی پس از `SELECT` |
| **۸** | `LIMIT 10 OFFSET 5` | ۵ سطر اول را skip و ۱۰ سطر بعدی را بردار |

> [!tip] مهم‌ترین نتیجه
> چون **`SELECT` پس از `WHERE` اجرا می‌شود**، یک alias ستون **هنوز** درون `WHERE` **وجود ندارد** —
> اما در `ORDER BY` که پس از `SELECT` اجرا می‌شود، **وجود دارد**.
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

> [!warning] `WHERE` در برابر `HAVING`
> - **`WHERE`** **سطرها** را پیش از `GROUP BY` فیلتر می‌کند و نمی‌تواند aggregate داشته باشد (`SUM`، `AVG`، `COUNT`).
> - **`HAVING`** **گروه‌ها** را پس از `GROUP BY` فیلتر می‌کند و *جای* شرط‌های aggregate اینجاست.
> گذاشتن aggregate در `WHERE` خطای کلاسیک است؛ گذاشتن یک فیلتر سطر معمولی در `HAVING` فقط کند است.

> [!note] `LIMIT` / `OFFSET` در موتورهای مختلف
> | موتور | syntax صفحه‌بندی |
> | ------ | ------------- |
> | **SQL Server** | `ORDER BY col OFFSET 5 ROWS FETCH NEXT 10 ROWS ONLY` (SQL Server 2012+) — کلیدواژهٔ `LIMIT` ندارد |
> | **PostgreSQL / MySQL / SQLite** | `LIMIT 10 OFFSET 5` |

ریسک باقی‌مانده در هر queryی که از ورودی کاربر ساخته می‌شود: [[11 - SQL Injection]].

---

**قبلی:** [[09 - Delete]] · **بعدی:** [[11 - SQL Injection]]

#ado-net/sql-statements/query-processing
