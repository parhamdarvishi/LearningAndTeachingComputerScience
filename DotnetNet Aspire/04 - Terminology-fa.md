---
title: اصطلاحات
lang: fa
dir: rtl
chapter: 4
section: شروع کار
tags:
  - dotnet-aspire
  - getting-started
  - app-model
  - terminology
created: 2026-11-15
---

> [!abstract] فصل ۰۴ — شروع کار
> پنج واژه‌ای که کل مجموعه بر آن‌ها تکیه دارد: **app model**، **app host**، **resource**، **integration**، **reference**.

# ۰۴ — اصطلاحات

> [!quote] از اسلاید
> پیش از ادامه، چند اصطلاح رایج در .NET Aspire را در نظر بگیرید.

## 🟦 ۱. App model

> مجموعه‌ای از **resourceها** که اپلیکیشن توزیع‌شدهٔ شما را می‌سازند (`DistributedApplication`)، تعریف‌شده درون namespace مربوط به `Aspire.Hosting.ApplicationModel`. برای تعریفی رسمی‌تر، *Define the app model* را ببینید.

```csharp
// the app model is literally the builder graph you write in Program.cs
var builder = DistributedApplication.CreateBuilder(args);
```

## 🟦 ۲. App host / پروژهٔ Orchestrator

> پروژهٔ .NET که app model را orchestrate می‌کند، با پسوند **`*AppHost`** (طبق قرارداد) نام‌گذاری شده.

```text
MyWeatherHub/
├── MyWeatherHub.AppHost/        ← orchestrates everything
├── MyWeatherHub.ApiService/     ← a resource
├── MyWeatherHub.Web/            ← a resource
└── MyWeatherHub.ServiceDefaults/← shared defaults
```

## 🟦 ۳. Resource

> یک resource بخش وابسته‌ای از یک اپلیکیشن است، مثل **پروژهٔ .NET، container، executable، دیتابیس، cache یا cloud service**. نمایان‌گر هر بخشی از اپلیکیشن است که می‌تواند مدیریت یا reference شود.

| نوع resource | با چه اضافه می‌شود |
| ------------- | ---------- |
| پروژهٔ .NET | `AddProject<TProjects.X>("name")` |
| container | `AddContainer("name", "image:tag")` |
| executable | `AddExecutable(...)` / `AddNpmApp(...)` |
| دیتابیس | `AddDatabase("db")` روی یک resource سرور |
| cache | `AddRedis("cache")` |
| cloud service | integrationهای Azure (`AddAzureStorage`، …) |

## 🟦 ۴. Integration

> یک integration یک **بستهٔ NuGet** است — یا برای **app host** که **یک resource را model می‌کند**، یا بسته‌ای که **یک client را برای استفاده در یک اپ مصرف‌کننده پیکربندی می‌کند**.

> [!info] دو نیمهٔ یک جفت
> `Aspire.Hosting.Redis` (سمت hosting، در AppHost) + `Aspire.StackExchange.Redis` (سمت client، در API). یکی container را اضافه می‌کند، دیگری client، health check و telemetry را.

## 🟦 ۵. Reference

> یک reference یک **ارتباط بین resourceها** تعریف می‌کند، که به‌شکل یک dependency با API مربوط به **`WithReference`** بیان می‌شود.

```csharp
var apiService = builder.AddProject<Projects.ApiService>("apiservice");

builder.AddProject<Projects.Web>("webfrontend")
       .WithReference(apiService);   // ← reference / dependency
```

> [!tip] مدل ذهنی
> - **AppHost** = دیاگرام سیم‌کشی.
> - **Resource** = یک جعبه روی دیاگرام.
> - **WithReference** = یک فلش بین جعبه‌ها.
> - **Integration** = بستهٔ NuGetی که می‌داند چطور آن نوع جعبه را بکشد.

> [!success] خلاصه
> اگر می‌توانید بگویید *«AppHost از طریق hosting integration به یک resource مربوط به Postgres ارجاع می‌دهد»*، از ۸۰٪ واژگانی که در فصل‌های ۱۲ تا ۱۹ به کار می‌رود خبر دارید.

---

**قبلی:** [[03 - Quick Start]] · **بعدی:** [[05 - Initial App Walkthrough (Demo)]]

#dotnet-aspire/terminology
