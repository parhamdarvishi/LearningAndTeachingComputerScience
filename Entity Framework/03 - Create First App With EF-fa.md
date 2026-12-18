---
title: ساخت اولین App با EF
lang: fa
dir: rtl
chapter: 3
section: شروع کار
tags:
  - entity-framework
  - ef-core
  - dbcontext
  - getting-started
created: 2026-11-14
---

> [!abstract] فصل ۰۳ — شروع کار
> اولین اپلیکیشن EF Core، سرتاسری: یک query LINQ چطور به SQL تبدیل می‌شود، دستور کار گام‌به‌گام **Console** و **Web API**، و دو typeی که هر app به آن نیاز دارد — **`DbContext`** و **`DbSet<TEntity>`**.

# ۰۳ — ساخت اولین App با EF

## EF Core چطور یک query را اجرا می‌کند

> [!quote] از منبع
> EF Core **queryهای LINQ-to-entities را به SQL ترجمه و اجرا می‌کند**؛ **تغییرات entityها را track می‌کند** و **آن تغییرات را در دیتابیس ذخیره می‌کند**.

```text
   ┌────────────┐   translate   ┌────────────┐   execute   ┌────────────┐
   │  LINQ query│──────────────►│    SQL     │────────────►│  Database  │
   │ (entities) │◄──────────────│  (raw)     │◄────────────│            │
   └────────────┘   materialize └────────────┘   rows      └────────────┘
         ▲                                                       │
         │                     track changes                     │
         └──────────────── SaveChanges() ◄──────────────────────┘
```

> [!info] درون pipeline
> 1. query LINQ توسط **EF** پردازش می‌شود.
> 2. EF تصمیم می‌گیرد کدام بخش‌ها **در دیتابیس** و کدام در **حافظه** ارزیابی شوند.
> 3. query به زبان query مخصوص **provider** ترجمه می‌شود (`SELECT …` برای SQL Server).
> 4. query به دیتابیس فرستاده می‌شود و **result set برگردانده می‌شود**.
> 5. provider سطرها را به entityها **materialize** می‌کند — آمادهٔ استفاده در کد شما.

## گام‌به‌گام — اپلیکیشن Console

> [!example] Console app (گام‌های عیناً از منبع)
> 1. یک پروژهٔ console app بسازید → `dotnet new console`
> 2. نصب → `dotnet add package Microsoft.EntityFrameworkCore.SqlServer` *(دستورهای SQL)*
> 3. نصب → `dotnet add package Microsoft.EntityFrameworkCore.Tools` *(ابزارها)*
> 4. modelهایتان را بسازید (**entityها**)
> 5. `DbContext` سفارشی خود را بسازید و از کلاس `DbContext` ارث ببرید
> 6. `DbSet`ها را اضافه کنید
> 7. override کردن `OnConfiguring`:
>    `protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder) { }`
> 8. یک migration اضافه کنید → `dotnet ef migrations add CreateDatabase`
> 9. دیتابیس را به‌روز کنید → `dotnet ef database update`

```csharp
// 1-2: dotnet new console
//      dotnet add package Microsoft.EntityFrameworkCore.SqlServer
//      dotnet add package Microsoft.EntityFrameworkCore.Tools

// 4. the entity
public class Student
{
    public int Id { get; set; }              // convention: PK
    public string Name { get; set; } = "";
    public int Grade { get; set; }
}

// 5-7. the context
public class AppDbContext : DbContext
{
    public DbSet<Student> Students { get; set; }   // 6. DbSet

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlServer(
            "Server=.;Database=SchoolDb;Trusted_Connection=True;TrustServerCertificate=True");
    }
}

// usage
using var db = new AppDbContext();
db.Students.Add(new Student { Name = "Sara", Grade = 3 });
db.SaveChanges();                                  // 9. INSERT into Students
```

```powershell
dotnet ef migrations add CreateDatabase
dotnet ef database update
```

## گام‌به‌گام — Web API

> [!example] Web API (گام‌های عیناً از منبع)
> 1. یک پروژهٔ web app بسازید
> 2. نصب → `dotnet add package Microsoft.EntityFrameworkCore.SqlServer`
> 3. نصب → `dotnet add package Microsoft.EntityFrameworkCore.Tools`
> 4. modelهایتان را بسازید
> 5. `DbContext` سفارشی خود را بسازید و از کلاس `DbContext` ارث ببرید
> 6. `DbSet`ها را اضافه کنید
> 7. `OnConfiguring` را اضافه کنید (یا context را در `Program.cs` ثبت کنید — ترجیحاً این)
> 8. یک migration اضافه کنید → `dotnet ef migrations add CreateDatabase`
> 9. دیتابیس را به‌روز کنید → `dotnet ef database update`

> [!tip] در Web API، connection string را hard-code نکنید
> context را از طریق IoC container ثبت کنید به‌جای `OnConfiguring`، تا optionها از `appsettings.json` بیایند:
>
> ```csharp
> builder.Services.AddDbContext<AppDbContext>(options =>
>     options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));
> ```
>
> همان setup مبتنی بر constructor است که تست و [[04 - DbContext Lifetime]] را ممکن می‌کند.

| گام | Console app | Web API |
| ---- | ----------- | ------- |
| Template | `dotnet new console` | `dotnet new webapi` |
| تنظیم context | `OnConfiguring` | `AddDbContext` در `Program.cs` |
| Lifetime | خودتان `new` می‌کنید | **scoped**، به ازای هر request |
| Migrationها | یکسان | یکسان |


## DbContext

> [!quote] از منبع
> یک نمونه از `DbContext` نمایان‌گر یک **نشست با دیتابیس** است، که می‌تواند برای **query** و **ذخیرهٔ** نمونه‌هایی از entityهای شما استفاده شود. `DbContext` **ترکیبی از الگوهای Unit Of Work و Repository** است.

مسئولیت‌هایش، دقیقاً همان‌طور که در منبع آمده:

| # | مسئولیت | معنا |
| :-: | -------------- | ------- |
| 1 | **مدیریت اتصال دیتابیس** | اتصال را باز / بسته می‌کند |
| 2 | **پیکربندی model و relationshipها** | `OnModelCreating`، conventionها، Fluent API |
| 3 | **query به دیتابیس** | LINQ روی `DbSet`ها |
| 4 | **ذخیرهٔ داده در دیتابیس** | `SaveChanges()` / `SaveChangesAsync()` |
| 5 | **پیکربندی change tracking** | می‌داند چه چیزی اضافه، تغییر یا حذف شده |
| 6 | **Caching** | identity map — یک نمونه به ازای هر کلید |
| 7 | **مدیریت تراکنش** | یک تراکنش به ازای هر `SaveChanges()` |

> [!info] Unit of Work + Repository
> بخش **Repository** همان `DbSet<T>` است — مجموعه‌ای که می‌توانید query کنید. بخش **Unit of Work** خودِ context است: هر تغییر را در حافظه نگه می‌دارد و آن‌ها را **به‌طور atomic** در یک `SaveChanges()` commit می‌کند.

## DbSet&lt;TEntity&gt;

> [!quote] از منبع
> می‌توانیم کلاس‌های domain را به entity تبدیل کنیم با مشخص کردنشان به‌شکل propertyهای نوع **`DbSet<TEntity>`**. این به Entity Framework اجازه می‌دهد **تغییراتشان را track کند** و عملیات **CRUD** را متناسب انجام دهد. queryهای LINQ روی یک `DbSet<TEntity>` **به queryهایی علیه دیتابیس ترجمه می‌شوند**.

```csharp
public class AppDbContext : DbContext
{
    public DbSet<Student> Students { get; set; }     // table Students
    public DbSet<Grade>   Grades   { get; set; }     // table Grades
}
```

## Schema دیتابیس — دو راه برای ساختنش

> [!example] از منبع
> 1. استفاده از متد **`EnsureCreated()`** — schema را یک‌بار می‌سازد، بدون تاریخچه، بدون upgrade.
> 2. استفاده از **Migration API** — نسخه‌بندی‌شده، افزایشی، انتخاب production.

| | `EnsureCreated()` | Migrationها |
| --- | --- | --- |
| schema را می‌سازد | ✅ | ✅ |
| نسخه‌ها را track می‌کند | ❌ | ✅ |
| می‌تواند بعداً تغییرات را اعمال کند | ❌ | ✅ |
| مناسب production | ❌ | ✅ |
| مناسب یک تست سریع | ✅ | — |

---

**قبلی:** [[02 - Databases and SQL]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - DbContext Lifetime]]

#ef/getting-started/dbcontext
