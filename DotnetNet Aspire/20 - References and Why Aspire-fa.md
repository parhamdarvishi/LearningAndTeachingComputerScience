---
title: منابع و چرا Aspire
lang: fa
dir: rtl
chapter: 20
section: جمع‌بندی
tags:
  - dotnet-aspire
  - references
  - learning
  - demo
created: 2026-11-15
---

> [!abstract] فصل ۲۰ — جمع‌بندی
> اسلایدهای پایانی: **منابع آموزشی**، مرور **چرا؟**، demo مربوط به «**Add to any app**» با JavaScript / Angular، و لینک‌های مرجع اسلاید.

# ۲۰ — منابع و چرا Aspire

## 🟩 منابع آموزشی

> [!quote] از اسلاید
> **Learning Resources** — <https://aka.ms/letslearn/dotnet/aspire> · <https://aka.ms/aspire/videos>
> **Documentation** — <https://aka.ms/dotnet-aspire>
> **Engage with team on GitHub** — <https://github.com/dotnet/aspire>
> **Presenter** — `/@Account` *Name* — `/@Account` *Company Name*

| منبع | لینک |
| -------- | ---- |
| همهٔ منابع آموزشی | <https://aka.ms/letslearn/dotnet/aspire> |
| ویدئوها | <https://aka.ms/aspire/videos> |
| مستندات | <https://aka.ms/dotnet-aspire> |
| سورس و issueها | <https://github.com/dotnet/aspire> |
| Repository کارگاه | <https://github.com/dotnet-presentations/dotnet-aspire-workshop> |

## 🟩 چرا؟ — سه ستون (مرور)

> [!quote] از اسلاید
> - **Orchestration:** .NET Aspire قابلیت‌هایی برای اجرا و اتصال اپلیکیشن‌های چندپروژه‌ای و dependencyهایشان برای environmentهای توسعهٔ محلی فراهم می‌کند.
> - **Integrations:** integrationهای .NET Aspire بسته‌های NuGet برای سرویس‌های رایج مثل Redis یا Postgres هستند، با interfaceهای استاندارد که تضمین می‌کنند به‌شکل یکدست و یکپارچه با اپ شما وصل شوند.
> - **Tooling:** .NET Aspire با templateهای پروژه و تجربه‌های tooling برای Visual Studio، Visual Studio Code و .NET CLI می‌آید تا به شما در ساختن و کار با پروژه‌های .NET Aspire کمک کند.

## 🟩 Add to any app — JavaScript / Angular

> [!quote] از اسلاید
> ```csharp
> builder.AddNpmApp("angular", "../AspireJavaScript.Angular")
>        .WithReference(apiService)
>        .WithHttpEndpoint(env: "PORT")
>        .WithExternalHttpEndpoints()
>        .PublishAsDockerFile();
> ```

```text
Resources
 Type        Name      State    Start time   Source   Endpoints          Logs
 Executable  angular   Running  10:20:18 AM  npm      http://localhost:55573
 Executable  react     Running  10:20:18 AM  npm      http://localhost:55574
 Executable  vue       Running  10:20:18 AM  npm      http://localhost:55575
 Project     weatherapi Running 10:20:18 AM  AspireJavaScript.Mi…  —
```

| خط | معنا |
| ---- | ------- |
| `AddNpmApp(name, path)` | یک resource **غیر-.NET**: process `npm` |
| `WithReference(apiService)` | endpoint مربوط به API را به app مربوط به Node تزریق می‌کند |
| `WithHttpEndpoint(env: "PORT")` | پورت تخصیص‌یافته را به‌شکل `PORT` می‌دهد |
| `WithExternalHttpEndpoints()` | آن را بیرون از app model expose می‌کند |
| `PublishAsDockerFile()` | front-end را به‌شکل یک container publish می‌کند |

## 🟩 هر موضوع کجای این پوشه است

| موضوع | یادداشت |
| ----- | ---- |
| Orchestration | [[13 - Orchestration with .NET Aspire]] |
| Integrations | [[17 - Hosting Integrations]] · [[18 - Client Integrations]] |
| Tooling | [[14 - Visual Studio Tooling for .NET Aspire]] |
| Dashboard | [[10 - Developer Dashboard]] · [[11 - Integrating the Developer Dashboard]] |
| Service discovery | [[16 - Service Discovery with .NET Aspire]] |
| Deployment | [[19 - Flexible Integrations and Deployment]] |

> [!success] کل مجموعه در یک پاراگراف
> .NET Aspire یک **stack آمادهٔ cloud** برای **اپلیکیشن‌های توزیع‌شدهٔ قابل‌مشاهده و آمادهٔ production** است. به شما **smart defaults** (OpenTelemetry، resilience، health checkها)، یک **developer dashboard**، **orchestration** کل app model در یک فایل C#، **service discovery** بر اساس نام، **integrationهایی** که containerها را pull و clientها را پیکربندی می‌کنند، و **deployment** از همان model را می‌دهد — برای *هر* مقیاس اپلیکیشن، در .NET و فراتر از آن.

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[19 - Flexible Integrations and Deployment]]

#dotnet-aspire/summary
