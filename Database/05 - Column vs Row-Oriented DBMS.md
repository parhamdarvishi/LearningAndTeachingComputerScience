---
title: Column vs Row-Oriented DBMS
chapter: 5
section: Data Layout and Files
tags:
  - database
  - internals
  - data-layout
  - olap
  - oltp
created: 2026-11-14
---

> [!abstract] Chapter 05 — Column- vs row-oriented DBMS (data layout)
> When data is written to disk, is it written **row by row** or **column by column**? The answer decides which workloads the database is good at — **OLTP** vs **OLAP** — and how you should pick one.

# 05 — Column- Versus Row-Oriented DBMS (Data Layout)

## The main question

> [!question] The question
> When we want to write data to disk — do we write it **row by row**, or **column by column**?

## Row-oriented storage

> [!info] How it works
> All the data belonging to **one row** is written **next to each other** on disk.

- **Examples** — traditional databases such as **MySQL** and **PostgreSQL**.
- **Analogy** — when you ask for the full details of *"user number 123"*, the disk goes straight to that row and reads **all of its data in one go**.
- **Best for** — **OLTP** (transactional) systems.

## Column-oriented storage

> [!info] How it works
> All the data belonging to **one column** is written **next to each other** on disk — i.e. all the *"names"* first, then all the *"dates of birth"*, and so on.

- **Examples** — **MonetDB** and **C-Store** (whose more advanced version is **Vertica**).
- **Analogy** — to compute *"the average age of all users"* you do **not** need to read whole rows: it is enough to read the `age` column, because all of its values sit together on disk. Reading becomes **dramatically faster** (no need to read name, address, email, …).
- **Best for** — **OLAP** (analytical) systems.

## Which one should you choose?

| Choose **row-oriented** when… | Choose **column-oriented** when… |
| ----------------------------- | -------------------------------- |
| You want the data as a **complete record** — e.g. *"give me the complete information of user 500"*. | Your operation scans **a large number of rows**. |
| Your workload is **point queries** (or small **range scans**). | You are after **aggregations** — e.g. *"compute the average salary of every employee of the company"*. |
| Most requests need **all columns** of one record. | You only work with **a subset of the columns** — you read salary and department and do **not** need address or phone number. |

## Wide column stores vs column stores

> [!warning] Do not mix them up
> **Column-oriented databases** should **not** be confused with **wide column stores** such as **BigTable** or **HBase**.

In a wide column store:

- data is represented as a **multidimensional map**;
- columns are grouped into **column families** (usually holding data of the same type);
- **inside each column family, data is stored row-wise**.

This layout is best for storing data that is **retrieved by a key or a sequence of keys**.

---

**Prev:** [[04 - Durability]] · **Index:** [[00 - Index]] · **Next:** [[06 - Storing Data in Files]]

#database/data-layout
