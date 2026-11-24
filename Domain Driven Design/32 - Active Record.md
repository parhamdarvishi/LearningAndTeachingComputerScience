---
title: Active Record
chapter: 32
section: Implementing Business Logic
tags:
  - ddd
  - active-record
  - orm
  - martin-fowler
created: 2026-11-14
---

> [!abstract] Chapter 32 — Implementing Business Logic
> A class that **represents one row** of a database and knows how to save itself. Famous from Ruby on Rails, ubiquitous today through ORMs — and only safe while the domain stays simple.

# 32 — Active Record

## The idea in one line

> [!quote] Active Record
> It can be understood as **a class that represents one row of the database**.

```csharp
public class Customer : ActiveRecordBase          // Rails: class Customer < ApplicationRecord
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Email { get; set; }

    public void Save() => Persist(this);          // the object persists itself
}
```

## The pattern's story

> [!quote] Martin Fowler, 2003
> The **Active Record** design pattern was named by **Martin Fowler** in 2003 in his book ***Patterns of Enterprise Application Architecture***.

| Element | Detail |
| ------- | ------ |
| **Named by** | Martin Fowler, 2003 |
| **Book** | *Patterns of Enterprise Application Architecture* (PoEAA) |
| **First mass adoption** | **Ruby on Rails** — Active Record as the default persistence mechanism |
| **Today** | Used everywhere an ORM is used (EF Core, Hibernate, Django ORM…) |

> [!info] Why it became popular
> Active Records are commonly used in Ruby as a means of **persisting data** — saving it so it can be recalled later, even after you closed the program and turned off the computer.

## What it buys you

> [!quote] CRUD without caring about the database
> More specifically, the Active Record pattern is used to access data stored in **relational databases** — it allows you to perform **CRUD operations without worrying about the specific underlying database technology** (SQLite, MySQL, PostgreSQL, SQL Server, Oracle, …).

```csharp
// EF Core — the same idea, with a data-mapper flavour
var customer = await db.Customers.FirstAsync(c => c.Email == email);
customer.Name = "Parham";
await db.SaveChangesAsync();
```

## The problem it solves: the impedance mismatch

> [!important] The two halves of the argument
> - **Most software applications today** are written in some OO language, and it is often necessary to **persist** the objects associated with these applications.
> - **There is a big problem:** the **classes and objects** of an OO language are **incompatible** with the **structure of relational databases**.
> - **Active Records to the rescue:** this design pattern encapsulates that notion as an **object-relational mapping (ORM)** — a mapping between OO language constructs and relational database constructs.
> - The ORM **automatically converts objects into constructs that can be stored** in a database — and converts them back on retrieval.
> - This creates, in effect, a **"virtual object database"** that can be used from within an OO language.

```text
   OO world                          Relational world
   ────────                          ────────────────
   Customer (object)   ──ORM──►      CUSTOMERS (row)
   Order (object)      ──ORM──►      ORDERS   (row)
   order.Lines (list)  ──ORM──►      ORDER_LINES (rows, FK)
```

## When Active Record is the right choice

> [!important] The condition
> This approach is effective when **our domain is simple and there is no complex business behind it**.

| ✅ Good fit | ❌ Bad fit |
| ---------- | ---------- |
| CRUD applications | Invariants that span several rows |
| Simple, stable rules | Rules that must never be bypassed |
| One object ↔ one table | Aggregates with a protected boundary |
| Internal tools, admin panels | Core Domain ([[09 - Core Subdomain]]) |

> [!warning] Where it breaks
> Active Record makes every property **settable from outside**. The moment the business needs an invariant ("the balance cannot go below zero"), the pattern offers no place to enforce it — the object *is* the row, and the row has no opinion. See [[35 - Value Objects]] and [[38 - Aggregates]].

## Legacy: a distributed transaction warning

The source's architectural diagram for this era shows the classic **tiered** layout: Web → Presentation → Business Logic → Data Access → Data, with clients and web servers around it. It is worth recognising, because EF Core keeps that shape while offering a data-mapper option on top.

| Layer | Responsibility | In a modern .NET app |
| ----- | -------------- | -------------------- |
| Web | HTTP, hosting | ASP.NET Core |
| Presentation | Views / JSON | Controllers, minimal APIs |
| Business Logic | Rules | Services **or** a Domain Model |
| Data Access | SQL / ORM | EF Core `DbContext`, repositories |
| Data | Storage | SQL Server, PostgreSQL |

> [!tip] The right hybrid
> Use the ORM (EF Core) as the **data access** mechanism, but keep **domain objects rich** and map them separately when the domain gets complex. That is the **Domain Model** approach of the next chapter — see [[33 - Domain Model]].

---

**Prev:** [[31 - Transaction Script Problems]] · **Index:** [[00 - Index]] · **Next:** [[33 - Domain Model]]
