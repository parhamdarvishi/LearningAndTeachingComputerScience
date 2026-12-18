---
title: Bulkhead Pattern
lang: fa
dir: rtl
chapter: 6
section: Resilience Patternها
tags:
  - microservices
  - resilience
  - patterns
created: 2026-11-15
---

> [!abstract] فصل ۰۶ — Resilience Patternها
> منابع را در **poolهای جداگانه** جدا کنید، تا بار اضافی در یک بخش از سیستم **نتواند کل کشتی را غرق کند**.

# ۰۶ — Bulkhead Pattern

## Pattern

> [!quote] Bulkhead Pattern
> Bulkhead pattern یک **اصل طراحی معماری** است که در APIها و microserviceها به کار می‌رود تا **componentهای سیستم را در poolهای جداگانهٔ منابع جدا کند**. این کار جلوی تبدیل خرابی یا بار اضافی در یک بخش از سیستم به یک **cascading failure** را می‌گیرد که کل برنامه را زمین می‌زند، و **resilience** کلی را بهتر می‌کند. نامش از **محفظه‌های ضدآب**، یا bulkheadهای بدنهٔ کشتی الهام گرفته شده که آب‌گرفتگی را به یک بخش محدود می‌کنند و مانع غرق‌شدن کشتی می‌شوند.

> این pattern یکی از **design patternهای پایداری سیستم** است.

## مفهوم، از کشتی تا نرم‌افزار

> [!info] مفهوم Bulkhead
> در یک کشتی، بدنه به **بخش‌های جداگانه** تقسیم شده که با **دیواره‌های فلزی ضدآب** (bulkhead) از هم مهر شده‌اند. اگر بدنه در یک جا سوراخ شود:

- **فقط همان محفظه آب می‌گیرد**،
- آب به محفظه‌های دیگر **پخش نمی‌شود**،
- **کشتی غرق نمی‌شود**.

ترجمه به نرم‌افزار: یک قابلیت، tenant یا client که همهٔ منابعش را می‌سوزاند، فقط **pool خودش** را تمام می‌کند و هیچ چیز دیگر را.

```text
   Ship (no bulkheads)                Ship (with bulkheads)
 ┌─────────────────────┐          ┌────┬────┬────┬────┐
 │ ███████████████████ │          │ ██ │    │    │    │  ◄ one breach floods
 │ ███ whole hull ███  │   ───►   ├────┼────┼────┼────┤    one compartment only
 │ ███████████████████ │          │    │    │    │    │
 └─────────────────────┘          └────┴────┴────┴────┘
        sinks                            stays afloat
```

## Partitionها در یک bulkhead

> [!example] یک partition در عمل چه شکلی است
> - یک **thread pool جدا** به ازای هر سرویس،
> - یک **connection pool جدا** به ازای هر client مهم،
> - یک **دیتابیس جدا** به ازای هر tenant مهم،
> - یک **Kubernetes namespace جدا**،
> - یک **rate limit جدا** به ازای هر client.

| Partition | از چه چیزی جدا می‌کند | شعاع انفجار معمول بدون آن |
| --------- | ---------------- | ------------------------------- |
| **Thread pool** به ازای هر سرویس | یک dependency کند که همهٔ worker threadها را می‌خورد | کل سرویس از پاسخ‌دادن می‌ایستد |
| **Connection pool** به ازای هر client | یک caller پرسروصدا که همهٔ اتصال‌های DB را نگه می‌دارد | همه `timeout` می‌گیرند |
| **Database** به ازای هر tenant | کوئری سنگین / lock escalation یک tenant | همهٔ tenantها افت می‌کنند |
| **Kubernetes namespace** | resource limitها، quotaها و همسایه‌های پرسروصدا | یک تیم دیگری را گرسنه می‌کند |
| **Rate limit** به ازای هر client | سوءاستفاده و جهش‌های ترافیک از یک caller | یک client واحد backend شما را DoS می‌کند |

> [!important] مصالحهٔ اندازه‌گذاری
> هر partition **ظرفیت رزرو** می‌کند، پس partitionها باید به‌قدر کافی کوچک باشند که جدا کنند و به‌قدر کافی بزرگ باشند که مفید باشند. یک thread pool با ۲ در برابر یک dependency کند از سیستم محافظت نمی‌کند — فقط آن dependency را دائماً در دسترس‌ناپذیر می‌کند.

> [!tip] Bulkhead در برابر Circuit Breaker
> **Bulkhead** محدود می‌کند که یک component **در حین شکست** چقدر آسیب بزند. **Circuit Breaker** ([[07 - Circuit Breaker]]) **به‌محض اینکه شکست خورد**، صدا زدنش را متوقف می‌کند. سیستم‌های production معمولاً هر دو را لازم دارند: bulkhead برای مهار، breaker برای تسلیم‌شدن سریع.

> [!warning] Bulkheadها پشت یک quota مشترک
> اگر همهٔ partitionها در نهایت یک منبع پنهان مشترک را به اشتراک بگذارند — یک connection pool، یک scheduler، یک CPU limit — bulkhead فقط تزئین است. جداسازی فقط وقتی کار می‌کند که منبعی که تقسیم کردید واقعاً گلوگاه باشد.

---

**قبلی:** [[05 - Strangler Pattern]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Circuit Breaker]]

#microservices/resilience
