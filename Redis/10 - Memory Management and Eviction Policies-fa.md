---
title: مدیریت حافظه و سیاست‌های Eviction
lang: fa
dir: rtl
chapter: 10
section: Durability و حافظه
tags:
  - redis
  - memory
  - eviction
  - lru
  - lfu
  - ttl
created: 2026-12-19
---

> [!abstract] فصل ۱۰ — مدیریت حافظه و سیاست‌های eviction
> حافظه رگ حیات یک database in-memory است. وقتی RAM تمام شود، Redis یا **keyها را حذف می‌کند** به‌ازای یک سیاست eviction، یا **نوشتن‌ها را رد می‌کند**.

# ۱۰ — مدیریت حافظه و سیاست‌های Eviction

## چرا مهم است

> [!quote] از منبع
> Redis یک database in-memory است، پس **حافظه رگ حیات آن است**. اگر تلاش کنید داده‌ای بیش از RAM موجود ذخیره کنید، Redis شروع به **evict کردن keyها** (حذف داده) یا **رد کردن نوشتن‌ها** می‌کند، که به رفتار غیرمنتظرهٔ اپلیکیشن، **از‌دست‌رفتن داده** یا کرش سرور می‌انجامد.

## انتخاب سیاست

```text
   نوشتن می‌رسد ──► حافظه از maxmemory گذشت؟
                       │ نه  ──► نوشتن را اعمال کن
                       │ بله
                       ▼
              کدام سیاست تنظیم شده؟
                       │
        ┌──────────────┴───────────────┐
        ▼                              ▼
   noeviction                    *-lru / *-lfu / *-random / *-ttl
   نوشتن را رد کن                keyها را حذف کن، سپس نوشتن را اعمال کن
   (خطاها به app می‌رسند)        (داده بی‌صدا ناپدید می‌شود)
```

## سیاست‌های eviction

> [!quote] از منبع
> | سیاست | توضیح |
> | ------ | ----------- |
> | `noeviction` | وقتی به حد حافظه می‌رسد، مقادیر جدید ذخیره نمی‌شوند. وقتی database از replication استفاده می‌کند، این برای database اصلی اعمال می‌شود |
> | `allkeys-lru` | keyهای اخیراً استفاده‌شده را نگه می‌دارد؛ keyهای کم‌استفاده‌ترین از نظر زمانی (LRU) را حذف می‌کند |
> | `allkeys-lfu` | keyهای پرتکرار را نگه می‌دارد؛ keyهای کم‌تکرار (LFU) را حذف می‌کند |
> | `allkeys-random` | keyها را تصادفی حذف می‌کند |
> | `volatile-lru` | keyهایی با فیلد expire برابر true را که کم‌استفاده‌ترین از نظر زمانی‌اند حذف می‌کند |
> | `volatile-lfu` | keyهایی با فیلد expire برابر true را که کم‌تکرارترین‌اند حذف می‌کند |
> | `volatile-random` | keyهایی با فیلد expire برابر true را تصادفی حذف می‌کند |
> | `volatile-ttl` | keyهایی با فیلد expire برابر true و کوتاه‌ترین time-to-live (TTL) باقی‌مانده را حذف می‌کند |

| سیاست | محدوده | چه چیزی را evict می‌کند | چه وقت استفاده کنید |
| ------ | ----- | ------ | ----------- |
| **`noeviction`** | — | هیچ؛ نوشتن‌ها fail می‌شوند | داده نباید ناپدید شود (یک primary store، یک queue) |
| **`allkeys-lru`** | همهٔ keyها | کم‌استفاده‌ترین از نظر زمانی | یک cache عمومی که access محل locality دارد |
| **`allkeys-lfu`** | همهٔ keyها | کم‌تکرارترین | موارد محبوب باید از یک burst خواندن‌های یک‌باره جان سالم به در ببرند |
| **`allkeys-random`** | همهٔ keyها | key تصادفی | الگوی دسترسی یکنواخت؛ ارزان‌ترین سیاست |
| **`volatile-lru`** | keyهای دارای TTL | کم‌استفاده‌ترین از نظر زمانی | database مختلط: هرگز به keyهای بدون expiry دست نزن |
| **`volatile-lfu`** | keyهای دارای TTL | کم‌تکرارترین | database مختلط با محبوبیت کج‌شده |
| **`volatile-random`** | keyهای دارای TTL | key تصادفی | database مختلط، ساده‌ترین قاعده |
| **`volatile-ttl`** | keyهای دارای TTL | نزدیک‌ترین به انقضا | ترجیح بده آنچه قرار بود منقضی شود را از دست بده |

> [!example] یک پیکربندی cache معقول
> ```text
> maxmemory 4gb
> maxmemory-policy allkeys-lru
> maxmemory-samples 10     # بالاتر = تقریب دقیق‌تر LRU/LFU
> ```

> [!danger] `volatile-*` بدون keyهای دارای TTL هیچ کاری نمی‌کند
> اگر یک سیاست `volatile-*` انتخاب کنید اما keyهای شما **expiry ندارند**، Redis چیزی برای evict کردن مجاز ندارد و مثل `noeviction` رفتار می‌کند — نوشتن‌ها شروع به fail کردن می‌کنند. یا TTL روی همهٔ keyها بگذارید یا از سیاست `allkeys-*` استفاده کنید.

> [!tip] `maxmemory` را صریح تنظیم کنید
> اگر `maxmemory` را تنظیم نکنید، Redis تا وقتی **OS** process را بکشد رشد می‌کند. همیشه آن را زیر RAM واقعی بگذارید (برای بافر replication و copy-on-write هنگام snapshotها فضای خالی بگذارید).

> [!info] مرجع
> [redis.io — memory and performance / eviction policy](https://redis.io/docs/latest/operate/rs/databases/memory-performance/eviction-policy/)

---

**قبلی:** [[09 - Persistence - AOF vs RDB]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Cluster vs Sentinel]]

#redis/durability/eviction
