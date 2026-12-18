---
title: شروع سریع
lang: fa
dir: rtl
chapter: 3
section: شروع کار
tags:
  - dotnet-aspire
  - getting-started
  - prerequisites
created: 2026-11-15
---

> [!abstract] فصل ۰۳ — شروع کار
> چه چیزی باید **قبل از** اولین `dotnet run` نصب باشد: SDK، container runtime و یک IDE — به‌علاوهٔ لینک tutorial رسمی.

# ۰۳ — شروع سریع

## 🟦 پیش‌نیازها

> [!quote] از اسلاید — پیش‌نیازها
> برای کار با .NET Aspire باید این‌ها را به‌صورت محلی نصب داشته باشید:
> - **.NET 8.0** یا **.NET 9.0**
> - یک **OCI compliant container runtime**، مثل: **Docker Desktop** یا **Podman**. برای اطلاعات بیشتر، *Container runtime* را ببینید.
> - یک IDE یا code editor، مثل: **Visual Studio 2022 نسخهٔ 17.9 یا بالاتر** *(اختیاری)*، **Visual Studio Code** *(اختیاری)*، **C# Dev Kit extension** *(اختیاری)*، **JetBrains Rider با plugin مربوط به .NET Aspire** *(اختیاری)*.

| پیش‌نیاز | لازم؟ | نکته‌ها |
| ----------- | :-----: | ----- |
| .NET 8.0 یا .NET 9.0 SDK | ✔ لازم | خود AppHost روی آن اجرا می‌شود |
| OCI container runtime | ✔ لازم | Docker Desktop **یا** Podman — Aspire خودش imageها را pull می‌کند |
| Visual Studio 2022 17.9+ | اختیاری | بهترین dashboard و debugging AppHost |
| Visual Studio Code + C# Dev Kit | اختیاری | extension مربوط به .NET Aspire، dashboard را اضافه می‌کند |
| JetBrains Rider + Aspire plugin | اختیاری | تجربه‌ای معادل در Rider |

> [!warning] پیش‌نیازی که همه فراموش می‌کنند
> **یک container runtime اجباری است**، حتی برای پروژه‌ای که «فقط از SQL Server محلی استفاده می‌کند». integrationهایی مثل `AddPostgres` / `AddRedis` در اولین اجرا یک container image را دانلود و شروع می‌کنند. اگر Docker Desktop در حال اجرا نباشد، AppHost راه می‌افتد اما resourceها در حالت **Starting** گیر می‌کنند.

Tutorial رسمی: <https://learn.microsoft.com/en-us/dotnet/aspire/get-started/build-your-first-aspire-app?pivots=visual-studio>

## 🟦 دو جمله‌ای که Aspire را تعریف می‌کنند

> [!quote] از اسلاید
> .NET Aspire **APIهایی برای بیان resourceها و dependencyها** درون اپلیکیشن توزیع‌شدهٔ شما فراهم می‌کند. در کنار این APIها، **tooling**ی هست که چندین سناریوی جذاب را ممکن می‌کند.
> **orchestrator برای اهداف توسعهٔ محلی در نظر گرفته شده و در environmentهای production پشتیبانی نمی‌شود.**

> [!danger] Orchestrator ≠ production host
> AppHost *ماشین توسعهٔ شما* را orchestrate می‌کند. در production هر resource را با platform دلخواه **خودتان** deploy می‌کنید (Azure Container Apps، Kubernetes، App Service…). Aspire به شما در *publish* کمک می‌کند — یک scheduler تولیدی نیست.

## 🟦 پیش از ادامه

بعد [[04 - Terminology]] را بخوانید — پنج واژه (*app model*، *AppHost*، *resource*، *integration*، *reference*) در هر فصل باقی‌مانده به کار می‌روند.

```bash
# the only command you really need to remember
dotnet new aspire-starter -o MyAspireApp
cd MyAspireApp
dotnet run --project MyAspireApp.AppHost
```

---

**قبلی:** [[02 - Build Anything with a Unified Platform]] · **بعدی:** [[04 - Terminology]]

#dotnet-aspire/getting-started
