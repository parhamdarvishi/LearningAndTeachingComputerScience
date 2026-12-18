---
title: Health Checkها
lang: fa
dir: rtl
chapter: 9
section: Smart Defaults
tags:
  - dotnet-aspire
  - smart-defaults
  - health-checks
  - endpoints
created: 2026-11-15
---

> [!abstract] فصل ۰۹ — Smart Defaults
> endpointهای تولیدشدهٔ **`/health`** و **`/alive`**، بررسی liveness با نام `"self"`، و اینکه هر endpoint چه وقت map می‌شود.

# ۰۹ — Health Checkها

## 🟨 AddDefaultHealthChecks

> [!quote] از اسلاید — `AddDefaultHealthChecks`
> ```csharp
> public static IHostApplicationBuilder AddDefaultHealthChecks(
>     this IHostApplicationBuilder builder)
> {
>     builder.Services.AddHealthChecks()
>         // Add a default liveness check to ensure app is responsive
>         .AddCheck("self", () => HealthCheckResult.Healthy(), ["live"]);
>
>     return builder;
> }
> ```

> [!info] چرا یک check همیشه-سالم وجود دارد
> `"self"` چیزی را تست نمی‌کند — ثابت می‌کند که **process می‌تواند پاسخ دهد**. بخش مهم **tag** مربوط به `"live"` است: endpointهای liveness فقط checkهای دارای tag را اجرا می‌کنند، پس یک دیتابیس کند هرگز باعث restart شدن pod شما نمی‌شود.

## 🟨 MapDefaultEndpoints

> [!quote] از اسلاید — `MapDefaultEndpoints`
> ```csharp
> public static WebApplication MapDefaultEndpoints(this WebApplication app)
> {
>     if (app.Environment.IsDevelopment())
>     {
>         app.MapHealthChecks("/health");
>
>         app.MapHealthChecks("/alive", new HealthCheckOptions
>         {
>             Predicate = r => r.Tags.Contains("live")
>         });
>     }
>
>     return app;
> }
> ```

| Endpoint | اجرا می‌کند | معنا |
| -------- | ---- | ------- |
| `/health` | **همهٔ** checkهای ثبت‌شده | **readiness** — آیا این instance می‌تواند ترافیک سرو کند؟ |
| `/alive` | فقط checkهای دارای tag **`live`** | **liveness** — آیا process هنوز زنده است؟ |

```text
/health   ──► every check (dependencies incl.)   ──► 200 Healthy / 503 Unhealthy
/alive    ──► only ["live"] checks ("self")      ──► 200 Healthy / 503 Unhealthy
```

> [!warning] به‌طور پیش‌فرض فقط development
> `MapDefaultEndpoints` این مسیرها را **فقط وقتی `IsDevelopment()`** map می‌کند. در production AppHost به آن‌ها نیازی ندارد، و باید عمداً آن‌ها را از platform خود expose (و محافظت) کنید.

> [!tip] افزودن یک readiness check واقعی
> ```csharp
> builder.Services.AddHealthChecks()
>        .AddNpgSql(connectionString, tags: ["ready"]);
> ```
> حالا `/health` هم وقتی Postgres در دسترس نیست شکست می‌خورد، در حالی که `/alive` همچنان فقط دربارهٔ خود process گزارش می‌دهد.

> [!success] خلاصهٔ miniseries مربوط به Smart Defaults
> `AddServiceDefaults()` = **observability** (فصل ۰۷) + **resiliency** (فصل ۰۸) + **health checks** (فصل ۰۹). این تمام ماجرای «Smart Defaults» پیش از فصل dashboard است.

---

**قبلی:** [[08 - Resiliency]] · **بعدی:** [[10 - Developer Dashboard]]

#dotnet-aspire/health-checks
