---
title: مرور کلی caching با Redis
lang: fa
dir: rtl
chapter: 4
section: Caching
tags:
  - redis
  - caching
  - performance
  - scalability
created: 2026-12-19
---

> [!abstract] فصل ۰۴ — مرور کلی caching با Redis
> چرا caching *همان* کاربرد اصلی Redis است، و سه چیزی که به یک اپلیکیشن می‌دهد: **سرعت**، **آسودگی database** و **جای رشد**.

# ۰۴ — مرور کلی caching با Redis

## cache چطور در معماری می‌نشیند

```text
                 ┌──────────────────────────────────────────┐
   requests ───► │  Application servers  (stateless, N×)    │
                 └───────────────┬──────────────┬───────────┘
                                 │ hit          │ miss
                                 ▼              ▼
                     ┌───────────────────┐   ┌──────────────────┐
                     │  Redis (in-memory)│   │  Database (disk) │
                     │  sub-millisecond  │   │  slower, durable │
                     └───────────────────┘   └──────────────────┘
```

## چرا Redis برای caching

> [!quote] از منبع
> - Redis **در caching داده عالی است**
> - **Caching یک کاربرد اصلی است**
> - **عملکرد اپلیکیشن را بهبود می‌دهد**
> - **بار database را به‌طور چشمگیری کاهش می‌دهد**

| مزیت | در عمل چه یعنی |
| ------- | ------------------------- |
| **Performance** | خواندن‌ها از RAM در محدودهٔ sub-millisecond سرو می‌شوند به‌جای یک round trip به دیسک |
| **بار database** | ردیف‌های hot توسط cache پاسخ داده می‌شوند، پس database دیگر گلوگاه نیست |
| **سادگی** | یک TTL روی `SET` expiry را رایگان به شما می‌دهد — هیچ cleanup jobی برای نوشتن نیست |
| **حالت مشترک** | همهٔ نمونه‌های اپلیکیشن همان cache را می‌بینند، که سرورهای stateless در [[05 - Session Management]] را ممکن می‌کند |
| **ساختارهای انعطاف‌پذیر** | ورودی cache می‌تواند string، hash یا sorted set باشد — به [[02 - Data Structures]] نگاه کنید |

> [!tip] چیز گران را cache کن، نه چیز پیش‌پاافتاده را
> یک ورودی cache یک round trip و حافظه هزینه دارد. چیزی را cache کنید که **محاسبه یا واکشی‌اش گران است** و **بسیار بیشتر از نوشتن خوانده می‌شود**؛ کوئری‌های ارزان را رها کنید.

> [!warning] هر cache به یک خروجی نیاز دارد
> به هر ورودی یک **TTL** بدهید و از قبل تصمیم بگیرید مقدار کهنه چطور تشخیص داده می‌شود. بدون expiry، حافظه پر می‌شود و eviction به‌جای شما تصمیم می‌گیرد — به [[10 - Memory Management and Eviction Policies]] نگاه کنید.

> [!info] بعدی
> بقیهٔ این بخش چهار کاربرد مشخص است: **sessionها** ([[05 - Session Management]])، **analytics و leaderboardهای real-time** ([[06 - Real-time Analytics and Leaderboards]])، **rate limiting** ([[07 - Rate Limit]]) و **autocompletion جست‌وجو** ([[08 - Search Autocompletion]]).

---

**قبلی:** [[03 - Caching Patterns]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Session Management]]

#redis/caching/overview
