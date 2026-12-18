---
title: Integrationها و Deployment انعطاف‌پذیر
lang: fa
dir: rtl
chapter: 19
section: Deployment
tags:
  - dotnet-aspire
  - deployment
  - integrations
  - aspnet-core
created: 2026-11-15
---

> [!abstract] فصل ۱۹ — Deployment
> «**چطور امروز انجامش می‌دهید**» در برابر راه Aspire: AppHost تنها جایی است که resourceها اعلام می‌شوند — هدف‌های deployment به یک انتخاب تبدیل می‌شوند، نه یک بازنویسی.

# ۱۹ — Integrationها و Deployment انعطاف‌پذیر

## 🟦 امروز چطور انجامش می‌دهید

> [!quote] از اسلاید
> **How You Do It Today!** — AWS CDK · Azure Dev CLI · Visual Studio

| ابزار | دامنه | عیب |
| ---- | ----- | -------- |
| **AWS CDK** | infrastructure-as-code برای AWS | model جدا از app |
| **Azure Dev CLI** (`azd`) | provision + deploy | model دیگری برای هم‌گام نگه‌داشتن |
| **Visual Studio** publish | publish profileها به ازای هر پروژه | یک profile به ازای هر پروژه |

> [!warning] مسئلهٔ تکرار
> امروز همان topolog *دو بار* توصیف می‌شود: یک‌بار در C# برای توسعهٔ محلی، و دوباره در YAML / CDK / publish profileها برای deployment. این دو بی‌صدا از هم واگرا می‌شوند، و فقط production متوجه می‌شود.

## 🟦 راه Aspire

> [!quote] از اسلاید — AppHost
> ```csharp
> var builder = DistributedApplication.CreateBuilder(args);
>
> var cache = builder.AddRedis("cache")
>                    .WithRedisCommander();
>
> var api = builder.AddProject<Projects.MyWeatherHub_Api>("api")
>                  .WithReference(cache);
>
> var web = builder.AddProject<Projects.MyWeatherHub>("myweatherhub")
>                  .WithReference(api);
>
> builder.Build().Run();
> ```

## 🟦 یک model، دو مصرف‌کننده

```text
                ┌──────────── AppHost (C# app model) ────────────┐
                │  cache (Redis)   api (project)   web (project) │
                └───────┬───────────────────────────────┬────────┘
                        │                               │
              dotnet run (development)         aspire publish / azd
                        │                               │
                        ▼                               ▼
              local processes & containers      deployment artifacts
              + Developer Dashboard             (manifests / Bicep / …)
```

| نیاز | ابزار |
| ---- | ---- |
| اجرای محلی | `dotnet run --project …AppHost` |
| deployment artifacts | `aspire publish` / `azd up` با یک integration آگاه از Aspire |
| بررسی topolog | Developer Dashboard (فصل ۱۰) |

> [!info] `WithRedisCommander()` و هم‌خانواده‌هایش
> extensionهای tooling مثل `WithRedisCommander()`، `WithPgAdmin()` یا `WithDataVolume()` بخشی از همان model fluent هستند — راحتی‌های توسعه اعلام‌شده **کنار** resourceی که به آن تعلق دارند، نه در یک script جدا.

> [!success] چرا «انعطاف‌پذیر»
> چون topolog در **یک** فایل C# زندگی می‌کند، می‌توانید platform هدف را بدون دست‌زدن به کد اپلیکیشن عوض کنید: سرویس‌ها از قبل configuration خودشان را از طریق environment variableهای تزریق‌شده می‌گیرند (فصل ۱۶)، پس اهمیتی نمی‌دهند *کجا* اجرا می‌شوند.

> [!tip] چک‌لیست deployment
> - `AddServiceDefaults()` در هر resource (telemetry، resilience، health).
> - resourceهای نام‌دار، referenced با `WithReference` — هرگز URLهای hard-code شده.
> - secretها از یک secret store، نه از `appsettings.json`.
> - endpointهای health محافظت‌شده و سیم‌کشی‌شده به probeهای platform شما.

---

**قبلی:** [[18 - Client Integrations]] · **بعدی:** [[20 - References and Why Aspire]]

#dotnet-aspire/deployment
