---
title: Identity Service (قسمت ۲)
lang: fa
dir: rtl
chapter: 56
section: Security
tags:
  - rest-api
  - aspnet-core
  - identity
  - security
  - ef-core
created: 2026-12-19
---

> [!abstract] فصل ۵۶ — Security
> همان **DbContext** که Identity را به database شما وصل می‌کند.

# ۵۶ — Identity Service (۲)

## ساخت `ApplicationDbContext`

> یک `ApplicationDbContext` بسازید و **از `IdentityDbContext<User, IdentityRole, string>` ارث ببرید**.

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

## ثبت آن

```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));
```

## پارامترهای generic

| پارامتر | معنا |
| --------- | ------- |
| `TUser` | entity کاربر شما (`AppUser`) |
| `TRole` | entity نقش شما (`AppRole`) |
| `TKey` | تایپ primary key کاربران و نقش‌ها (`string`، `int`، `Guid`) |

> [!warning] همیشه `base.OnModelCreating` را صدا بزنید
> رد کردن آن جدول‌های Identity (`AspNetUsers`، `AspNetRoles`، …) را **mapنشده** می‌گذارد، و migration fail می‌کند یا آن‌ها را حذف می‌کند.

> [!info] نام‌گذاری جدول‌ها
> نام‌های پیش‌فرض جدول‌ها با `AspNet` پیشوند دارند. برای تغییر نام، `OnModelCreating` را override کنید و `builder.Entity<IdentityUser>().ToTable("Users")` و غیره را صدا بزنید.

---

**قبلی:** [[55 - Attributes in C Sharp]] · **بعدی:** [[57 - Identity Service (Part 3)]]

#rest-api/identity
