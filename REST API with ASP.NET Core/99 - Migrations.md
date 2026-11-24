---
title: Migrations
chapter: 99
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
  - migrations
created: 2026-11-14
---

> [!abstract] Chapter 99 — Entity Framework
> `Add-Migration` and friends — keeping the schema in sync with the model.

# 99 — Migrations (Add-Migration)

## Prerequisite

> You need to install one extra EF Core NuGet library called **`Microsoft.EntityFrameworkCore.Tools`** in your **application startup project**.

```powershell
dotnet add package Microsoft.EntityFrameworkCore.Tools
```

That package provides the PowerShell cmdlets (`Add-Migration`, `Update-Database`). For the CLI, install the `dotnet-ef` tool instead.

## The commands

| Task | Package Manager Console | .NET CLI |
| ---- | ----------------------- | -------- |
| Create a migration | `Add-Migration InitialCreate` | `dotnet ef migrations add InitialCreate` |
| Apply to database | `Update-Database` | `dotnet ef database update` |
| List migrations | `Get-Migration` | `dotnet ef migrations list` |
| Remove last migration | `Remove-Migration` | `dotnet ef migrations remove` |
| Generate SQL script | `Script-Migration` | `dotnet ef migrations script` |

## Specifying the project

```powershell
Add-Migration AddProductSku `
    -Project MyApi.Data `
    -StartupProject MyApi.Api `
    -OutputDir Migrations
```

```powershell
dotnet ef migrations add AddProductSku `
    --project src/MyApi.Data `
    --startup-project src/MyApi.Api `
    --output-dir Migrations
```

## What a migration contains

```text
Migrations/
 ├─ 20261114103000_InitialCreate.cs          ← Up() / Down()
 ├─ 20261114103000_InitialCreate.Designer.cs ← model snapshot data
 └─ AppDbContextModelSnapshot.cs             ← current model
```

```csharp
public partial class AddProductSku : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<string>(
            name: "Sku",
            table: "Products",
            type: "nvarchar(20)",
            maxLength: 20,
            nullable: false,
            defaultValue: "");
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(name: "Sku", table: "Products");
    }
}
```

> [!warning] Always review the generated migration
> EF Core infers intent from the model diff. A rename can be generated as **drop + add**, silently destroying data. Read `Up()` before you run `Update-Database`.

> [!tip] Script for production
> Never run `Update-Database` against production from a developer machine. Generate an idempotent script and review it:
> ```powershell
> Script-Migration -Idempotent -Output migrate.sql
> ```

> [!info] Applying migrations at startup
> `db.Database.Migrate()` in `Program.cs` is convenient for small apps but dangerous with **multiple instances** — they race. Prefer a deployment step, or use a migration bundle.

---

**Prev:** [[98 - Install EF Core]] · **Next:** [[100 - Data Redaction and Masking]]

#rest-api/ef-core
