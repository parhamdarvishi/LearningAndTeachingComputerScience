---
title: Migrations
chapter: 14
section: Runtime
tags:
  - entity-framework
  - ef-core
  - migrations
  - tooling
created: 2026-11-14
---

> [!abstract] Chapter 14 — Runtime
> **Migrations** keep the database schema in sync with the EF Core model while preserving data. One command writes the change, one command applies it, and the `__EFMigrationsHistory` table remembers what has run.

# 14 — Migrations

## What a migration is

> [!quote] From the source
> **Migration** is a way to **keep the database schema in sync with the EF Core model** by **preserving data**.

```text
   model (C#)  ──►  diff  ──►  migration file (Up / Down)  ──►  database
      │              ▲                  │
      └──────────────┘                  └── __EFMigrationsHistory records what ran
              ModelSnapshot.cs
```

## Adding a migration

> [!quote] From the source
> To use the EF Core Migrations API we need to install the NuGet package **`Microsoft.EntityFrameworkCore.Tools`**.
> - `add-migration dbInit` *(Package Manager Console)*
> - `dotnet ef migrations add dbInit` *(CLI)*

```powershell
# one-time setup
dotnet add package Microsoft.EntityFrameworkCore.Tools
dotnet add package Microsoft.EntityFrameworkCore.Design     # needed by the CLI

# create the migration
dotnet ef migrations add dbInit
dotnet ef migrations add AddGradeTable -o Migrations
```

| Command | Shell |
| ------- | ----- |
| `add-migration dbInit` | Package Manager Console (Visual Studio) |
| `dotnet ef migrations add dbInit` | any terminal |

## The Migrations folder

> [!quote] From the source
> The **`Add-Migration`** command **does not create the database**. It just creates the **two snapshot files** in the `Migrations` folder:
> 1. **`<timestamp>_<MigrationName>.cs`** — the main migration file, with the operations in the **`Up()`** and **`Down()`** methods. `Up()` contains the code for **creating** DB objects, `Down()` the code for **removing** them.
> 2. **`<ContextClassName>ModelSnapshot.cs`** — a **snapshot of your current model**, used to determine **what changed** when creating the **next migration**.

```csharp
public partial class dbInit : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Students",
            columns: table => new
            {
                Id   = table.Column<int>(nullable: false)
                             .Annotation("SqlServer:Identity", "1, 1"),
                Name = table.Column<string>(maxLength: 100, nullable: false)
            },
            constraints: table => table.PrimaryKey("PK_Students", x => x.Id));
    }

    protected override void Down(MigrationBuilder migrationBuilder)
        => migrationBuilder.DropTable(name: "Students");
}
```

| File | Purpose |
| ---- | ------- |
| `<timestamp>_<Name>.cs` | what to do (`Up`) and how to undo it (`Down`) |
| `<timestamp>_<Name>.Designer.cs` | the model *as it was* at that migration |
| `<Context>ModelSnapshot.cs` | the model *as it is now* — the diff base |
| `__EFMigrationsHistory` (table) | `MigrationId` applied, in order |

## Updating the database

> [!quote] From the source
> - `update-database -verbose`
> - `dotnet ef database update`

> [!quote] From the source — what `-verbose` shows
> The **`-verbose`** option shows the logs while creating the database. It creates a database with the **name and location specified in the connection string** used in the **`UseSqlServer()`** method. It creates a **table for each entity** — `Student` and `Grade` — and it also creates the **`__EFMigrationsHistory`** table, which stores the **history of migrations applied over time**.

```powershell
dotnet ef database update -verbose
dotnet ef database update AddGradeTable       # up to a specific migration
dotnet ef database update 0                   # roll back everything (runs every Down)
```

## Generate SQL script

> [!quote] From the source
> It is recommended to deploy migrations to a production database by **generating SQL scripts**.

```powershell
dotnet ef migrations script -o deploy.sql                        # all migrations
dotnet ef migrations script FromMigration ToMigration -o part.sql # a range
dotnet ef migrations script --idempotent -o deploy.sql           # safe to re-run
```

> [!tip] Why a script instead of `database update`
> Production deploys usually go through a DBA or a pipeline that has **no EF tooling** and **no model**. A script is reviewable, idempotent (`--idempotent`) and versionable — and it can wrap the change in a transaction.

| Situation | Command |
| --------- | ------- |
| Local development | `dotnet ef database update` |
| CI / production | `dotnet ef migrations script --idempotent` |
| Bad migration, not yet pushed | `dotnet ef migrations remove` |
| Same change back out | `dotnet ef migrations remove` + new migration |

> [!danger] Never edit an applied migration
> Once a migration has run anywhere, changing its `Up()` silently desynchronises every environment. Add a **new** migration instead. Hand-editing is only acceptable *before* it has been applied.

---

**Prev:** [[13 - Change Tracking]] · **Index:** [[00 - Index]] · **Next:** [[15 - Querying and Loading]]

#ef/runtime/migrations
