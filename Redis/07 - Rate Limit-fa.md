---
title: Rate Limit
lang: fa
dir: rtl
chapter: 7
section: کاربردها
tags:
  - redis
  - rate-limiting
  - api
  - protection
created: 2026-12-19
---

> [!abstract] فصل ۰۷ — کاربرد: rate limit
> یک rate limiter جلوی API، درخواست‌ها را به‌ازای هر client می‌شمارد و آن‌هایی را که از حد می‌گذرند **رد** می‌کند، هم سرویس و هم بودجهٔ پشت آن را محافظت می‌کند.

# ۰۷ — Rate Limit

## limiter کجا می‌نشیند

```text
   ┌────────┐   request    ┌───────────────┐   pass    ┌─────────────────────┐
   │ Client │ ───────────► │  Rate limiter │ ────────► │  API / Application  │
   └────────┘              │  (Redis)      │           └─────────────────────┘
                           └───────┬───────┘
                                   │ over the limit
                                   ▼
                           ┌───────────────┐
                           │    Reject     │   → HTTP 429 Too Many Requests
                           └───────────────┘
```

## اصلاً چرا limit بگذاریم

> [!quote] از منبع
> - **APIها را از استفادهٔ بیش‌ازحد محافظت می‌کند**
> - **جلوی حمله‌های denial-of-service را می‌گیرد**
> - **استفادهٔ منصفانه از resource را تأمین می‌کند**

| هدف | limiter چه می‌کند |
| ---- | --------------------- |
| **Protection** | جلوی یک client (حلقهٔ retry باگ‌دار یا scraper) را می‌گیرد که سرویس را تهی کند |
| **Availability** | ترافیک denial-of-service را پیش از رسیدن به لایه‌های گران کُند می‌کند |
| **انصاف** | هر tenant سهمیهٔ مستند خودش را می‌گیرد؛ همسایه‌های پرصدا نمی‌توانند بقیه را گرسنه بگذارند |
| **کنترل هزینه** | فراخوانی به سرویس‌های پایین‌دست مصرف‌محور و databaseها را سقف می‌زند |

> [!example] پنجرهٔ ثابت — ارزان‌ترین limiter
> ```bash
> INCR   rl:user:42:202611151430     # یک key به‌ازای هر bucket دقیقه‌ای
> EXPIRE rl:user:42:202611151430 60  # فقط در اولین hit لازم است
> # اگر count برگشتی > limit → با 429 رد کن
> ```
> Atomic، یک key، و چون Redis مشترک است، **هر نمونه همان شمارنده را می‌بیند**.

> [!tip] پنجرهٔ چرخان وقتی لبه مهم است
> یک پنجرهٔ ثابت به client اجازه می‌دهد ۲× حد را در مرز دو bucket بفرستد. از پنجرهٔ sliding روی sorted set از [[03 - Caching Patterns]] استفاده کنید، یا از snippet token-bucket پایین‌تر.

> [!example] Token bucket در Lua (atomic)
> ```lua
> -- KEYS[1] = کلید bucket، ARGV = ظرفیت، نرخ پر شدن در ثانیه، اکنون (ms)
> local capacity, rate, now = tonumber(ARGV[1]), tonumber(ARGV[2]), tonumber(ARGV[3])
> local bucket = redis.call('HMGET', KEYS[1], 'tokens', 'ts')
> local tokens = tonumber(bucket[1]) or capacity
> local ts     = tonumber(bucket[2]) or now
> tokens = math.min(capacity, tokens + (now - ts) / 1000 * rate)
> if tokens < 1 then return 0 end                      -- reject
> redis.call('HMSET', KEYS[1], 'tokens', tokens - 1, 'ts', now)
> redis.call('PEXPIRE', KEYS[1], math.ceil(capacity / rate * 1000))
> return 1                                             -- pass
> ```

> [!warning] هویت client را تعیین کنید
> Rate limit را **به‌ازای هر API key یا user id** بگذارید — نه به‌ازای IP — پشت پروکسی؛ و همیشه `429` را با هدر `Retry-After` برگردانید تا clientهای خوش‌رفتار عقب بنشینند به‌جای کوبیدن.

---

**قبلی:** [[06 - Real-time Analytics and Leaderboards]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Search Autocompletion]]

#redis/use-cases/rate-limit
