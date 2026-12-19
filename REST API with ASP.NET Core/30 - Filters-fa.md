---
title: Filterها
lang: fa
dir: rtl
chapter: 30
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - filters
created: 2026-12-19
---

> [!abstract] فصل ۳۰ — Controllerها
> مراحل filter که اجرای action را می‌پوشانند، و **هر کدام چه وقت اجرا می‌شود**.

# ۳۰ — Filterها

## تعریف

> Filterها در .NET راهی عالی برای **قلاب‌زدن به MVC action invocation pipeline** ارائه می‌دهند.

## پنج نوع filter

| # | Filter | اجرا | کاربرد معمول |
| :-: | ------ | ---- | ----------- |
| 1 | **Authorization filters** | **اول** اجرا می‌شوند تا تعیین کنند آیا کاربر برای request فعلی مجاز است | Policyها، نقش‌ها، `[Authorize]` |
| 2 | **Resource filters** | **درست پس از authorization filterها** اجرا می‌شوند و برای **caching و performance** بسیار مفیدند | Response caching، short-circuiting |
| 3 | **Action filters** | **درست پیش و پس از** اجرای action method اجرا می‌شوند | Logging، timing، validation |
| 4 | **Exception filters** | برای هندل کردن exceptionها **پیش از پر شدن response body** استفاده می‌شوند | Map کردن domain exception به `IResult` |
| 5 | **Result filters** | **پیش و پس از اجرای نتیجهٔ action method** اجرا می‌شوند | تنظیم‌های serialize |

## ترتیب اجرا

```text
Request
  │
  ├─ Authorization filters  ─────────────► (short-circuit?)
  ├─ Resource filters       ─────────────► (cache hit? stop here)
  ├─ Model binding + validation
  ├─ Action filters   (before)
  │     └─ ACTION METHOD EXECUTES
  ├─ Action filters   (after)
  ├─ Exception filters      ◄── on throw
  ├─ Result filters   (before)
  │     └─ Result executes
  ├─ Result filters   (after)
  └─ Resource filters (after)
       │
    Response
```

> [!warning] Exception filterها محدودند
> آن‌ها exceptionها از action methodها و action filterها را می‌گیرند، اما **نه** از resource filterها، model binding یا middleware. برای هندل کردن خطای globale از middleware استفاده کنید — به [[44 - Error Handling]] نگاه کنید.

---

**قبلی:** [[29 - Attributes]] · **بعدی:** [[31 - Filter Order]]

#rest-api/filters
