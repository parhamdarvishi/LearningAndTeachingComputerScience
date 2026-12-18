---
title: .NET Aspire چیست
lang: fa
dir: rtl
chapter: 1
section: مقدمه و Platform
tags:
  - dotnet-aspire
  - introduction
  - cloud-ready
created: 2026-11-15
---

> [!abstract] فصل ۰۱ — مقدمه و Platform
> تعریف یک‌خطی، resourceهایی که همراه آن می‌آیند، و سه ستون (**orchestration**، **integrationها**، **tooling**) به‌علاوهٔ پاسخ *چرا؟*.

# ۰۱ — .NET Aspire چیست

> [!quote] تعریف از اسلاید
> **.NET Aspire** — یک stack آمادهٔ cloud برای ساختن **اپلیکیشن‌های توزیع‌شدهٔ قابل‌مشاهده و آمادهٔ production**.

**همهٔ منابع آموزشی** → <https://aka.ms/letslearn/dotnet/aspire>
**Repository کارگاه** → <https://github.com/dotnet-presentations/dotnet-aspire-workshop>

## 🟪 چهار واژه‌ای که مهم‌اند

| واژه | در عمل چه یعنی |
| ---- | ------------------------- |
| **Cloud ready** | همان app model روی ماشین شما و در cloud کار می‌کند — هنگام deploy نیازی به بازنویسی نیست. |
| **Observable** | logها، metricها و distributed traceها از همان اولین `dotnet new` سیم‌کشی می‌شوند — بعداً آن‌ها را اضافه نمی‌کنید. |
| **Production ready** | resiliency، health checkها و telemetry **به‌طور پیش‌فرض روشن‌اند** به‌جای اینکه کار هفتهٔ پنجم باشند. |
| **Distributed** | اپلیکیشن‌های چندپروژه‌ای، containerها، دیتابیس‌ها، cacheها و cloud serviceها در یک **app model به زبان C#** توصیف می‌شوند. |

## 🟪 هر اپلیکیشن نیاز دارد به…

```text
┌──────────────────────────────────────────────────────────────┐
│                        Every application                     │
├───────────────┬───────────────┬───────────────┬──────────────┤
│ Observability │ Observability │ Resiliency    │ Scalability  │
│ (logs/metrics │ (traces)      │ (retries,     │ (density)    │
│  /traces)     │               │  circuit br.) │              │
└───────────────┴───────────────┴───────────────┴──────────────┘
                                 Manageability
                      (config, certs, deployments, dashboards)
```

> [!info] نکتهٔ اسلاید
> هیچ‌کدام از این‌ها به‌تنهایی سخت نیست. انجام **همهٔ آن‌ها، به‌شکل یکدست، در هر سرویس، روی هر پروژه** چیزی است که تیم‌ها را خسته می‌کند — و دقیقاً همان چیزی است که Aspire خودکار می‌کند.

## 🟪 چرا؟ — سه ستون

> [!quote] از اسلاید
> - **Orchestration:** .NET Aspire قابلیت‌هایی برای اجرا و اتصال اپلیکیشن‌های چندپروژه‌ای و dependencyهایشان برای environmentهای توسعهٔ محلی فراهم می‌کند.
> - **Integrations:** integrationهای .NET Aspire بسته‌های NuGet برای سرویس‌های رایج مثل Redis یا Postgres هستند، با interfaceهای استاندارد که تضمین می‌کنند به‌شکل یکدست و یکپارچه با اپ شما وصل شوند.
> - **Tooling:** .NET Aspire با templateهای پروژه و تجربه‌های tooling برای Visual Studio، Visual Studio Code و .NET CLI می‌آید تا به شما در ساختن و کار با پروژه‌های .NET Aspire کمک کند.

| ستون | چه می‌نویسید | Aspire به شما چه می‌دهد |
| ------ | --------- | ---------------- |
| Orchestration | یک پروژهٔ *AppHost* | ترتیب start/stop، endpointها، env varها، dashboard |
| Integrations | `builder.AddRedis("cache")` | pull کردن container، connection string، health check، telemetry |
| Tooling | هیچ | templateها، metadata مربوط به `.aspire`، integration با Visual Studio |

## 🟪 هنوز آسان نیست

> [!warning] مسئله‌ای که Aspire حل می‌کند
> اسلاید بی‌تعارف می‌گوید: **«It’s Still Not Easy 🙁»**. شروع یک اپلیکیشن توزیع‌شده یعنی **انتخاب‌های** زیاد — و هیچ **paved path**ی برای دنبال‌کردن. Aspire همان paved path است: یک پیش‌فرض opinionated که همچنان می‌توانید خمش کنید.

## 🟪 با همهٔ مقیاس‌های اپلیکیشن کار می‌کند

> [!success] خلاصه
> یک web app کوچک روی یک ماشین، یا ده‌ها سرویس با containerها، eventها و identity — همان app model **یکسان** با شما بالا می‌رود. وقتی architecture رشد می‌کند لازم نیست چیزی را دور بیندازید.

---

**بعدی:** [[02 - Build Anything with a Unified Platform]]

#dotnet-aspire/introduction
