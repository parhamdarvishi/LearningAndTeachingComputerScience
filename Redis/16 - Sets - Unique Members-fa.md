---
title: Setها — اعضای یکتا
lang: fa
dir: rtl
chapter: 16
section: ساختارهای داده در عمل
tags:
  - redis
  - sets
  - membership
  - relationships
created: 2026-12-19
---

> [!abstract] فصل ۱۶ — Setها: اعضای یکتا
> یک set **اعضای یکتا و نامرتب** را ذخیره می‌کند و به «آیا داخلش هست؟» در زمان ثابت پاسخ می‌دهد — ساختار مناسب برای tagها، عضویت‌ها و relationshipها.

# ۱۶ — Setها — اعضای یکتا

## set برای چه کاری است

> [!quote] از منبع
> ذخیرهٔ **آیتم‌های یکتا**، **مدیریت relationshipها** (مثلاً کاربران یک گروه)، یا **بررسی سریع عضویت**.

| نیاز | دستور set | هزینه |
| ---- | ----------- | ---- |
| افزودن عضو (تکراری‌ها را نادیده می‌گیرد) | `SADD` | O(1) |
| تست عضویت | `SISMEMBER` | O(1) |
| حذف / شمارش | `SREM` / `SCARD` | O(1) |
| فهرست اعضا | `SMEMBERS` | O(N) |
| انتخاب تصادفی | `SRANDMEMBER` / `SPOP` | O(1) |
| tagهای یک object | یک set به‌ازای هر object، `SINTER` برای «همهٔ tagها را دارد» | عملیات set |

```text
   "post:7:tags"  ──►  { redis , cache , database }      (یکتا، نامرتب)

   "group:devs"   ──►  { 42 , 77 , 109 , 512 }
   "group:ops"    ──►  { 77 , 512 , 640 }

   SINTER group:devs group:ops  ──► { 77 , 512 }        هر دو گروه
   SUNION group:devs group:ops  ──► { 42,77,109,512,640 }
   SDIFF  group:devs group:ops  ──► { 42 , 109 }        فقط devها
```

> [!example] جبر set به‌عنوان زبان کوئری
> ```bash
> SADD    post:7:tags redis cache database
> SADD    post:8:tags redis
> SISMEMBER post:7:tags cache           # ۱ — بررسی بولی، O(1)
> SINTER  post:7:tags post:8:tags       # پست‌های مرتبط بر اساس tag مشترک
> SRANDMEMBER post:7:tags 2             # نمونه‌گیری بدون تکرار
> SPOP    post:7:tags                   # pop کردن یک عضو تصادفی (queue / draw)
> ```

> [!tip] set در برابر sorted set
> از **set** استفاده کنید وقتی فقط عضویت مهم است. از **sorted set** ([[02 - Data Structures]]) استفاده کنید به‌محض این‌که ترتیب یا score مهم شد — یک leaderboard با set ساخته نمی‌شود.

> [!warning] یکتایی ترتیب نیست
> ترتیب `SMEMBERS` نامشخص است و می‌تواند بین فراخوانی‌ها تغییر کند. هرگز برای pagination یا «جدیدترین» به آن تکیه نکنید؛ اگر ترتیب مهم است یک score (sorted set) یا timestamp (list) اضافه کنید.

---

**قبلی:** [[15 - Hashes - Storing Objects]] · **فهرست:** [[00 - Index]] · **بعدی:** [[Style Snippet]]

#redis/data-model/sets
