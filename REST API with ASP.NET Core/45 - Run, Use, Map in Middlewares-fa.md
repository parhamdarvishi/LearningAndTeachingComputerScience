---
title: Run، Use و Map در Middlewareها
lang: fa
dir: rtl
chapter: 45
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - middleware
created: 2026-12-19
---

> [!abstract] فصل ۴۵ — ASP.NET Core
> سه متد `IApplicationBuilder` که pipeline را compose می‌کنند: **Run**، **Use**، **Map**.

# ۴۵ — Run، Use و Map در Middlewareها

## ۱. `Run`

> متد **`Run`** برای **پایان‌دادن به pipeline و تولید یک response** استفاده می‌شود. باید در **انتهای** middleware pipeline استفاده شود چون pipeline را از پردازش بیشتر متوقف می‌کند.

```csharp
app.Run(async context =>
{
    await context.Response.WriteAsync("Pipeline ended here.");
});
```

## ۲. `Use`

> متد **`Use`** برای **افزودن middleware به pipeline** استفاده می‌شود. می‌تواند requestها را هندل کند و با پارامتر **`next`** به middleware بعدی pipeline بفرستد.

```csharp
app.Use(async (context, next) =>
{
    // before
    await next();
    // after
});
```

## ۳. `Map`

> متد **`Map`** برای **map کردن middleware به مسیرهای request مشخص** استفاده می‌شود. به شما اجازه می‌دهد middleware pipeline را بر اساس مسیر request **شاخه‌بندی** کنید.

```csharp
app.Map("/admin", adminApp =>
{
    adminApp.Run(async context =>
        await context.Response.WriteAsync("Admin branch"));
});
```

## مقایسه

| متد | next را صدا می‌زند؟ | هدف | جایگاه معمول |
| ------ | ---------- | ------- | ---------------- |
| **`Run`** | ❌ هرگز | handler پایانی | آخر |
| **`Use`** | ✅ اختیاری | منطق before/after را wraps می‌کند | هر جا |
| **`Map`** | شاخه | شاخهٔ مسیر-محور (`/path`) | پیش از handlerهای پایانی |
| `MapWhen` | شاخه | شاخهٔ predicate-محور | پیش از handlerهای پایانی |

## دیداری

```text
              ┌────────── /admin ─────────┐──► [admin branch: Run] ──►
Request ──► Use ──► Map ─┤
              └────────── (default) ───────┴──► Use ──► Run (terminal)
```

> [!tip] `UseWhen` در برابر `Map`
> - **`Map("/path")`** segment مسیر مطابقت‌یافته را *حذف* می‌کند و همیشه شاخه می‌شود.
> - **`UseWhen(predicate)`** شاخه می‌شود **و بعد به pipeline اصلی بازمی‌گردد** — middleware شرطی است، نه یک fork.

---

**قبلی:** [[35 - Middleware]] · **بعدی:** [[44 - Error Handling]] · **مرتبط:** [[47 - Middleware by Convention]]

#rest-api/middleware
