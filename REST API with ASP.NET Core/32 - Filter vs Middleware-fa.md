---
title: Filter در برابر Middleware
lang: fa
dir: rtl
chapter: 32
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - filters
  - middleware
created: 2026-12-19
---

> [!abstract] فصل ۳۲ — Controllerها
> هر دو request را می‌پوشانند. تفاوت در این است که **چقدر باید در ASP.NET Core پیش بروید**.

# ۳۲ — Filter در برابر Middleware

## مقایسه

| نگرانی | Middleware | Filter |
| ------- | ---------- | ------ |
| ثبت | `app.Use...()` — هر request | `options.Filters` / attributeها — endpointهای MVC |
| `HttpContext` دارد؟ | ✅ | ✅ |
| action / route valueها را می‌شناسد؟ | ❌ (عمدتاً) | ✅ `ActionExecutingContext` |
| به endpointهای غیر-MVC می‌رسد؟ | ✅ (minimal APIها، فایل‌های static، Swagger) | ❌ |
| پیش از routing اجرا می‌شود؟ | ✅ | ❌ |
| Caching، correlation id، خطاهای global | ✅ بهترین تناسب | — |
| Model validation، action logging، policy به‌ازای endpoint | — | ✅ بهترین تناسب |

## دیاگرام

```text
Request
  │
  ├─ MIDDLEWARE A (e.g. exception handling, correlation id, rate limiting)
  │   ├─ MIDDLEWARE B (e.g. routing)
  │   │   ├─ MIDDLEWARE C (authentication / authorization)
  │   │   │   ├─ FILTERS (authorization → resource → action → result)
  │   │   │   │     └─ ACTION METHOD
  │   │   │   └─ ...
  │   │   └─ ...
  │   └─ ...
  └─ Response
```

> [!tip] راهنمای تصمیم
> - به **route/action metadata** یا **model state** نیاز دارید؟ → **Filter**
> - باید روی **همه‌چیز** حتی 404های routing و فایل‌های static اثر بگذارید؟ → **Middleware**
> - به **هر دو** نیاز دارید؟ اول middleware را ست کنید، بعد filter را.

---

**قبلی:** [[31 - Filter Order]] · **بعدی:** [[33 - Attributes Recap]] · **همچنین:** [[35 - Middleware]]

#rest-api/filters
