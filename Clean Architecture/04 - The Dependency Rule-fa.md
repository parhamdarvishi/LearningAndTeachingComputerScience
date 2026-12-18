---
title: Dependency Rule
lang: fa
dir: rtl
chapter: 4
section: مبانی
tags:
  - clean-architecture
  - dependency-rule
  - project-references
  - layers
created: 2026-11-14
---

> [!abstract] فصل ۴ — مبانی
> **هر لایه را ارجاع بده، همیشه به سمت داخل.** Domain یک پروژهٔ مستقل است، Application به Domain وابسته است، Infrastructure به Application و Domain وابسته است، و Web API به Infrastructure و Application وابسته است.

# ۴ — Dependency Rule

## ارجاع هر لایه

> [!important] چهار قاعدهٔ ارجاع
> - **Domain باید یک پروژهٔ مستقل باشد.**
> - **Application باید به Domain وابسته باشد.**
> - **Infrastructure باید به Application و Domain وابسته باشد.**
> - **WebApi باید به Infrastructure و Application وابسته باشد.**

```text
   WebApi ──────► Infrastructure ──┐
     │                              ├──► Domain   (independent: references ◄nothing►)
     └──────────────────────────────┴──► Application
```

| پروژه | ارجاع‌ها | هرگز **نباید** ارجاع بدهد به |
| ------- | ---------- | ------------------------ |
| **Domain** | — (هیچ) | Application، Infrastructure، WebApi، EF Core |
| **Application** | Domain | Infrastructure، WebApi |
| **Infrastructure** | Application، Domain | WebApi |
| **WebApi** | Application، Infrastructure | — (لبهٔ بیرونی است) |

## چرا فلش‌ها باید به سمت داخل باشند

> [!info] مکانیزم
> - **Domain** قوانین business را نگه می‌دارد و باید **قابل تست و پایدار** باشد، پس به هیچ چیزی وابسته نیست.
> - **Application** Domain را هماهنگ می‌کند، پس به آن نیاز دارد — و نه چیز دیگر.
> - **Infrastructure** interfaceهایی را که لایه‌های درونی اعلام کرده‌اند *پیاده‌سازی* می‌کند (repositoryها، ایمیل‌فرست‌ها، ناشران پیام)، پس هر دو را می‌بیند.
> - **WebApi** همه‌چیز را به هم سیم‌کشی می‌کند: پیاده‌سازی‌های Infrastructure را پشت interfaceهای Application ثبت می‌کند و endpointها را expose می‌کند.

> [!warning] نشت
> همان لحظه‌ای که `Domain` یا `Application` یک `using Microsoft.EntityFrameworkCore;`، یک attribute از ASP.NET، یا ارجاعی به `Infrastructure` اضافه کند، فلش برعکس می‌شود. نام پوشه‌ها هنوز «Clean» می‌گویند، اما معماری دیگر Clean نیست.

> [!example] مرز در کد چه شکلی است
> ```csharp
> // Application — declares the port (does not know who implements it)
> public interface IOrderRepository
> {
>     Task<Order?> GetAsync(Guid id, CancellationToken ct);
>     Task AddAsync(Order order, CancellationToken ct);
> }
>
> // Infrastructure — implements it with EF Core
> public sealed class OrderRepository : IOrderRepository
> {
>     private readonly ApplicationDbContext _db;
>     public OrderRepository(ApplicationDbContext db) => _db = db;
>
>     public Task<Order?> GetAsync(Guid id, CancellationToken ct) =>
>         _db.Orders.FirstOrDefaultAsync(o => o.Id == id, ct);
>
>     public async Task AddAsync(Order order, CancellationToken ct)
>     {
>         await _db.Orders.AddAsync(order, ct);
>     }
> }
>
> // WebApi — the composition root
> builder.Services.AddScoped<IOrderRepository, OrderRepository>();
> ```

> [!tip] آزمون compile
> پروژه‌های `Infrastructure` و `WebApi` را حذف کنید و سعی کنید `Domain` + `Application` را build کنید. اگر هنوز کامپایل می‌شوند، dependency rule رعایت شده است — همان ایدهٔ *[[37 - Value Objects in Clean Architecture]]* در پوشهٔ DDD.

> [!info] بعدی
> درونی‌ترین پروژه — چه چیزی در آن زندگی می‌کند: [[05 - Domain Layer]].

---

**قبلی:** [[03 - Advantages and Disadvantages]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Domain Layer]]

#clean-architecture/dependency-rule
