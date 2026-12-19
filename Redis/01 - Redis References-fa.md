---
title: منابع Redis
lang: fa
dir: rtl
chapter: 1
section: مقدمه
tags:
  - redis
  - references
  - books
  - learning
created: 2026-12-19
---

> [!abstract] فصل ۰۱ — منابع Redis
> فهرست مطالعه و ابزارهایی که پشت همهٔ یادداشت‌های دیگر این پوشه هستند: **چهار کتاب**، **مستندات رسمی**، یک **playground تجسم‌سازی** و یک **cheat sheet** برای دستورهای روزمره.

# ۰۱ — منابع Redis

## کتاب‌ها

> [!quote] فهرست منبع
> - **Designing Data-Intensive Applications** — [Book]
> - **Caching at Scale with Redis** — [Book]
> - **Redis in Action** — [Book]
> - **Redis Stack for Application Modernization** — [Book]

| کتاب | چرا در این فهرست است |
| ---- | --------------------- |
| **Designing Data-Intensive Applications** | نظریهٔ پشت replication، partitioning و consistency — همان واژگانی که در [[11 - Cluster vs Sentinel]] به کار می‌رود |
| **Caching at Scale with Redis** | topology کش، invalidation و الگوهای [[03 - Caching Patterns]] |
| **Redis in Action** | گشتی کلاسیک و مثال‌محور در ساختارهای داده و اسکریپت‌نویسی Lua |
| **Redis Stack for Application Modernization** | search، JSON، time series و moduleهای فراتر از هستهٔ سرور |

## سایت‌ها و cheat sheetها

> [!quote] فهرست منبع
> - [redis.io/docs/latest](https://redis.io/docs/latest/) — [Site]
> - [visualgo.net](https://visualgo.net/) — [Site]
> - **Cheat sheet** — [Cheat Sheet]

| منبع | برای چه استفاده کنید |
| -------- | ---------- |
| [redis.io/docs/latest](https://redis.io/docs/latest/) | هر دستور، هر directive پیکربندی، حقیقت رسمی |
| [visualgo.net](https://visualgo.net/) | تجسم‌سازی متحرک الگوریتم‌های پشت cacheها، indexها و ساختارهای ranking |
| **Cheat sheet** | مرور یک‌صفحه‌ای `GET`، `SET`، `EXPIRE`، `HGETALL`، `ZADD`، `INCR` و دوستان |

> [!tip] چطور از این فهرست استفاده کنیم
> اول یادداشت‌های این پوشه را بخوانید، بعد از کتاب‌ها برای عمق استفاده کنید: هر یادداشت از قبل به مفهومی که از آن آمده لینک می‌دهد. مستندات رسمی باید هنگام کار در یک تب مرورگر باز بماند.

> [!info] قدم بعدی کجاست
> مطالب با خودِ مدل داده در [[02 - Data Structures]] ادامه پیدا می‌کند.

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - Data Structures]]

#redis/introduction/references
