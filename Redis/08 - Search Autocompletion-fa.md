---
title: Autocompletion جست‌وجو
lang: fa
dir: rtl
chapter: 8
section: کاربردها
tags:
  - redis
  - search
  - autocomplete
  - sorted-sets
created: 2026-12-19
---

> [!abstract] فصل ۰۸ — کاربرد: autocompletion جست‌وجو در real-time
> همان‌طور که کاربر تایپ می‌کند، جعبهٔ جست‌وجو پیشنهاد می‌خواهد. Redis از یک **sorted set از prefixها** یا یک **inverted index** پاسخ می‌دهد، مرتب‌شده بر اساس فراوانی، در یک round trip.

# ۰۸ — Autocompletion جست‌وجو

## جریان

```text
  ┌──────────────┐   "red"   ┌──────────────────────┐
  │ Search box   │ ────────► │  Autocomplete service │
  │ (keystrokes) │           └──────────┬───────────┘
  └──────────────┘                      │
                                        ▼
                          ┌──────────────────────────────┐
                          │  Index structure in Redis    │
                          │  prefixes → ranked members   │
                          └──────────────┬───────────────┘
                                         │
                                         ▼
                          ┌──────────────────────────────┐
                          │  Relevance ranking           │
                          │  frequency · recency · popularity │
                          └──────────────────────────────┘
```

> [!quote] از منبع
> تجربهٔ کاربری را با ارائهٔ **پیشنهادهای جست‌وجوی فوری** بهبود می‌دهد.

## دو راه برای ساختنش

| رویکرد | چطور کار می‌کند | چه وقت بهتر است |
| -------- | ------------ | --------- |
| **Prefix sorted set** | برای هر prefix یک term، `ZADD` کن term کامل را با score = فراوانی. `ZREVRANGE` کن key آن prefix را برای N تای برتر | واژگان کوچک تا متوسط، کنترل کامل ranking |
| **RediSearch / Redis Stack** | `FT.SUGGET` روی یک suggestion dictionary، یا `FT.SEARCH` با یک prefix query | واژگان بزرگ، تطبیق fuzzy، تحمل typo |

> [!example] Prefix index با sorted setها
> ```bash
> # برای term «redis» با فراوانی ۴۲، هر prefix را index کن
> ZADD ac:r 42 redis
> ZADD ac:re 42 redis
> ZADD ac:red 42 redis
> ZADD ac:redi 42 redis
> ZADD ac:redis 42 redis
>
> # کاربر «red» تایپ کرد → ۵ پیشنهاد برتر، محبوب‌ترین اول
> ZREVRANGE ac:red 0 4
> ```

> [!tip] Score همهٔ ranking است
> Score را همان‌طور که کاربران واقعاً جست‌وجو می‌کنند افزایش دهید (`ZINCRBY ac:red 1 redis`). آن‌وقت sorted set خودش *همان* مدل relevance است — پرتکرارترین در بالا، بدون مرتب‌سازی دوباره در زمان خواندن.

> [!warning] مراقب write amplification باشید
> یک term ۱۰-کاراکتری ۱۰ key می‌نویسد. عمق prefix را کوتاه کنید (مثلاً ۶ کاراکتر اول را index کنید)، و prefixهای سرد را expire کنید تا [[10 - Memory Management and Eviction Policies]] همان چیزی نباشد که cleanup را انجام می‌دهد.

---

**قبلی:** [[07 - Rate Limit]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Persistence - AOF vs RDB]]

#redis/use-cases/autocomplete
