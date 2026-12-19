---
title: نصب EF Core
lang: fa
dir: rtl
chapter: 98
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
created: 2026-12-19
---

> [!abstract] فصل ۹۸ — Entity Framework
> آوردن **EF Core** به پروژه — پکیج‌ها، provider، و ثبت.

# ۹۸ — نصب EF Core

## پکیج‌ها

```powershell
# Provider (یکی را انتخاب کنید)
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
# dotnet add package Npgsql.EntityFrameworkCore.PostgreSQL
# dotnet add package Microsoft.EntityFrameworkCore.Sqlite

# پشتیبانی design-time (migrationها، scaffolding)
dotnet add package Microsoft.EntityFrameworkCore.Design

# ابزار CLI (global، یک‌بار به‌ازای هر ماشین)
dotnet tool install --global dotnet-ef
```

| پکیج | هدف |
| ------- | ------- |
| `Microsoft.EntityFrameworkCore.SqlServer` | provider مربوط به SQL Server (شامل پکیج هسته) |
| `Microsoft.EntityFrameworkCore.Design` | `dotnet ef migrations` / `database update` را فعال می‌کند |
| `dotnet-ef` (tool) | CLI برای migrationها و scaffolding |

## ثبت `DbContext`

```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("Default"),
        sql => sql.EnableRetryOnFailure(maxRetryCount: 3)));
```

## پیکربندی صریح optionها

```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("Default"));
    options.EnableDetailedErrors();
    options.EnableSensitiveDataLogging(builder.Environment.IsDevelopment()); // ⚠️ فقط dev
});
```

## یک `DbContext` کمینه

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

> [!warning] `EnableSensitiveDataLogging` مقدار پارامترها را log می‌کند
> این شامل رمزها، tokenها و دادهٔ شخصی است. آن را **فقط** در Development فعال کنید، هرگز در production.

> [!tip] `AddDbContext` آن را **Scoped** ثبت می‌کند
> هرگز `DbContext` را به یک singleton تزریق نکنید (به [[38 - Injecting Services with Different Lifetimes]] نگاه کنید). برای endpointهای خواندنی-سنگین، `AddDbContextFactory<TContext>()` contextهای صریح و کوتاه‌عمر می‌دهد.

> [!info] قدم بعدی
> [[99 - Migrations]]

---

**قبلی:** [[89 - EF Core vs Dapper (Part 3)]] · **بعدی:** [[99 - Migrations]]

#rest-api/ef-core
