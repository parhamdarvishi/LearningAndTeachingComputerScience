---
title: What is Entity Framework
chapter: 1
section: Foundations
tags:
  - entity-framework
  - ef-core
  - orm
  - foundations
created: 2026-11-14
---

> [!abstract] Chapter 01 — Foundations
> **Entity Framework** is an object-relational mapper that lets .NET developers work with a database using **.NET objects**. It removes most of the data-access code you would otherwise write by hand and turns **LINQ + expression trees** into SQL.

# 01 — What is Entity Framework

## Definition

> [!quote] From the source
> Entity Framework is an **object-relational mapper (O/RM)** that enables .NET developers to work with a database using **.NET objects**. It eliminates the need for most of the data-access code that developers usually need to write.

> [!info] Expression trees are the trick
> Entity Framework uses **expression trees** to convert lambda expressions into **raw SQL queries**. You write queries in C# that execute on the database server — without writing a single raw SQL string.

```text
   LINQ / lambda  ──►  expression tree  ──►  SQL  ──►  database server
   context.Books          Expression<           SELECT         SQL Server
     .Where(b => b.Price > 10)  Func<...>>       …
```

## What is an ORM?

> [!quote] From the source
> **Object Relational Mapping (ORM)** is a technique used in creating a **"bridge"** between object-oriented programs and, in most cases, **relational databases**.

The problem it solves is the *impedance mismatch*: objects have references, inheritance and behaviour; tables have rows, columns and foreign keys. An ORM maps one world onto the other:

| Object world (C#) | Relational world (SQL Server) |
| ----------------- | ----------------------------- |
| `class` | `table` |
| object instance | `row` |
| property | `column` |
| reference / navigation property | foreign key |
| inheritance | TPH / TPT / TPC |
| `DbContext.SaveChanges()` | `INSERT` / `UPDATE` / `DELETE` |

## Popular ORM tools

> [!example] Other ecosystems (verbatim list from the source)
> **Java**
> - Hibernate
> - Apache OpenJPA
> - EclipseLink
> - Oracle TopLink
> - jOOQ
>
> **Python**
> - Django (ORM)
> - web2py
> - SQLObject
> - SQLAlchemy
>
> **PHP**
> - Laravel (Eloquent)
> - CakePHP
> - Qcodo
> - RedBeanPHP

## .NET ORMs

> [!example] The four you will meet in .NET
> 1. **Entity Framework** — a **multi-database object-database mapper**. It supports SQL Server, SQLite, MySQL, PostgreSQL and Azure Cosmos DB.
> 2. **NHibernate** — an open-source object-relational mapper with a large set of plugins and tools that make development easier and faster.
> 3. **Dapper** — a **micro-ORM**. It is mainly used to map queries to objects. It does **not** do most of the things a full ORM does: no SQL generation, no result caching, no lazy loading, and so on.
> 4. **Base One Foundation Component Library (BFC)** — a framework for creating networked database applications with Visual Studio and a DBMS (Microsoft, Oracle, IBM, Sybase, MySQL software).

| | Entity Framework Core | NHibernate | Dapper |
| --- | --- | --- | --- |
| Kind | full O/RM | full O/RM | micro-ORM |
| Generates SQL | ✅ | ✅ | ❌ (you write it) |
| Change tracking | ✅ | ✅ | ❌ |
| Lazy loading | ✅ (with proxies) | ✅ | ❌ |
| Migrations | ✅ | ✅ | ❌ |
| Speed of hand-written SQL | slower | slower | ✅ fastest |

## Some history

> [!quote] Version history (verbatim)
> - Entity Framework **1** and **Entity Framework 4** are fully contained in the **.NET Framework**.
> - Entity Framework **4.1, 4.2, 4.3 and 5.0** have some code in the .NET Framework and some code shipped as **NuGet packages**.
> - Entity Framework **6.0 – 6.5** are shipped **entirely as NuGet packages**.
> - **Entity Framework Core** (all versions) is an entirely **separate codebase** and ships as NuGet packages.

```text
2008  EF 1  ─┐
      EF 4  ─┼── inside .NET Framework
2011  EF 4.1 ─┤
      EF 5.0 ─┘  part framework, part NuGet
2013  EF 6.0 ──── NuGet only  ──►  6.5 (maintenance)
2016  EF Core 1 ── brand-new codebase ──► EF Core 10 (today)
```

> [!warning] EF6 ≠ EF Core
> EF6 runs **only** on .NET Framework (plus a limited .NET Core 3.x support) and is feature-frozen. EF Core is a **rewrite**: different APIs (`DbContextOptions`, `IEntityTypeConfiguration`, `Migrations`) and the one you should learn for new projects.

---

**Index:** [[00 - Index]] · **Next:** [[02 - Databases and SQL]]

#ef/foundations/orm