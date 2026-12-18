---
title: Hosting Integrationها
lang: fa
dir: rtl
chapter: 17
section: Integrationها
tags:
  - dotnet-aspire
  - integrations
  - postgres
  - redis
  - containers
created: 2026-11-15
---

> [!abstract] فصل ۱۷ — Integrationها
> **Hosting integrationها** (سمت AppHost): یک خط یک سرویس را model می‌کند، و Aspire **container image را pull می‌کند و آن را شروع می‌کند** در Docker یا Podman.

# ۱۷ — Hosting Integrationها

> [!quote] از اسلاید
> به‌طور خودکار container image را pull می‌کند و آن را در **Docker** یا **Podman** شروع می‌کند!

## 🟪 Hosting Integration

> [!quote] از اسلاید — Hosting Integration
> ```csharp
> var builder = DistributedApplication.CreateBuilder(args);
>
> var postgres = builder.AddPostgres("postgres").WithPgAdmin();
> var db = postgres.AddDatabase("db");
>
> var cache = builder.AddRedis("cache");
>
> var apiService = builder.AddProject<Projects.ApiService>("apiservice")
>                         .WithReference(db);
>
> builder.AddProject<Projects.Web>("webfrontend")
>        .WithReference(apiService)
>        .WithReference(cache);
>
> builder.Build().Run();
> ```

## 🟪 چه چیزی می‌سازد

| فراخوانی | نتیجه روی ماشین شما |
| ---- | ---------------------- |
| `AddPostgres("postgres")` | container مربوط به `postgres`، volume، رمز تولیدشده |
| `.WithPgAdmin()` | یک container اضافهٔ **pgAdmin**، سیم‌کشی‌شده به سرور |
| `.AddDatabase("db")` | یک **resource** دیتابیس (نه container) |
| `AddRedis("cache")` | container مربوط به `redis` با رمز تولیدشده |
| `.WithReference(db)` | connection string تزریق‌شده به API |
| `.WithReference(cache)` | اتصال Redis تزریق‌شده به web app |

```text
                      ┌──────────────── AppHost ────────────────┐
                      │                                        │
   ┌────────────┐     │   webfrontend ──WithReference──► cache │     ┌──────────┐
   │  browser   │────►│        │                              │────►│  redis   │
   └────────────┘     │        │ apiservice ──WithReference──► db     └──────────┘
                      │                              │         │
                      │                              ▼         │     ┌──────────┐
                      │                        postgres ───────┼────►│ postgres │
                      └────────────────────────────────────────┘     └──────────┘
                                                                    (+ pgAdmin)
```

> [!info] container image، نه یک installer
> نه نصب SQL Server Express، نه سرویس Redis محلی. Aspire تصویر رسمی را اجرا می‌کند، پس ماشین توسعه‌دهنده به environment deploy‌شده بسیار نزدیک‌تر است.

> [!warning] اولین اجرا کند است
> اولین `dotnet run` تصاویر را دانلود می‌کند (Postgres + pgAdmin + Redis). اجراهای بعدی از تصاویر و volumeهای cache‌شده استفاده می‌کنند.

> [!tip] جایگزین‌های محلی
> به container اجبار نمی‌شوید: integrationها از اشاره به یک سرور **موجود** هم پشتیبانی می‌کنند:
> ```csharp
> builder.AddConnectionString("db", "Server=localhost;Database=app;…");
> ```

---

**قبلی:** [[16 - Service Discovery with .NET Aspire]] · **بعدی:** [[18 - Client Integrations]]

#dotnet-aspire/integrations
