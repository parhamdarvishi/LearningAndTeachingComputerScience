---
title: Analytics و leaderboardهای real-time
lang: fa
dir: rtl
chapter: 6
section: کاربردها
tags:
  - redis
  - analytics
  - leaderboard
  - sorted-sets
  - streams
created: 2026-12-19
---

> [!abstract] فصل ۰۶ — کاربرد: analytics و leaderboardهای real-time
> اقدام‌های کاربر به‌صورت event می‌رسند، به ترتیب توسط **Streamها** ingest می‌شوند و به‌صورت **ranking** توسط **sorted setها** سرو می‌شوند — شکلی که پشت leaderboardهای گیمینگ، موضوعات trending و متریک‌های زنده است.

# ۰۶ — Analytics و leaderboardهای real-time

## معماری

```text
 ┌──────────┐   user actions   ┌────────────────────┐
 │  Client  │ ───────────────► │  Ingestion path    │
 │  (app)   │                  │  Redis Stream      │
 └──────────┘                  └─────────┬──────────┘
                                         │  processing (worker / consumer group)
                                         ▼
                       ┌─────────────────────────────────────┐
                       │  Redis: Sorted Sets  ·  Pub/Sub     │
                       │  scores, ranks, live notifications  │
                       └─────────────────┬───────────────────┘
                                         │
                                         ▼
                       ┌─────────────────────────────────────┐
                       │  Visualisation layer                │
                       │  dashboards · personalised feeds    │
                       └─────────────────────────────────────┘
```

> [!info] چرا دو ساختار
> **Stream** همان log مرتب و قابل replay از *آنچه اتفاق افتاد* است (`XADD` / `XREADGROUP`). **sorted set** همان *پاسخ* مادی‌شده است (`ZINCRBY` / `ZREVRANGE`)، که چیزی است که یک کوئری leaderboard واقعاً می‌خواهد. **Pub/Sub** تغییر را بدون polling به clientهای متصل push می‌کند.

## برای چه استفاده می‌شود

> [!quote] از منبع
> - **leaderboardهای گیمینگ:** نمایش بازیکنان برتر بر اساس score به‌صورت real-time.
> - **موضوعات trending در real-time:** ردیابی محبوب‌ترین hashtagها یا مقاله‌ها.
> - **Application performance monitoring:** تجمیع متریک‌های real-time مثل کاربران فعال یا درخواست‌ها در ثانیه.

| کاربرد | نوشتن | خواندن |
| -------- | ----- | ---- |
| **Leaderboard گیمینگ** | `ZINCRBY board 10 player:42` | `ZREVRANGE board 0 9 WITHSCORES` |
| **موضوعات trending** | `ZINCRBY trending:2026-11-15 1 "#redis"` | `ZREVRANGE trending:2026-11-15 0 19` |
| **Performance monitoring** | `INCR rps:minute:202611151430` | `GET` کردن کلیدهای N دقیقهٔ آخر، یا یک time series |

> [!example] یک leaderboard، سرتاسر
> ```bash
> ZADD     game:board 9800 ali       # seed
> ZINCRBY  game:board 250  sara      # sara ۲۵۰ امتیاز گرفت → ۲۵۰
> ZREVRANK game:board sara           # rank صفر-پایه، بالاترین score اول
> ZREVRANGE game:board 0 2 WITHSCORES
> ```

> [!tip] کوئری‌های rank از O(log N) هستند
> یک sorted set یک skip list است، پس `ZADD`، `ZINCRBY` و `ZRANK` حتی با میلیون‌ها بازیکن لگاریتمی می‌مانند — بدون full scan مثل `ORDER BY` روی یک جدول.

> [!warning] تاریخچه را محدود کنید
> کلیدهای per-minute و per-day بی‌نهایت رشد می‌کنند. به آن‌ها TTL (`EXPIRE`) بدهید، یا آن‌ها را bucket کنید (کلیدهای ساعتی) و roll up — وگرنه [[10 - Memory Management and Eviction Policies]] همان چیزی می‌شود که متریک‌های شما را حذف می‌کند.

---

**قبلی:** [[05 - Session Management]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Rate Limit]]

#redis/use-cases/analytics
