---
title: Visual Studio Tooling برای .NET Aspire
lang: fa
dir: rtl
chapter: 14
section: Tooling
tags:
  - dotnet-aspire
  - tooling
  - visual-studio
  - debugging
created: 2026-11-15
---

> [!abstract] فصل ۱۴ — Tooling
> آنچه تجربهٔ Visual Studio روی CLI اضافه می‌کند: templateها، AppHost به‌شکل **یک پروژهٔ قابل‌اجرا**، درخت resourceها و debugging متصل‌شده.

# ۱۴ — Visual Studio Tooling برای .NET Aspire

## 🟥 AppHost به‌شکل یک پروژه

```text
Solution Explorer
├── AspireApp7                         ← solution
│   ├── AspireApp7.AppHost             ← startup project
│   │   ├── Connected Services
│   │   ├── Properties
│   │   ├── appsettings.json
│   │   └── C# Program.cs
│   ├── AspireApp7.ApiService
│   └── AspireApp7.Web
```

| قابلیت | چه چیزی به شما می‌دهد |
| ------- | ----------------- |
| **Templates** | `dotnet new aspire-starter` / *Add → .NET Aspire* items |
| **Startup project** | F5 روی AppHost کل گراف را راه می‌اندازد |
| **Resources tree** | resourceهای در حال اجرا و state آن‌ها، درون IDE |
| **Endpoints** | URLهای قابل‌کلیک به ازای هر resource |
| **Logs** | logهای تجمیع‌شده، به ازای هر resource |
| **Debugging** | breakpointها می‌توانند به processهای فرزند attach شوند |
| **Deploy** | `aspire publish` / manifestهای تولیدشده برای platform هدف |

## 🟥 Templateهایی که می‌گیرید

```bash
dotnet new aspire-starter -o MyApp        # AppHost + ApiService + Web + ServiceDefaults
dotnet new aspire-apphost -o MyApp.AppHost
dotnet new aspire-servicedefaults -o MyApp.ServiceDefaults
dotnet new aspire-empty -o MyApp          # empty AppHost
```

> [!info] همان تجربه، سه editor
> ستون *Tooling* در اسلاید **Visual Studio، Visual Studio Code و .NET CLI** را وعده می‌دهد. AppHost یک پروژهٔ معمولی C# است، پس مسیر CLI (`dotnet run --project …AppHost`) همیشه کار می‌کند — IDE فقط راحتی اضافه می‌کند.

## 🟥 اسکرین‌شات debugging روی اسلاید

> [!quote] از اسلاید (اسلاید: *Visual Studio Tooling for .NET Aspire*)
> یک session debug که روی `app.MapGet("/weatherforecast", …)` درون `Program.cs` متوقف شده، با پنل‌های Resources / Dependencies / Frameworks / Packages / Projects قابل‌مشاهده در سمت راست.

> [!tip] Breakpointها درون یک app orchestrate‌شده
> چون AppHost پروژه‌های فرزند را به‌شکل process شروع می‌کند، Visual Studio می‌تواند به آن‌ها attach شود. وقتی یک breakpoint hit شود، resourceهای دیگر به کار خود ادامه می‌دهند — که چطور یک فراخوانی *توزیع‌شده* را سرتاسری debug می‌کنید.

> [!warning] هم‌ترازی Rider / VS Code
> JetBrains Rider به **plugin مربوط به .NET Aspire** نیاز دارد؛ VS Code به extension **C# Dev Kit + .NET Aspire** نیاز دارد. بدون آن‌ها همچنان می‌توانید AppHost را اجرا و debug کنید، اما نمای یکپارچهٔ resourceها را از دست می‌دهید.

---

**قبلی:** [[13 - Orchestration with .NET Aspire]] · **بعدی:** [[15 - Service Discovery Before]]

#dotnet-aspire/tooling
