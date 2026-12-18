---
title: Client Integrationها
lang: fa
dir: rtl
chapter: 18
section: Integrationها
tags:
  - dotnet-aspire
  - integrations
  - redis
  - output-cache
  - telemetry
created: 2026-11-15
---

> [!abstract] فصل ۱۸ — Integrationها
> **Client integrationها** (سمت مصرف‌کننده): یک خط client را **با retry، health check، logging و telemetry** ثبت می‌کند — از قبل پیکربندی‌شده.

# ۱۸ — Client Integrationها

> [!quote] از اسلاید
> سرویس را با **retries**، **health checkهای متناظر**، **logging** و **telemetry** پیکربندی می‌کند!!!!

## 🟪 Client Integration

> [!quote] از اسلاید — Client Integration
> ```csharp
> var builder = WebApplication.CreateBuilder(args);
>
> builder.AddServiceDefaults();
> builder.AddRedisOutputCache("cache");
>
> builder.Services.AddRazorComponents()
>        .AddInteractiveServerComponents();
>
> var app = builder.Build();
>
> app.UseOutputCache();
>
> app.MapRazorComponents<App>()
>    .AddInteractiveServerRenderMode();
>
> app.MapDefaultEndpoints();
>
> app.Run();
> ```

## 🟪 دو خطی که مهم‌اند

| خط | اثر |
| ---- | ------ |
| `builder.AddServiceDefaults();` | observability + resiliency + health checkها (فصل ۰۶–۰۹) |
| `builder.AddRedisOutputCache("cache");` | client مربوط به output cache با پشتوانهٔ Redis، `cache` = **نام resource** از AppHost |
| `app.UseOutputCache();` | middlewareای که از آن store استفاده می‌کند را فعال می‌کند |
| `app.MapDefaultEndpoints();` | `/health` و `/alive` را map می‌کند |

> [!info] نام resource همان قرارداد است
> `AddRedisOutputCache("cache")` وصل می‌شود چون AppHost یک resource به نام **`cache`** اعلام کرده. آن را در AppHost تغییرنام دهید و lookup سمت client شکست می‌خورد — نام *همان* اتصال است.

## 🟪 `AddServiceDefaults()` — چه چیزی می‌گیرید

```text
builder.AddServiceDefaults()
 ├── OpenTelemetry  (logs · metrics · traces → OTLP)      ch. 07
 ├── Resilience     (retry · timeout · circuit breaker)   ch. 08
 └── Health checks  (/health · /alive)                    ch. 09
```

| مزیت | چرا برای یک client مهم است |
| ------- | --------------------------- |
| instrumentation | فراخوانی‌های Redis در traceها کنار spanهای HTTP ظاهر می‌شوند |
| resilience | پرش‌های گذرای اتصال retry می‌شوند |
| health checkها | `/health` می‌تواند dependency cache را گزارش دهد |
| logging | با بقیهٔ app model correlation دارد |

> [!tip] الگوی پشت هر client integration
> ```csharp
> builder.AddServiceDefaults();          // platform defaults
> builder.AddRedisOutputCache("cache");  // service-specific client
> …
> app.MapDefaultEndpoints();             // health endpoints
> ```
> `RedisOutputCache` را با `AddNpgsqlDataSource`، `AddAzureBlobClient`، `AddRabbitMQClient`… عوض کنید — شکل هرگز تغییر نمی‌کند.

> [!warning] Hosting + client جفتی می‌آیند
> AppHost به `Aspire.Hosting.Redis` نیاز دارد، web app به `Aspire.StackExchange.Redis.OutputCaching`. یک نیمهٔ گم‌شده به‌شکل «no container started» یا «connection string not found» ظاهر می‌شود.

## 🟪 DEMO

> [!example] DEMO — .NET Aspire – Integrations
> AppHost را اجرا کنید، **Resources** را باز کنید، تأیید کنید `cache` یک **Container** است که *Running* گزارش می‌دهد، سپس front-end را دو بار hit کنید و ببینید درخواست دوم از cache در **Traces** سرو می‌شود.

---

**قبلی:** [[17 - Hosting Integrations]] · **بعدی:** [[19 - Flexible Integrations and Deployment]]

#dotnet-aspire/integrations
