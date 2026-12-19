---
title: Migrationها
lang: fa
dir: rtl
chapter: 99
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
  - migrations
created: 2026-12-19
---

> [!abstract] فصل ۹۹ — Entity Framework
> `Add-Migration` و دوستانش — هم‌گام نگه داشتن schema با مدل.

# ۹۹ — Migrationها (Add-Migration)

## پیش‌نیاز

> باید یک کتابخانهٔ NuGet اضافهٔ EF Core به نام **`Microsoft.EntityFrameworkCore.Tools`** را در **پروژهٔ startup اپلیکیشن** نصب کنید.

```powershell
dotnet add package Microsoft.EntityFrameworkCore.Tools
```

آن پکیج cmdletهای PowerShell (`Add-Migration`، `Update-Database`) را فراهم می‌کند. برای CLI، به‌جایش ابزار `dotnet-ef` را نصب کنید.

## دستورها

| کار | Package Manager Console | .NET CLI |
| ---- | ----------------------- | -------- |
| ساخت migration | `Add-Migration InitialCreate` | `dotnet ef migrations add InitialCreate` |
| اعمال به database | `Update-Database` | `dotnet ef database update` |
| فهرست migrationها | `Get-Migration` | `dotnet ef migrations list` |
| حذف آخرین migration | `Remove-Migration` | `dotnet ef migrations remove` |
| تولید اسکریپت SQL | `Script-Migration` | `dotnet ef migrations script` |

## مشخص کردن پروژه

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

## یک migration چه چیزی دارد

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

> [!warning] همیشه migration تولیدشده را بازبینی کنید
> EF Core قصد را از diff مدل استنتاج می‌کند. یک rename می‌تواند به‌صورت **drop + add** تولید شود، که بی‌صدا داده را نابود می‌کند. `Up()` را پیش از اجرای `Update-Database` بخوانید.

> [!tip] اسکریپت برای production
> هرگز `Update-Database` را از یک ماشین توسعه‌دهنده علیه production اجرا نکنید. یک اسکریپت idempotent تولید و بازبینی کنید:
> ```powershell
> Script-Migration -Idempotent -Output migrate.sql
> ```

> [!info] اعمال migrationها در startup
> `db.Database.Migrate()` در `Program.cs` برای اپ‌های کوچک راحت است اما با **چند instance** خطرناک است — با هم race می‌کنند. یک گام deployment را ترجیح دهید، یا از migration bundle استفاده کنید.

---

**قبلی:** [[98 - Install EF Core]] · **بعدی:** [[100 - Data Redaction and Masking]]

#rest-api/ef-core
