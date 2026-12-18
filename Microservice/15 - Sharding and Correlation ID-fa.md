---
title: Sharding و Correlation ID
lang: fa
dir: rtl
chapter: 15
section: Deployment و دغدغه‌های توزیع‌شده
tags:
  - microservices
  - sharding
  - observability
created: 2026-11-15
---

> [!abstract] فصل ۱۵ — Deployment و دغدغه‌های توزیع‌شده
> دو پرسشی که مطالب منبع مطرح می‌کند و باز می‌گذارد. هر دو دربارهٔ **scale** هستند — یکی داده، یکی debugging.

# ۱۵ — Sharding و Correlation ID

> [!question] دو پرسش باز
> - **Sharding چیست؟**
> - **Correlation ID چیست؟**

## Sharding چیست؟

> [!info] تعریف
> **Sharding** تقسیم یک دیتاست منطقی به **partitionهای (shardهای) مستقل** است، هر کدام روی یک **node دیتابیس مختلف** ذخیره می‌شود، با استفاده از یک **shard key** که تعیین می‌کند هر رکورد به کدام shard تعلق دارد. هر shard همان schema را دارد؛ برنامه (یا یک لایهٔ routing) می‌داند چطور shard را پیدا کند.

```text
                     Orders (logical table)
   ┌──────────────┬──────────────┬──────────────┐
   │  Shard 1     │  Shard 2     │  Shard 3     │      shard key: customerId
   │  c001 … c999 │ c1000 … c1999│ c2000 … c2999│
   │  (node A)    │  (node B)    │  (node C)    │
   └──────────────┴──────────────┴──────────────┘
        writes split across nodes → no single node holds the whole table
```

| استراتژی | چطور route می‌کند | مصالحه |
| -------- | ------------- | --------- |
| **Range sharding** | بازه‌های کلید به ازای هر shard (`c001–c999`) | range scan آسان است؛ بازه‌های داغ می‌توانند skew کنند |
| **Hash sharding** | `hash(key) % shardCount` | توزیع یکنواخت؛ queryهای بازه‌ای پراکنده می‌شوند |
| **Directory / lookup** | یک سرویس key → shard را نگاشت می‌کند | re-sharding انعطاف‌پذیر؛ directory حیاتی می‌شود |

> [!warning] بخش‌های سختش
> - **انتخاب shard key** — یک کلید بد، یک shard داغ می‌سازد؛ تغییرش بعداً یعنی مهاجرت دادن همهٔ داده‌ها.
> - **queryها و تراکنش‌های cross-shard** — join در میان shardها دیگر `JOIN` نیست؛ می‌شود fan-out به‌علاوهٔ aggregation.
> - **Rebalancing** — اضافه‌کردن یک shard باید داده را بدون downtime جابه‌جا کند.
> - **Sharding در برابر Database per Service** — این‌ها محورهای متفاوتی هستند: *per service* یک تصمیم مرزی است، *sharding* یک تصمیم مقیاس درون مخزن یک سرویس است.

> [!tip] Sharding اولین جواب نیست
> پیش از sharding، indexها، تنظیم query، read replicaها، caching ([[12 - Web API Service Concerns]]) و vertical scaling را به انتها برسانید. sharding توان نوشتن و فضای ذخیره‌سازی را به قیمت پیچیدگی عملیاتی و query می‌خرد — و **بسیار** سخت برگشت‌پذیر است.

## Correlation ID چیست؟

> [!info] تعریف
> یک **Correlation ID** شناسه‌ای یکتا است که وقتی request وارد سیستم می‌شود به آن چسبانده می‌شود، و سپس **به هر call پایین‌دستی، خط log و event**ی که ایجاد می‌کند **منتشر می‌شود**. به شما اجازه می‌دهد مسیر کامل یک عملیات منطقی را در میان سرویس‌های بسیار بازسازی کنید.

```text
  Client ──► API Gateway ──► OrderService ──► PaymentService ──► Bank (external)
   X-Correlation-ID: 8f3c…    (same header)     (same header)      (same header)

  All log lines carry correlationId=8f3c… → one search, one timeline
```

| چرا مهم است | چه چیزی را ممکن می‌کند |
| -------------- | --------------- |
| **Logging & diagnostics** | فیلتر بر اساس ID و دیدن دیدگاه هر سرویس از request |
| **Debugging** | دنبال‌کردن یک زنجیرهٔ call شکست‌خورده hop به hop به‌جای حدس‌زدن |
| **Support** | کاربر یک ID ارائه می‌دهد و شما دقیقاً همان request را پیدا می‌کنید |
| **Audit** | یک اقدام کسب‌وکار به یک هویت قابل‌ردیابی نگاشت می‌شود |
| **Tracing** | پایهٔ distributed tracing (spanها زیر یک trace ID) |

> [!important] یک بار تولید، همه‌جا منتشر
> ID باید **در edge** ساخته شود (اگر caller یکی فرستاد، از همان استفاده کنید) و به **هر** call خروجی، message و background job فرستاده شود. correlation IDی که در اولین hop سرویس می‌ایستد، فقط یک request ID محلی است.

> [!tip] در .NET
> ASP.NET Core مواجهه می‌دهد با `HttpContext.TraceIdentifier`، و `System.Diagnostics.Activity` / OpenTelemetry trace context (`traceparent`) را خودکار منتشر می‌کنند. پیاده‌سازی معمول یک middleware است که `X-Correlation-ID` را می‌خواند، اگر نبود یکی می‌سازد، و آن را به logging scope می‌ریزد — برای نیمهٔ خروجی به پوشهٔ Http Client نگاه کنید.

---

**قبلی:** [[14 - Monolithic vs Microservice Deployment]] · **فهرست:** [[00 - Index]] · **بعدی:** [[16 - Service-Oriented Architecture]]

#microservices/observability
