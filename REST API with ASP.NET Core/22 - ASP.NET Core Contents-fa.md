---
title: محتویات ASP.NET Core
lang: fa
dir: rtl
chapter: 22
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
created: 2026-12-19
---

> [!abstract] فصل ۲۲ — ASP.NET Core
> نقشه‌ای از بلوک‌های سازندهٔ یک اپلیکیشن ASP.NET Core — از آن به‌عنوان چک‌لیست موضوعات استفاده کنید.

# ۲۲ — محتویات ASP.NET Core

## بلوک‌های سازنده

| # | مؤلفه | پوشش در |
| :-: | --------- | ---------- |
| 1 | `Program.cs` | [[23 - Program.cs]] |
| 2 | Dependency injection (serviceها) | [[27 - Dependency Injection]] |
| 3 | Middleware | [[35 - Middleware]] |
| 4 | Host | [[59 - Host]] |
| 5 | Serverها | [[21 - ASP.NET Core Overview]] |
| 6 | Configuration | [[60 - Configuration]] |
| 7 | Environmentها | [[63 - Environments]] |
| 8 | Logging | [[65 - Logging]] |
| 9 | Routing | [[41 - Attribute Routing]] |
| 10 | Error handling | [[44 - Error Handling]] |
| 11 | ساخت HTTP request | [[64 - Making HTTP Requests]] |
| 12 | Content root | [[23 - Program.cs]] |
| 13 | Web root | [[23 - Program.cs]] |
| 14 | منابع تکمیلی | مستندات رسمی |

## چطور کنار هم می‌نشینند

```text
Program.cs
 ├─ Configuration ───────────────► appsettings.json / env vars / CLI
 ├─ Logging ─────────────────────► Console, Serilog, OpenTelemetry
 ├─ Services (DI container) ─────► IServiceCollection ──► IServiceProvider
 ├─ Host ────────────────────────► WebApplication / Generic Host
 └─ Request pipeline (middleware)
      ├─ Routing
      ├─ Authentication / Authorization
      ├─ Endpoints → Controllers → Services → Data
      └─ Error handling (wraps everything)
```

> [!tip] content root در برابر web root
> - **Content root** — مسیر پایهٔ اپلیکیشن (`appsettings.json`، `wwwroot`، viewها).
> - **Web root** — زیرپوشه‌ای که فایل‌های static را سرو می‌کند، به‌طور پیش‌فرض `wwwroot`.

---

**قبلی:** [[21 - ASP.NET Core Overview]] · **بعدی:** [[23 - Program.cs]]

#rest-api/aspnet-core
