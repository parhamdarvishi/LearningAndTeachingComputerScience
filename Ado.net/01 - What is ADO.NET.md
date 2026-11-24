---
title: What is ADO.NET
chapter: 1
section: Foundations
tags:
  - ado-net
  - sql
  - foundations
created: 2026-11-14
---

> [!abstract] Chapter 01 — Foundations
> **ADO.NET** is the data-access layer of .NET: the component set that connects an application to its data source and moves data in and out of it.

# 01 — What is ADO.NET?

## Definition

> [!quote] From the source
> **ADO.NET** (short for **ActiveX Data Objects for .NET**) is a set of **data access components and libraries** provided by Microsoft as part of the **.NET Framework**.
>
> It is used for **connecting to and manipulating data** from various data sources — **databases**, **XML files** and **web services** — in applications built on the .NET platform, including **C#**, **VB.NET** and other .NET languages.

## What it gives you

| Capability | Meaning |
| ---------- | ------- |
| **Connect** | Open a connection to a data source (SQL Server, Oracle, MySQL, SQLite …) |
| **Command** | Send SQL statements — `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| **Read** | Stream rows back with a forward-only reader, or load them into an in-memory set |
| **Persist** | Keep the data in memory after the connection is closed and push the changes back |
| **Any source** | Relational databases, XML documents and web services are handled by the *same* programming model |

## Two ways to work with data

ADO.NET provides a way to interact with data in a **connected** and a **disconnected** manner:

```text
                     ┌──────────────── ADO.NET ────────────────┐
                     │                                         │
        CONNECTED    │                         DISCONNECTED    │
   ┌─────────────────┴──────┐            ┌───────────────────┴──────────┐
   │  Connection            │            │  DataSet                     │
   │  Command               │  ◄──────►  │  DataAdapter                 │
   │  DataReader            │            │                              │
   └────────────────────────┘            └──────────────────────────────┘
      live link to the server              in-memory copy, no live link
```

> [!info] One namespace, many providers
> The base types live in `System.Data`. Each data source adds its own **provider** namespace — `System.Data.SqlClient` (SQL Server), `System.Data.OleDb`, `System.Data.Odbc` — with the same class names and the same shape (`SqlConnection`, `SqlCommand`, `SqlDataReader`, `SqlDataAdapter`).

> [!tip] ADO.NET is the *bottom layer*
> **Dapper**, **Entity Framework Core** and **LINQ to SQL** are all built on top of ADO.NET. Knowing `Connection → Command → Reader` explains what those frameworks do for you.

Continue with the two access models: [[02 - Connected and Disconnected Data Access]].

---

**Prev:** [[00 - Index]] · **Next:** [[02 - Connected and Disconnected Data Access]]

#ado-net/foundations
