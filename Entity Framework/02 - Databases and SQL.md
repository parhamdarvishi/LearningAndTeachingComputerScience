---
title: Databases and SQL
chapter: 2
section: Foundations
tags:
  - entity-framework
  - database
  - sql
  - foundations
created: 2026-11-14
---

> [!abstract] Chapter 02 — Foundations
> Before the ORM: what a **database**, a **DBMS** and **SQL** are, the **thirteen database types** listed in the source, and how SQL Server physically stores rows — **8 KB data pages** in a **B-tree** ordered by the clustered index.

# 02 — Databases and SQL

## What is a database?

> [!quote] From the source
> A **database** is an organized collection of structured information, or data, typically stored electronically in a computer system. A database is usually controlled by a **database management system (DBMS)**. Together, the data and the DBMS — along with the applications associated with them — are referred to as a **database system**, often shortened to just *database*.

> [!info] What is Structured Query Language (SQL)?
> SQL is a programming language used by nearly all **relational** databases to **query**, **manipulate** and **define** data, and to provide **access control**.

| Piece | Meaning |
| ----- | ------- |
| **Data** | the rows and columns themselves |
| **DBMS** | the engine that stores, locks, caches and secures them (SQL Server, PostgreSQL, …) |
| **Database system** | data + DBMS + the applications on top |
| **SQL** | the language used for DDL / DML / DCL |

## Types of databases — Part 01

> [!example] Structured types from the source
> - **Relational databases** — became dominant in the **1980s**. Items are organized as a set of **tables with columns and rows**. Relational technology provides the most efficient and flexible way to access *structured* information.
> - **Object-oriented databases** — information is represented in the form of **objects**, as in object-oriented programming.
> - **Distributed databases** — consist of **two or more files located in different sites**. The data may live on multiple computers in the same physical location, or be scattered over different networks.
> - **Data warehouses** — a **central repository** for data, specifically designed for **fast query and analysis**.

## Types of databases — Part 02

> [!example] Non-relational types
> - **NoSQL databases** — allow **unstructured and semi-structured** data to be stored and manipulated, in contrast to a relational database, which dictates how all inserted data must be composed. NoSQL grew popular as web applications became more common and more complex.
> - **Graph databases** — store data in terms of **entities and the relationships between those entities**.
> - **OLTP databases** — a speedy, analytic database designed for **large numbers of transactions** performed by **multiple users**.

## Types of databases — Part 03

> [!example] Licensing and hosting
> - **Open-source databases** — the source code is open source; such databases can be SQL or NoSQL.
> - **Cloud databases** — a collection of data, structured or unstructured, that resides on a **private, public or hybrid cloud** platform. Two models exist: **traditional** and **database as a service (DBaaS)**. With DBaaS, administrative tasks and maintenance are performed by the **service provider**.

## Types of databases — Part 04

> [!example] Modern flavours
> - **Multi-model databases** — combine different database models into a **single, integrated back end**, so they can accommodate various data types.
> - **Document / JSON databases** — designed for storing, retrieving and managing document-oriented information; a modern way to store data in **JSON** instead of rows and columns.
> - **Self-driving databases** — also called **autonomous databases**. Cloud-based, they use **machine learning** to automate tuning, security, backups, updates and other routine management tasks traditionally performed by **database administrators**.

| # | Type | One-line summary |
| :-: | ---- | ---------------- |
| 1 | Relational | tables, rows, columns — structured |
| 2 | Object-oriented | objects as the storage unit |
| 3 | Distributed | files spread over sites / networks |
| 4 | Data warehouse | central repository for fast analysis |
| 5 | NoSQL | unstructured / semi-structured |
| 6 | Graph | entities + relationships as edges |
| 7 | OLTP | many small transactions, many users |
| 8 | Open source | source code is public |
| 9 | Cloud | private / public / hybrid, incl. DBaaS |
| 10 | Multi-model | several models, one back end |
| 11 | Document / JSON | JSON documents instead of tables |
| 12 | Self-driving | ML-driven autonomous maintenance |

> [!tip] Which ones does EF Core talk to?
> EF Core ships providers for **relational** engines (SQL Server, PostgreSQL, SQLite, MySQL, Oracle) and for **document** stores (Azure Cosmos DB). Everything else in the list is out of its scope.

## How is data stored in a SQL database?

> [!quote] From the source
> Data in tables is stored in **row and column format at the logical level**, but **physically** it is stored in something called **data pages**. A data page is the fundamental unit of data storage in SQL Server and it is **8 KB** in size. When we insert data into a SQL Server table, it is saved to a series of 8 KB data pages.

```text
   ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
   │DataPage 1│◄─►│DataPage 2│◄─►│DataPage 3│◄─►│DataPage 4│◄─►│DataPage 5│
   │   8 KB   │   │   8 KB   │   │   8 KB   │   │   8 KB   │   │   8 KB   │
   └──────────┘   └──────────┘   └──────────┘   └──────────┘   └──────────┘
        └──────────── pages are chained together, 8 KB each ────────────┘
```

> [!tip] Why an ORM cares about page size
> A row is never read alone — SQL Server reads the **whole 8 KB page** into memory. A wide `SELECT *` that drags `nvarchar(max)` columns reads many pages per row. That is exactly the cost EF Core users fight with `Select(...)` projections.

## Data in SQL Server is stored in a tree-like structure

> [!quote] From the source
> - `EmployeeId` is the **primary key** column.
> - So by default, a **clustered index** on this `EmployeeId` column is created.
> - This means the data that is **physically stored** in the database is **sorted by the `EmployeeId` column**.

```text
   1  Mark   mark@pragimtech.com
   2  John   john@pragimtech.com
   3  Sara   sara@pragimtech.com
   4  Mary   mary@pragimtech.com
   5  Dave   dave@pragimtech.com
1200 Steve  steve@pragimtech.com        ← rows stay sorted by EmployeeId

                    ┌──────────── Root ─────────────┐
                    │            Index              │
                    └───────────────┬───────────────┘
        ┌───────────────┬───────────┴───────┬───────────────┐
   Intermediate    Intermediate       Intermediate    Intermediate
     levels          levels             levels          levels
        │               │                  │               │
        ▼               ▼                  ▼               ▼
   Data 1-200      Data 201-400       Data 401-600    Data 601-800 …
   └──────────── Data Pages — 8 KB (leaf pages / leaf nodes) ────────────┘
```

| Level | Contains | Purpose |
| ----- | -------- | ------- |
| **Root** | index entries | the entry point of every lookup |
| **Intermediate** | index entries | narrows the range |
| **Leaf** | data pages (8 KB) | the actual rows, sorted by the key |

> [!info] Where is the data actually stored?
> In the **leaf level** of the clustered index. The upper levels hold only key values plus pointers, so looking up a few rows touches 3–4 pages instead of the whole table.

> [!info] How does SQL Server find a row by ID?
> It walks **root → intermediate → leaf**, comparing the key — a classic **B-tree** search with `O(log n)` page reads. That is why the primary key matters: it *is* the physical order of the table.

---

**Prev:** [[01 - What is Entity Framework]] · **Index:** [[00 - Index]] · **Next:** [[03 - Create First App With EF]]

#ef/foundations/database
