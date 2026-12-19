---
title: ساختارهای داده
lang: fa
dir: rtl
chapter: 2
section: مدل داده
tags:
  - redis
  - data-structures
  - strings
  - lists
  - sets
  - hashes
  - sorted-sets
created: 2026-12-19
---

> [!abstract] فصل ۰۲ — ساختارهای داده
> Redis یک key-value store ساده نیست: هر key یکی از **پنج ساختار دادهٔ هسته** را نگه می‌دارد، و انتخاب ساختار درست، بیشترِ کار طراحی است.

# ۰۲ — ساختارهای داده

## پنج ساختار

> [!quote] از منبع
> - **strings** — key-value ساده؛ می‌تواند متن، عدد یا binary ذخیره کند
> - **lists** — مرتب؛ برای queueها و timelineها خوب است
> - **sets** — نامرتب، اعضای یکتا؛ برای tagها و relationshipها خوب است
> - **hashes** — نگاشت field-value؛ برای objectها خوب است
> - **sorted sets** — اعضا با score؛ برای leaderboardها و rankingها خوب است

| ساختار | شکل | کاربرد معمول | دستورهای روزمره |
| --------- | ----- | ----------- | ----------------- |
| **String** | یک مقدار به‌ازای هر key | ورودی‌های cache، شمارنده‌ها، flagها، binary blobها | `SET` `GET` `INCR` `APPEND` |
| **List** | دنبالهٔ مرتب، تکراری مجاز | queueها (FIFO/LIFO)، timelineها، activity feedها | `LPUSH` `RPOP` `LRANGE` |
| **Set** | نامرتب، اعضای یکتا | tagها، relationshipها، تست عضویت | `SADD` `SISMEMBER` `SINTER` |
| **Hash** | نگاشت field → value زیر یک key | objectها، profileها، configuration | `HSET` `HGET` `HGETALL` |
| **Sorted set** | اعضای یکتا مرتب‌شده بر اساس score | leaderboardها، rankingها، indexهای زمان‌مرتب | `ZADD` `ZRANGE` `ZINCRBY` |

```text
key "user:42:name"      ──► string  ──► "Parham"

key "queue:emails"      ──► list    ──► [ m3 , m2 , m1 ]        (مرتب، تکراری مجاز)

key "post:7:tags"       ──► set     ──► { redis, cache, db }    (نامرتب، یکتا)

key "user:42"           ──► hash    ──► { name: "Parham", plan: "pro", logins: "12" }

key "game:leaderboard"  ──► zset    ──► { ali: 9800, sara: 9450, reza: 9100 }
```

> [!info] مثال hash در عمل
> ذخیرهٔ یک object به‌صورت یک hash همهٔ fieldها را زیر یک key نگه می‌دارد، پس *خواندن کل object* یک round trip است به‌جای N جست‌وجوی string. مثال object را در [[15 - Hashes - Storing Objects]] ببینید.

## تفاوت با یک database رابطه‌ای

> [!quote] از منبع
> - **بدون schema ثابت**
> - **همه‌چیز در RAM زندگی می‌کند**
> - **persistence اختیاری است**
> - **عملیات به‌طور پیش‌فرض atomic هستند**

| Database رابطه‌ای | Redis |
| ------------------- | ----- |
| Schema از قبل تعریف می‌شود؛ برای تغییرش `ALTER TABLE` | بدون schema ثابت: یک key به‌سادگی با هر ساختاری که می‌نویسید ظاهر می‌شود |
| داده روی دیسک، pageها در حافظه cache می‌شوند | همه‌چیز در RAM زندگی می‌کند؛ دیسک فقط برای persistence است |
| Durability فرض پیش‌فرض است | Persistence اختیاری است — به [[09 - Persistence - AOF vs RDB]] نگاه کنید |
| تراکنش‌ها صریح‌اند (`BEGIN` / `COMMIT`) | دستورهای تکی به‌طور پیش‌فرض atomic هستند؛ گروه‌ها به `MULTI` / `EXEC` یا Lua نیاز دارند |

> [!warning] RAM همان بودجه است
> «همه‌چیز در RAM زندگی می‌کند» دلیل سرعت Redis است — و دلیل این‌که سیاست‌های eviction در [[10 - Memory Management and Eviction Policies]] این‌قدر مهم‌اند.

> [!success] خلاصهٔ فصل
> ساختار را از **الگوی دسترسی** انتخاب کنید، نه از شکل object: شمارنده‌ها string می‌خواهند، feedها list، عضویت‌ها set، objectها hash، و هر چیزی که «بر اساس یک عدد مرتب» است sorted set.

---

**قبلی:** [[01 - Redis References]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - Caching Patterns]]

#redis/data-model/structures
