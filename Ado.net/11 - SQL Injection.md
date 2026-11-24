---
title: SQL Injection
chapter: 11
section: Query Processing and Security
tags:
  - ado-net
  - sql
  - sql-statements
  - security
  - sql-injection
created: 2026-11-14
---

> [!abstract] Chapter 11 — Query Processing and Security
> **SQL injection** is what happens when user input is **concatenated** into a SQL string: the input stops being *data* and becomes *code*. It is prevented by **parameters**, not by escaping.

# 11 — SQL Injection

> [!danger] One line to remember
> Every string you see below — a username, a search box, a URL parameter — is a **potential SQL statement** as soon as you put it inside a query with `+`.

## The attack

```text
  Login form                              The query the server builds
  ────────────────────────────────────    ──────────────────────────────────────────
  Username: admin' --                     SELECT * FROM Users
  Password: anything                          WHERE Username = 'admin' --' AND Password = 'anything'
                                                                  ▲
                                            everything after -- is a comment → password check gone
```

```text
  Username: ' OR '1'='1' --               SELECT * FROM Users
                                              WHERE Username = '' OR '1'='1' --' AND Password = '…'
                                                                  ▲
                                            the condition is always TRUE → every row matches
```

```text
  Username: '; DROP TABLE Users; --       SELECT * FROM Users WHERE Username = ''; DROP TABLE Users; --'
                                                                               ▲
                                            stacked statements → the table is gone (if the provider allows it)
```

## The vulnerable code

```csharp
// 🚨 VULNERABLE — user input is concatenated straight into the SQL
string sql = "SELECT * FROM Users WHERE Username = '" + txtUser.Text +
             "' AND Password = '" + txtPass.Text + "'";

using var command = new SqlCommand(sql, connection);
using var reader = command.ExecuteReader();
bool isLoggedIn = reader.Read();
```

## The fix — parameters

```csharp
// ✅ SAFE — the value is sent as a typed parameter, never parsed as SQL
const string sql = @"
    SELECT Id, Username
    FROM   Users
    WHERE  Username = @Username AND PasswordHash = @PasswordHash;";

using var command = new SqlCommand(sql, connection);
command.Parameters.Add("@Username",     SqlDbType.NVarChar, 100).Value = txtUser.Text;
command.Parameters.Add("@PasswordHash", SqlDbType.VarBinary, 32).Value = hash;

using var reader = command.ExecuteReader();
bool isLoggedIn = reader.Read();
```

```text
  Client ──► SqlCommand(sql, params) ──► SQL Server parses the query ONCE
                                         (@Username is a parameter slot)
                                          then binds the value as DATA
                                          → no input can ever change the syntax
```

> [!warning] Where the injection hides
> Parameters protect the **value**, not the **structure**. These still need whitelisting:
> - **Identifiers** — table and column names (`ORDER BY <userColumn>`, dynamic `SELECT`).
> - **`IN (…)` lists** — build the parameter list dynamically (`@p0, @p1, …`), never the values.
> - **`LIKE` search** — parameterise `@term`, but escape `%` and `_` inside it.
> - **Dynamic SQL in procedures** — use `sp_executesql` with parameters, not `EXEC (@sql)`.

```csharp
// ORDER BY cannot be a parameter — map the input to a known-safe column
string column = sort switch
{
    "name"  => "Name",
    "price" => "Price",
    _       => "Id"
};

string sql = $"SELECT Id, Name, Price FROM Products ORDER BY {column};"; // now safe: column is ours
```

## Defence in depth

| Layer | Measure |
| ----- | ------- |
| **Code** | **Parameterised queries** (`SqlParameter`) — every value, every time |
| **Code** | **Stored procedures** with typed parameters |
| **Code** | **Allow-list** validation for anything that must be structural (sort, column, direction) |
| **Database** | Least-privilege login: **no** `DROP`, `ALTER`, `xp_cmdshell`, or `db_owner` for the app user |
| **Database** | No stacked statements; run as a limited role per application |
| **Application** | **Hash** passwords (never store or compare plain text) |
| **Detection** | Catch the `SqlException` and **log it** — never echo the SQL text or the exception to the client |

> [!tip] Never echo the error
> ```csharp
> catch (SqlException ex)
> {
>     logger.LogError(ex, "Query failed");         // full detail → server log
>     return Results.Problem("An error occurred."); // generic text → client
> }
> ```
> A raw *"Incorrect syntax near …"* message is a **free oracle** that tells an attacker exactly where your query broke.

> [!example] Review checklist
> - [ ] No `"…" + variable + "…"` inside any SQL string.
> - [ ] Every `SqlCommand` either has `Parameters` or no user input at all.
> - [ ] Column / table names come from a **constant list**, not from the request.
> - [ ] The application's database login is **not** `sa` or `db_owner`.
> - [ ] Exceptions are logged, not returned.

---

**Prev:** [[10 - SQL Query Execution Order]] · **Back to:** [[00 - Index]]

#ado-net/sql-statements/security
