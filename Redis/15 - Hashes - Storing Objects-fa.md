---
title: Hashها — ذخیرهٔ objectها
lang: fa
dir: rtl
chapter: 15
section: ساختارهای داده در عمل
tags:
  - redis
  - hashes
  - objects
  - data-model
created: 2026-12-19
---

> [!abstract] فصل ۱۵ — Hashها: ذخیرهٔ objectها
> یک hash یک **نگاشت field → value زیر یک key واحد** است — تطابق طبیعی برای هر چیزی که شبیه یک object، یک profile یا یک بلوک configuration است.

# ۱۵ — Hashها — ذخیرهٔ objectها

## hash برای چه کاری است

> [!quote] از منبع
> ذخیرهٔ **objectها یا دادهٔ ساختاریافته** که هر object **چندین field** دارد. مثل یک **hash map یا dictionary داخل یک key واحد Redis** تصورش کنید. عالی برای **پروفایل‌های کاربر**، **جزئیات محصول**، یا **تنظیمات configuration**.

| جنبه | Hash | String به‌ازای هر field |
| ------ | ---- | ---------------- |
| **تعداد key** | یک key به‌ازای هر object | یک key به‌ازای هر field |
| **خواندن کل object** | یک `HGETALL` — یک round trip | N تا `GET`، یا `MGET` |
| **خواندن یک field** | `HGET` — ارزان | `GET` — ارزان |
| **به‌روزرسانی یک field** | `HSET` — بدون read-modify-write | `SET` |
| **حافظه** | فشرده برای fieldهای کوچک متعدد | overhead بیشتر به‌ازای هر key |
| **expiry جزئی** | پشتیبانی نمی‌شود (TTL به‌ازای هر key) | TTL به‌ازای هر field ممکن |

```text
   key: "user:42"
   ┌──────────────────────────────────────────┐
   │  name      : "Parham"                    │
   │  email     : "p@example.com"             │
   │  plan      : "pro"                       │
   │  logins    : "12"                        │
   └──────────────────────────────────────────┘
        HSET / HGET / HINCRBY / HDEL / HGETALL
```

> [!example] دستورهای روزمرهٔ hash
> ```bash
> HSET    user:42 name "Parham" plan "pro" logins 0   # ساخت / به‌روزرسانی fieldها
> HGET    user:42 plan                               # یک field
> HINCRBY user:42 logins 1                           # شمارندهٔ atomic روی یک field
> HDEL    user:42 email                              # حذف یک field
> HGETALL user:42                                    # کل object
> HKEYS / HVALS / HLEN / HEXISTS user:42             # بررسی درون‌نگر
> EXPIRE  user:42 3600                               # TTL روی کل key اعمال می‌شود
> ```

> [!tip] hash یا چندین string؟
> از **hash** استفاده کنید وقتی معمولاً کل object را با هم می‌خواهید، یا وقتی object fieldهای کوچک زیادی دارد. از **کلیدهای string جدا** استفاده کنید وقتی fieldها به **TTLهای مستقل** نیاز دارند (مثلاً یک field به نام `otp` که باید زودتر از profile منقضی شود).

> [!warning] TTL به‌ازای هر field وجود ندارد
> Redis **keyها** را منقضی می‌کند، نه fieldها را. اگر یک field باید تنها منقضی شود، به key خودش نیاز دارد — یک تصمیم طراحی ارزشمند پیش از production شدن مدل.

---

**قبلی:** [[14 - Scripting with Lua and the .NET Client]] · **فهرست:** [[00 - Index]] · **بعدی:** [[16 - Sets - Unique Members]]

#redis/data-model/hashes
