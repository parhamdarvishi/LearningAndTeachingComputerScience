---
title: الگوهای caching
lang: fa
dir: rtl
chapter: 3
section: Caching
tags:
  - redis
  - caching
  - patterns
  - locks
  - pub-sub
  - rate-limiting
created: 2026-12-19
---

> [!abstract] فصل ۰۳ — الگوهای اطراف caching
> پنج الگو که وقتی Redis جلوی یک database می‌نشیند باز و باز پیش می‌آیند: **cache aside**، **distributed lock**، **pub/sub**، **background queue** و **sliding window rate limiter**.

# ۰۳ — الگوهای caching

## مسیر درخواست در یک تصویر

```text
        ┌──────────┐   1. read    ┌───────────────┐   2. hit?  ┌──────────┐
        │  Client  │ ───────────► │     Redis     │ ─────────► │  Return  │
        └──────────┘              │    (cache)    │            │   data   │
             │                    └───────┬───────┘            └──────────┘
             │                            │ miss
             │                            ▼
             │                    ┌───────────────┐   3. read  ┌──────────┐
             └──────────────────► │   Database    │ ─────────► │  Write   │
                                  └───────────────┘            │ to cache │
                                                               └──────────┘
```

## الگوها

| الگو | چه چیزی را حل می‌کند | ویژگی Redis استفاده‌شده |
| ------- | -------------- | ------------------ |
| **Cache Aside** | بارهای خواندن-سنگین: اپلیکیشن از cache می‌خواند، و در صورت miss از database می‌خواند و مقدار را برمی‌گرداند | `GET` / `SET` با `EX` (TTL) |
| **Distributed Lock** | فقط یک process می‌تواند در هر لحظه در چند سرور یک کار حیاتی را انجام دهد | `SET key value NX PX ms` + release ایمن |
| **Pub/Sub** | یک event، چند listener — notificationها، fan-out برای cache invalidation | `PUBLISH` / `SUBSCRIBE` |
| **Background Queue** | کارهای کند را از مسیر درخواست خارج کن و بعداً retry کن | `LPUSH` / `BRPOP`، یا Streamها |
| **Sliding Window Rate Limiter** | سقف بگیر که یک client چند وقت یک‌بار می‌تواند یک endpoint را در یک پنجرهٔ چرخان صدا بزند | `INCR` + `EXPIRE`، یا sorted set از timestampها |

> [!info] cache aside با کلمات
> این **اپلیکیشن** است که منطق بارگذاری را مالک است — نه database و نه Redis: cache را بخوان، در صورت miss database را بخوان، نتیجه را با یک TTL به cache برگردان، بعد return کن. دلیل کامل caching در [[04 - Redis Caching Overview]] است.

### Distributed lock

```text
SET lock:report:2026-11-15  <owner-token>  NX  PX 30000
```

> [!warning] دو قاعده برای یک lock درست
> - همیشه یک **expiry** (`PX`) تنظیم کنید، وگرنه یک holder کرش‌کرده lock را برای همیشه مسدود می‌کند.
> - release فقط اگر token هنوز مطابق باشد — از یک **اسکریپت Lua** کوچک برای «compare and delete» atomic استفاده کنید (به [[14 - Scripting with Lua and the .NET Client]] نگاه کنید)، هرگز `DEL` ساده نه.

### Pub/Sub

> [!quote] fire and forget
> `PUBLISH channel message` بلافاصله به هر subscriber فعلی تحویل می‌دهد. **هیچ persistenceی وجود ندارد**: subscriberی که آفلاین بوده هرگز پیام را نمی‌بیند. وقتی آن تضمین را لازم دارید، از یک **Stream** استفاده کنید — همان انتخابی که طراحی leaderboard در [[06 - Real-time Analytics and Leaderboards]] می‌کند.

### Background queue

> [!example] یک work queue کمینه
> ```bash
> LPUSH  jobs:orders   '{"id":1042}'      # producer
> BRPOP  jobs:orders   5                  # worker، تا ۵ ثانیه صبر می‌کند
> ```
> برای **FIFO** از `LPUSH` با `BRPOP` استفاده کنید، یا برای **LIFO** از `LPUSH` با `BLPOP`. چون pop atomic است، دو worker هرگز یک job را برنمی‌دارند.

### Sliding window rate limiter

```text
ZADD   rl:user:42  <now-ms>  <request-id>     # این درخواست را ثبت کن
ZREMRANGEBYSCORE rl:user:42 -inf  <now-ms - 60000>   # پنجرهٔ قدیمی را حذف کن
ZCARD  rl:user:42                              # شمارش داخل پنجره
```

> [!tip] کدام شمارنده اول؟
> برای یک قاعدهٔ سادهٔ «N درخواست در دقیقه»، `INCR` + `EXPIRE` روی یک پنجرهٔ ثابت کافی است و یک key هزینه دارد. از پنجرهٔ sorted-set وقتی استفاده کنید که حد باید *واقعاً* rolling باشد — همان ترفندی که limiter توصیف‌شده در [[07 - Rate Limit]] به کار می‌برد.

> [!success] خلاصهٔ فصل
> cache aside برای خواندن‌ها، lock برای کار انحصاری، pub/sub یا stream برای eventها، list برای queueها، `INCR`/`ZADD` برای limitها — تقریباً هر طراحی Redis ترکیبی از همین پنج است.

---

**قبلی:** [[02 - Data Structures]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Redis Caching Overview]]

#redis/caching/patterns
