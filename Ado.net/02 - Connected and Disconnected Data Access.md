---
title: Connected and Disconnected Data Access
chapter: 2
section: Foundations
tags:
  - ado-net
  - sql
  - foundations
  - data-access
created: 2026-11-14
---

> [!abstract] Chapter 02 — Foundations
> The two architectures of ADO.NET: **connected** (a live link, streamed rows) and **disconnected** (an in-memory copy, synced back later).

# 02 — Connected and Disconnected Data Access

> [!info] The dividing question
> *Is the connection still open while I work with the data?*
> If **yes** → connected access. If **no** → disconnected access.

## 1. Connected data access

The application keeps an **open connection** to the data source and works with the data **as it streams out of the server**.

##### 1.1 Connection

ADO.NET provides classes for establishing connections to various data sources, such as **SQL Server**, **Oracle** and **MySQL**. The primary class for this purpose is **`SqlConnection`** for SQL Server databases.

##### 1.2 Command

You can create and execute SQL commands (**queries**, **inserts**, **updates** and **deletes**) using classes like **`SqlCommand`**, **`OleDbCommand`** and **`OracleCommand`**.

##### 1.3 DataReader

A **`DataReader`** allows you to retrieve data from a data source in a **read-only** and **forward-only** manner, which is particularly useful for **querying large datasets**.

```csharp
using var connection = new SqlConnection(connectionString);
connection.Open();

using var command = new SqlCommand("SELECT Id, Name FROM Products", connection);
using SqlDataReader reader = command.ExecuteReader();

while (reader.Read())
{
    int id = reader.GetInt32(0);
    string name = reader.GetString(1);
}
// the connection is closed here, at the end of the using scope
```

```text
  Connection ──── open ──────────── stream rows ────────────► close
      │                                │
      └── SqlCommand.ExecuteReader()   └── reader.Read()  (one row per call)
```

> [!warning] The reader holds the connection hostage
> While a `DataReader` is open, its `Connection` is **busy**. A second command on the same connection throws *"There is already an open DataReader associated with this Connection"* — unless you enable **MARS** (Multiple Active Result Sets) or finish reading first.

> [!tip] Why a reader for large data?
> A `DataReader` keeps **one row in memory** at a time. Loading a million rows into a `DataTable` would cost a million objects; streaming them costs one.

## 2. Disconnected data access

The data is **copied into memory**, the connection is **closed**, and the application works on the copy. Later, the changes are pushed back to the data source.

##### 2.1 DataSet

ADO.NET's **`DataSet`** is an **in-memory representation of data** retrieved from a data source. It can hold **multiple `DataTable`s**, which are structured like database tables, along with **relationships** and **constraints**.

##### 2.2 DataAdapter

**`DataAdapter`s** are used to **populate** a `DataSet` with data from a data source and to **update** changes made in the `DataSet` back to the data source. The **`SqlDataAdapter`** is commonly used with SQL Server databases.

```csharp
using var connection = new SqlConnection(connectionString);
using var adapter = new SqlDataAdapter("SELECT Id, Name FROM Products", connection);

var dataSet = new DataSet();              // disconnected container
adapter.Fill(dataSet, "Products");        // connection opens & closes internally

// ... the application now edits dataSet.Tables["Products"] while offline ...

using var builder = new SqlCommandBuilder(adapter);
adapter.Update(dataSet, "Products");      // pushes the changes back
```

```text
  DataAdapter.Fill()                offline work                DataAdapter.Update()
  server ──────────► DataSet ──────────────────────────► DataSet ──────────► server
             read                                 INSERT / UPDATE / DELETE
```

## Connected vs. disconnected

| Aspect | Connected (`DataReader`) | Disconnected (`DataSet`) |
| ------ | ------------------------ | ------------------------ |
| **Connection** | Stays **open** while reading | Can be **closed** immediately after `Fill` |
| **Memory** | **One row** at a time | The **whole result** set in memory |
| **Direction** | Read-only, forward-only | Editable, navigable in both directions |
| **Speed** | Fastest, least overhead | Slower to load, faster to re-query locally |
| **Multiple tables** | Separate readers | Nested tables + relations |
| **Typical use** | Reporting, large exports, web requests | Desktop / WinForms grids, offline edits |

> [!example] Choosing in one line
> **Web request or large read-only query** → `DataReader`. **Grid bound to editable data that must be saved back** → `DataSet` + `DataAdapter`.

> [!note] Modern .NET
> `DataTable` / `DataSet` still exist and are fully supported, but new code usually keeps them only for **legacy or WinForms** scenarios. For typed access, **Dapper** (over `DataReader`) or **EF Core** (over the whole stack) is preferred.

Next, the design rules the data itself must follow: [[03 - Database Normalization]].

---

**Prev:** [[01 - What is ADO.NET]] · **Next:** [[03 - Database Normalization]]

#ado-net/foundations/data-access
