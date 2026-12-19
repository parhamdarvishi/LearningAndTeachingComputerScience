---
title: ترتیب Filter
lang: fa
dir: rtl
chapter: 31
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - filters
created: 2026-12-19
---

> [!abstract] فصل ۳۱ — Controllerها
> Filterها پیازهای تودرتو هستند. این یادداشت **ترتیب دقیق** و قواعد override کردن آن را نشان می‌دهد.

# ۳۱ — ترتیب Filter

## پیاز

```text
┌──────────────────────────── OUTER ────────────────────────────┐
│ Authorization  (before)                                        │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ Resource  (before)                                       │ │
│  │  ┌────────────────────────────────────────────────────┐  │ │
│  │  │ Action  (before)                                   │  │ │
│  │  │        ═════►  ACTION METHOD  ◄═════               │  │ │
│  │  │ Action  (after)                                    │  │ │
│  │  └────────────────────────────────────────────────────┘  │ │
│  │ Resource  (after)                                        │ │
│  └──────────────────────────────────────────────────────────┘ │
│ Authorization  (after, rarely used)                           │
└───────────────────────────────────────────────────────────────┘
```

## ترتیب بین scopeها

| Scope | کجا تعریف می‌شود | اولویت |
| ----- | ------------- | ---------- |
| **Global** | `options.Filters.Add<T>()` | بیرونی‌ترین — همه‌چیز را wraps می‌کند |
| **Controller** | Attribute / `[ServiceFilter]` روی کلاس | میانی |
| **Action** | Attribute روی متد | درونی‌ترین |

> [!info] ترتیب داخل یک scope
> وقتی scope یکسان است از `Order` برای کنترل ترتیب بین filterها استفاده کنید:
> ```csharp
> [ServiceFilter(typeof(AuditFilter), Order = 1)]
> [ServiceFilter(typeof(TimingFilter), Order = 2)]
> public IActionResult Get() { ... }
> ```
> **کمترین** مقدار `Order` **اول** در ورود و **آخر** در خروج اجرا می‌شود.

> [!tip] Order = 0 پیش‌فرض است
> filterهایی که `Order` صریح ندارند ترتیب نسبی **تعریف‌نشده‌ای** دارند — هرگز برای چیزی که باید deterministic باشد فقط به ترتیب اعلام‌شدن تکیه نکنید.

---

**قبلی:** [[30 - Filters]] · **بعدی:** [[32 - Filter vs Middleware]]

#rest-api/filters
