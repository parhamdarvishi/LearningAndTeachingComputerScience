---
title: پیش از شروع یک پروژه
lang: fa
dir: rtl
chapter: 42
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - project-setup
  - devops
created: 2026-12-19
---

> [!abstract] فصل ۴۲ — ASP.NET Core
> پیش از نوشتن business logic، **شش چیز** را ست کنید. شبیه overhead به نظر می‌رسند، اما وقتی solution بزرگ شد جلوی درد زیادی را می‌گیرند.

# ۴۲ — پیش از شروع یک پروژه

## شش گام setup

### ۱. یک `.editorconfig` اضافه کنید

> تیم شما نباید در هر pull request روی فرمت‌بندی و نام‌گذاری وقت تلف کند.

```ini
root = true

[*.cs]
indent_style = space
indent_size = 4
dotnet_sort_system_directives_first = true
csharp_style_namespace_declarations = file_scoped:warning
dotnet_diagnostic.CA2007.severity = none
```

### ۲. تنظیمات build را مرکز‌گرا کنید

> target framework، بررسی‌های nullable، warningها و قواعد build مشترک باید در **یک جا** زندگی کنند.

```xml
<!-- Directory.Build.props -->
<Project>
  <PropertyGroup>
    <TargetFramework>net8.0</TargetFramework>
    <Nullable>enable</Nullable>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  </PropertyGroup>
</Project>
```

### ۳. نسخه‌های پکیج NuGet را مرکز‌گرا کنید

> این کار به‌روزرسانی را آسان می‌کند و کمک می‌کند از استفادهٔ پروژه‌های مختلف از نسخه‌های مختلف یک پکیج پرهیز کنید.

```xml
<!-- Directory.Packages.props -->
<Project>
  <PropertyGroup>
    <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>
  </PropertyGroup>
  <ItemGroup>
    <PackageVersion Include="FluentValidation.AspNetCore" Version="11.3.0" />
  </ItemGroup>
</Project>
```

### ۴. static analysis اضافه کنید

> مسائل رایج را **حین build** بگیرید، نه هفته‌ها بعد در جست‌وجوی باگ.

```ini
# .editorconfig
dotnet_analyzer_diagnostic.category-Usage.severity = warning
dotnet_analyzer_diagnostic.category-Performance.severity = warning
```

### ۵. setup محلی را تکرارپذیر کنید

> چه از **Docker Compose** استفاده کنید چه **.NET Aspire**، همهٔ اعضای تیم باید بتوانند همان setup اپ را محلی اجرا کنند.

```yaml
# docker-compose.yml
services:
  sql:
    image: mcr.microsoft.com/mssql/server:2022-latest
    ports: ["1433:1433"]
```

### ۶. CI را زود ست کنید

> هر تغییر باید **پیش از رسیدن به main branch** build و test شود.

```yaml
# .github/workflows/ci.yml
- run: dotnet restore
- run: dotnet build --no-restore -c Release
- run: dotnet test --no-build -c Release
```

## چرا زحمت؟

| گام | مشکلی که جلوگیری می‌کند |
| ---- | ------------------- |
| `.editorconfig` | diffهای شلوغ، بحث‌های استایل |
| تنظیمات build مرکز‌گرا | قواعد کامپایلر متفاوت به‌ازای هر پروژه |
| نسخه‌های مرکزی پکیج | version drift، «روی سیستم من کار می‌کند» |
| static analysis | باگ‌های پیدا شده در production به‌جای CI |
| setup محلی تکرارپذیر | روزهای onboarding، محیط‌های ناسازگار |
| CI زودهنگام | `main` شکسته، غافلگیری‌های integration دیرهنگام |

> [!tip] این کار را روز اول انجام دهید
> هر مورد **دقایقی** طول می‌کشد و **روزها** صرفه‌جویی می‌کند. اعمال بعدی `.editorconfig` یا مدیریت مرکزی پکیج روی ۲۰ پروژه به‌طور قابل‌توجهی سخت‌تر است.

---

**قبلی:** [[41 - Attribute Routing]] · **بعدی:** [[43 - CORS]]

#rest-api/project-setup
