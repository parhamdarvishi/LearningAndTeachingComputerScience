---
title: Identity Service (Part 2)
chapter: 56
section: Security
tags:
  - rest-api
  - aspnet-core
  - identity
  - security
  - ef-core
created: 2026-11-14
---

> [!abstract] Chapter 56 — Security
> The **DbContext** that ties Identity to your database.

# 56 — Identity Service (2)

## Create `ApplicationDbContext`

> Create `ApplicationDbContext` and **inherit from `IdentityDbContext<User, IdentityRole, string>`**.

```csharp
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace MyApi.Data;

public class AppDbContext : IdentityDbContext<AppUser, AppRole, string>
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder); // ⚠️ required — maps Identity tables

        builder.Entity<Product>(entity =>
        {
            entity.HasKey(p => p.Id);
            entity.Property(p => p.Name).IsRequired().HasMaxLength(200);
            entity.HasIndex(p => p.Sku).IsUnique();
        });
    }
}
```

## Register it

```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));
```

## The generic parameters

| Parameter | Meaning |
| --------- | ------- |
| `TUser` | Your user entity (`AppUser`) |
| `TRole` | Your role entity (`AppRole`) |
| `TKey` | The primary key type of users and roles (`string`, `int`, `Guid`) |

> [!warning] Always call `base.OnModelCreating`
> Skipping it leaves the Identity tables (`AspNetUsers`, `AspNetRoles`, …) **unmapped**, and the migration will fail or omit them.

> [!info] Naming the tables
> The default table names are prefixed with `AspNet`. To rename them, override `OnModelCreating` and call `builder.Entity<IdentityUser>().ToTable("Users")` etc.

---

**Prev:** [[55 - Attributes in C Sharp]] · **Next:** [[57 - Identity Service (Part 3)]]

#rest-api/identity
