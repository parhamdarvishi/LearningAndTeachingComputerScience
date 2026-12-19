---
title: Redis — فهرست
lang: fa
dir: rtl
tags:
  - redis
  - caching
  - index
created: 2026-12-19
---

> [!abstract] Redis — caching، ساختار داده و high availability
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **Redis**: از **کتاب‌های مرجع**، **پنج ساختار داده** و **الگوهای اطراف caching**، از طریق چهار **کاربرد** (sessionها، leaderboardها، rate limiting، autocompletion)، **persistence** و **memory/eviction**، تا **Sentinel در برابر Cluster**، **اسکریپت‌نویسی Lua با client دات‌نت**، و نگاهی دقیق‌تر به **hashها** و **setها**.
>
> **۱۶ یادداشت** · دقیقاً به ترتیب مطالب اصلی · همهٔ متن‌های فارسی به انگلیسی ترجمه شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟥 ۱. مقدمه و مدل داده · `01 – 02`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - Redis References]] |
| 02 | [[02 - Data Structures]] |

## 🟧 ۲. Caching · `03 – 04`

| # | یادداشت |
| :-: | ---- |
| 03 | [[03 - Caching Patterns]] |
| 04 | [[04 - Redis Caching Overview]] |

## 🟨 ۳. کاربردها · `05 – 08`

| # | یادداشت |
| :-: | ---- |
| 05 | [[05 - Session Management]] |
| 06 | [[06 - Real-time Analytics and Leaderboards]] |
| 07 | [[07 - Rate Limit]] |
| 08 | [[08 - Search Autocompletion]] |

## 🟩 ۴. Durability و حافظه · `09 – 10`

| # | یادداشت |
| :-: | ---- |
| 09 | [[09 - Persistence - AOF vs RDB]] |
| 10 | [[10 - Memory Management and Eviction Policies]] |

## 🟦 ۵. High Availability · `11 – 13`

| # | یادداشت |
| :-: | ---- |
| 11 | [[11 - Cluster vs Sentinel]] |
| 12 | [[12 - Redis Sentinel]] |
| 13 | [[13 - Redis Cluster]] |

## 🟪 ۶. کار با Redis · `14 – 16`

| # | یادداشت |
| :-: | ---- |
| 14 | [[14 - Scripting with Lua and the .NET Client]] |
| 15 | [[15 - Hashes - Storing Objects]] |
| 16 | [[16 - Sets - Unique Members]] |

## 📎 پیوست

| # | یادداشت |
| :-: | ---- |
| — | [[Style Snippet]] *(CSS اختیاری برای این پوشه)* |
| — | `Redis.md` *(مطالب خام اصلی)* |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#redis/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای snippet اختیاری CSS به [[Style Snippet]] نگاه کنید — همراه با فایل آماده‌به‌استفادهٔ `_css/redis-notes.css` — که palette مربوط به Redis، calloutهای رنگ‌کدگذاری‌شده، headingهای کارت‌مانند و palette آرام‌تر برای code را به این پوشه اضافه می‌کند.

> [!note] سیاست ترجمه
> فایل اصلی انگلیسی و فارسی را با هم مخلوط کرده بود. در این یادداشت‌ها **هر جملهٔ فارسی به انگلیسی بازنویسی شده** — چیزی حذف نشد، فقط ترجمه شد. تنها خط فارسی منبع (چهار وظیفهٔ Sentinel) حالا چنین است: *monitoring, detection, protection, and notification*.
>
> نسخهٔ `-fa` هر یادداشت، ترجمهٔ فارسی همین مطالب است: **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!info] مطالب مرتبط در این vault
> latency کش، durability و replication از سمت database در **[[Database/00 - Index|Database]]** بررسی شده‌اند — به *[[Database/04 - Durability|Durability]]* و *[[Database/09 - Scaling Up and Out|Scaling Up and Out]]* نگاه کنید — و از سمت سیستم‌های توزیع‌شده در *Designing Data-Intensive Applications*، که در [[01 - Redis References]] فهرست شده است.

#redis/index
