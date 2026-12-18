---
title: Migrationها
lang: fa
dir: rtl
chapter: 14
section: Runtime
tags:
  - entity-framework
  - ef-core
  - migrations
  - tooling
created: 2026-11-14
---

> [!abstract] فصل ۱۴ — Runtime
> **Migrationها** schema دیتابیس را با model در EF Core هم‌گام نگه می‌دارند در حالی که داده را حفظ می‌کنند. یک دستور تغییر را می‌نویسد، یک دستور آن را اعمال می‌کند، و جدول `__EFMigrationsHistory` به یاد می‌آورد چه چیزی اجرا شده.

# ۱۴ — Migrationها

## Migration چیست

> [!quote] از منبع
> **Migration** راهی برای **هم‌گام نگه داشتن schema دیتابیس با model در EF Core** با **حفظ داده** است.

```text
   model (C#)  ──►  diff  ──►  migration file (Up / Down)  ──►  database
      │              ▲                  │
      └──────────────┘                  └── __EFMigrationsHistory records what ran
              ModelSnapshot.cs
```

## افزودن یک migration

> [!quote] از منبع
> برای استفاده از EF Core Migrations API باید بستهٔ NuGet **`Microsoft.EntityFrameworkCore.Tools`** را نصب کنیم.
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

| دستور | shell |
| ------- | ----- |
| `add-migration dbInit` | Package Manager Console (Visual Studio) |
| `dotnet ef migrations add dbInit` | هر ترمینالی |

## پوشهٔ Migrations

> [!quote] از منبع
> دستور **`Add-Migration`** **دیتابیس را نمی‌سازد**. فقط **دو فایل snapshot** در پوشهٔ `Migrations` می‌سازد:
> 1. **`<timestamp>_<MigrationName>.cs`** — فایل اصلی migration، با عملیات در متدهای **`Up()`** و **`Down()`**. `Up()` کد **ساختن** objectهای DB را دارد، `Down()` کد **حذف** آن‌ها را.
> 2. **`<ContextClassName>ModelSnapshot.cs`** — یک **snapshot از model فعلی شما**، که برای تعیین **چه چیزی تغییر کرده** هنگام ساختن **migration بعدی** استفاده می‌شود.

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

| فایل | هدف |
| ---- | ------- |
| `<timestamp>_<Name>.cs` | چه کاری بکند (`Up`) و چطور برگرداندش (`Down`) |
| `<timestamp>_<Name>.Designer.cs` | model *همان‌طور که در آن migration بود* |
| `<Context>ModelSnapshot.cs` | model *همان‌طور که حالاست* — مبنای diff |
| `__EFMigrationsHistory` (جدول) | `MigrationId`های اعمال‌شده، به ترتیب |

## به‌روزرسانی دیتابیس

> [!quote] از منبع
> - `update-database -verbose`
> - `dotnet ef database update`

> [!quote] از منبع — `-verbose` چه نشان می‌دهد
> گزینهٔ **`-verbose`** هنگام ساختن دیتابیس logها را نشان می‌دهد. دیتابیسی با **نام و مکان مشخص‌شده در connection string** که در متد **`UseSqlServer()`** به کار رفته می‌سازد. **یک جدول به ازای هر entity** می‌سازد — `Student` و `Grade` — و همچنین جدول **`__EFMigrationsHistory`** را می‌سازد که **تاریخچهٔ migrationهای اعمال‌شده در طول زمان** را ذخیره می‌کند.

```powershell
dotnet ef database update -verbose
dotnet ef database update AddGradeTable       # up to a specific migration
dotnet ef database update 0                   # roll back everything (runs every Down)
```

## تولید SQL script

> [!quote] از منبع
> توصیه می‌شود migrationها را با **تولید SQL scriptها** به دیتابیس production منتقل کنید.

```powershell
dotnet ef migrations script -o deploy.sql                        # all migrations
dotnet ef migrations script FromMigration ToMigration -o part.sql # a range
dotnet ef migrations script --idempotent -o deploy.sql           # safe to re-run
```

> [!tip] چرا script به‌جای `database update`
> deployهای production معمولاً از طریق DBA یا pipelineای می‌گذرند که **نه tooling EF دارد** و **نه model**. یک script قابل review است، idempotent است (`--idempotent`) و قابل نسخه‌بندی — و می‌تواند تغییر را در یک تراکنش بپیچد.

| وضعیت | دستور |
| --------- | ------- |
| توسعهٔ محلی | `dotnet ef database update` |
| CI / production | `dotnet ef migrations script --idempotent` |
| migration بد، هنوز push نشده | `dotnet ef migrations remove` |
| همان تغییر را برگردان | `dotnet ef migrations remove` + یک migration تازه |

> [!danger] هرگز یک migration اعمال‌شده را ویرایش نکنید
> وقتی یک migration جایی اجرا شده، تغییر `Up()` آن بی‌صدا هر environment را از هم‌گامی درمی‌آورد. به‌جایش یک migration **تازه** اضافه کنید. ویرایش دستی فقط *قبل از* اعمال‌شدن قابل قبول است.

---

**قبلی:** [[13 - Change Tracking]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - Querying and Loading]]

#ef/runtime/migrations
