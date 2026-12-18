---
title: Orchestration با .NET Aspire
lang: fa
dir: rtl
chapter: 13
section: Orchestration
tags:
  - dotnet-aspire
  - orchestration
  - apphost
created: 2026-11-15
---

> [!abstract] فصل ۱۳ — Orchestration
> تصویر «**after**»: کل ماجرای startup به **چهار خط C#** در AppHost تبدیل می‌شود — بدون property page، بدون فهرست پورت، بدون ترتیب شروع.

# ۱۳ — Orchestration با .NET Aspire

## 🟧 Program.cs تولیدشده

> [!quote] از اسلاید — Orchestration
> ```csharp
> var builder = DistributedApplication.CreateBuilder(args);
>
> builder.AddProject<Projects.ApiService>("apiservice");
> builder.AddProject<Projects.Web>("webfrontend");
>
> builder.Build().Run();
> ```

> [!info] خط به خط
> - `DistributedApplication.CreateBuilder(args)` — شما یک **app model** می‌سازید، نه یک app مربوط به ASP.NET.
> - `AddProject<TProjects.ApiService>("apiservice")` — نام resource یعنی **`apiservice`** همان نام DNSای می‌شود که resourceهای دیگر استفاده می‌کنند.
> - `builder.Build().Run()` — همه چیز را با ترتیب درست شروع کن و dashboard را باز کن.

## 🟧 بعدش dashboard چه نشان می‌دهد

```text
Resources                                             [ filter …
 Type     Name          State     Start time    Source                  Endpoints
 Project  apiservice    Running   2:34:57 PM    AspireApp7.ApiService…  —
 Project  webfrontend   Running   2:34:57 PM    AspireApp7.Web.csproj   https://localhost:7107
```

## 🟧 قبل → بعد

| دغدغه | قبل (فصل ۱۲) | بعد |
| ------- | --------------- | ----- |
| فهرست startup | property pageهای Solution | فراخوانی‌های `AddProject<...>` |
| ترتیب شروع | دستی | محاسبه‌شده از گراف `WithReference` |
| پورت‌ها | hard-code در `launchSettings.json` | به‌طور خودکار تخصیص و تزریق می‌شوند |
| logها | چند console | یک dashboard |
| اشتراک با تیم | `.suo` (فقط محلی) | `Program.cs` (در source control) |

> [!tip] نام‌های strongly typed در Projects.*
> `Projects.ApiService` از فایل `AspireApp7.AppHost/Projects.cs` که از source تولید می‌شود می‌آید. **در زمان compile بررسی می‌شود**: یک پروژه را تغییرنام دهید و AppHost دیگر کامپایل نمی‌شود به‌جای اینکه بی‌صدا در runtime شکست بخورد.

> [!success] آن چهار خط تم کل مجموعه‌اند
> هر چه بعد می‌آید — service discovery (فصل ۱۶)، integrationها (فصل ۱۷)، deployment (فصل ۱۹) — **resourceهای بیشتر و referenceهای بیشتر** است که به همین فایل اضافه می‌شود.

## 🟧 DEMO

> [!example] DEMO — .NET Aspire – Orchestration
> ```bash
> dotnet run --project AspireApp7.AppHost
> ```
> تماشا کنید هر دو پروژه در dashboard شروع شوند، سپس یکی را از dashboard متوقف کنید و تغییر state را ببینید.

---

**قبلی:** [[12 - Orchestration Before]] · **بعدی:** [[14 - Visual Studio Tooling for .NET Aspire]]

#dotnet-aspire/orchestration
