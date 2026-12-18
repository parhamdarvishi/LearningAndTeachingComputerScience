---
title: Lifetime مربوط به DbContext
lang: fa
dir: rtl
chapter: 4
section: شروع کار
tags:
  - entity-framework
  - ef-core
  - dbcontext
  - lifetime
  - dependency-injection
created: 2026-11-14
---

> [!abstract] فصل ۰۴ — شروع کار
> یک `DbContext` **thread-safe نیست** و state نگه می‌دارد، پس lifetime آن درستی app شما را تعیین می‌کند. به‌طور پیش‌فرض **scoped** است — یک نمونه به ازای هر HTTP request — و هرگز نباید توسط سرویس بلندعمرتری capture شود.

# ۰۴ — Lifetime مربوط به DbContext

## قاعده

> [!quote] از منبع
> به‌طور پیش‌فرض، contextهای Entity Framework با **lifetime از نوع scoped** به service container اضافه می‌شوند، چون **عملیات دیتابیس در web app معمولاً به client request محدود است**. برای استفاده از lifetime متفاوت، lifetime را با یک **overload مربوط به `AddDbContext`** مشخص کنید. **سرویس‌های با یک lifetime داده‌شده نباید از database context با lifetime کوتاه‌تر از lifetime خود سرویس استفاده کنند.**

```text
   HTTP request ───────────────────────────────────────────►
        │
        ├── Controller ──────► AppDbContext  (scoped — created here)
        ├── Service A  ──────► AppDbContext  (same instance)
        └── Service B  ──────► AppDbContext  (same instance)
        │
        └── request ends ────► context disposed
```

## چرا scoped

| Lifetime | چه وقت ساخته می‌شود | برای `DbContext` امن است؟ | کاربرد |
| -------- | ------------------ | --------------------- | -------- |
| **Transient** | هر injection | ✅ اما اسراف‌آمیز | واحدهای کار کوتاه‌عمر و ایزوله |
| **Scoped** | یک‌بار به ازای هر request / scope | ✅ **پیش‌فرض** | web appها، minimal APIها |
| **Singleton** | یک‌بار به ازای کل اپلیکیشن | ❌ **هرگز** | — |

> [!danger] یک سرویس singleton نباید یک context از نوع scoped را capture کند
> یک singleton برای کل اپلیکیشن زندگی می‌کند در حالی که context برای یک request زندگی می‌کند، پس singleton یک context **dispose‌شده** را زنده نگه می‌دارد و بین threadها به اشتراک می‌گذارد. نتیجه:

> - `ObjectDisposedException: Cannot access a disposed context instance`
> - `InvalidOperationException: A second operation was started on this context instance`
> - نشت identity-map: entityهای cache‌شده از request #۱ به request #۱۰۰ سرو می‌شوند
>
> راه‌حل `IServiceScopeFactory` / `IDbContextFactory<T>` است — به ازای هر واحد کار یک context **تازه** بسازید.

## ثبت context

> [!example] سه راه برای دادن option به یک context
> 1. **`OnConfiguring`** — context خودش را پیکربندی می‌کند (برای console app خوب، برای تست بد).
> 2. **Constructor injection** — `public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)`.
> 3. **در IoC container** — `builder.Services.AddDbContext<AppDbContext>(…)`.

```csharp
// 2. constructor overload
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
}

// 3. registration (+ optional explicit lifetime)
builder.Services.AddDbContext<AppDbContext>(
    options => options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));

builder.Services.AddDbContext<AppDbContext>(
    options => options.UseSqlServer(connectionString),
    contextLifetime: ServiceLifetime.Scoped,        // this *is* the default
    optionsLifetime: ServiceLifetime.Singleton);    // options may live longer
```

> [!tip] Background jobها به factory نیاز دارند
> برای یک singleton (`BackgroundService`، `Quartz` job) از **`AddDbContextFactory<T>`** استفاده کنید و به ازای هر تکرار یک context بسازید:
>
> ```csharp
> builder.Services.AddDbContextFactory<AppDbContext>(o => o.UseSqlServer(cs));
>
> public class Worker(IDbContextFactory<AppDbContext> factory) : BackgroundService
> {
>     protected override async Task ExecuteAsync(CancellationToken ct)
>     {
>         await using var db = await factory.CreateDbContextAsync(ct);
>         // … one unit of work …
>     }
> }
> ```

## چه وقت queryها اجرا می‌شوند؟

> [!quote] از منبع
> یک query LINQ **نه** وقتی اجرا می‌شود که آن را می‌نویسید — وقتی اجرا می‌شود که آن را **enumerate** می‌کنید:
> - وقتی نتایج را در یک حلقهٔ `for`/`foreach` **پیمایش** می‌کنید، یا
> - وقتی از یک operator مثل **`ToList`، `ToArray`، `Single`، `Count`** یا overloadهای **async** معادلشان استفاده می‌کنید.

```csharp
var query = db.Students.Where(s => s.Grade > 2);   // nothing sent yet (deferred)

foreach (var s in query) { }                         // ← SQL executes here
var list  = query.ToList();                          // ← or here
var count = await query.CountAsync();                // ← or here
```

> [!warning] باگ کلاسیک
> اگر context پیش از enumeration dispose شود، query به‌تعویق‌افتاده `ObjectDisposedException` می‌دهد. همیشه **درون** scope‌ای که صاحب context است materialize کنید (`ToList()`).

---

**قبلی:** [[03 - Create First App With EF]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Saving Data]]

#ef/getting-started/lifetime
