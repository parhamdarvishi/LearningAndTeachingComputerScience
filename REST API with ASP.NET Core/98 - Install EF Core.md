---
title: Install EF Core
chapter: 98
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
created: 2026-11-14
---

> [!abstract] Chapter 98 — Entity Framework
> Getting **EF Core** into the project — packages, provider, and registration.

# 98 — Install EF Core

## Packages

```powershell
# Provider (choose one)
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
# dotnet add package Npgsql.EntityFrameworkCore.PostgreSQL
# dotnet add package Microsoft.EntityFrameworkCore.Sqlite

# Design-time support (migrations, scaffolding)
dotnet add package Microsoft.EntityFrameworkCore.Design

# CLI tooling (global, once per machine)
dotnet tool install --global dotnet-ef
```

| Package | Purpose |
| ------- | ------- |
| `Microsoft.EntityFrameworkCore.SqlServer` | SQL Server provider (includes the core package) |
| `Microsoft.EntityFrameworkCore.Design` | Powers `dotnet ef migrations` / `database update` |
| `dotnet-ef` (tool) | The CLI for migrations and scaffolding |

## Register the `DbContext`

```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("Default"),
        sql => sql.EnableRetryOnFailure(maxRetryCount: 3)));
```

## Configure options explicitly

```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("Default"));
    options.EnableDetailedErrors();
    options.EnableSensitiveDataLogging(builder.Environment.IsDevelopment()); // ⚠️ dev only
});
```

## A minimal `DbContext`

```csharp
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
        base.OnModelCreating(modelBuilder);
    }
}
```

> [!warning] `EnableSensitiveDataLogging` logs parameter values
> That includes passwords, tokens and personal data. Enable it **only** in Development, never in production.

> [!tip] `AddDbContext` registers it as **Scoped**
> Never inject a `DbContext` into a singleton (see [[38 - Injecting Services with Different Lifetimes]]). For read-heavy endpoints, `AddDbContextFactory<TContext>()` gives explicit, short-lived contexts.

> [!info] Next step
> [[99 - Migrations]]

---

**Prev:** [[89 - EF Core vs Dapper (Part 3)]] · **Next:** [[99 - Migrations]]

#rest-api/ef-core
