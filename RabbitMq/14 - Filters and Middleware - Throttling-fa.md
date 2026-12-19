---
title: فیلترها و middleware — Throttling
lang: fa
dir: rtl
chapter: 14
section: کنترل جریان
tags:
  - rabbitmq
  - masstransit
  - middleware
  - throttling
  - rate-limiting
created: 2026-12-19
---

> [!abstract] فصل ۱۴ — فیلترها و middleware: throttling
> **Throttling** محدودکردن عمدی نرخ یک منبع یا عملیات است تا سیستم پایدار، پاسخ‌گو و منصفانه بماند. در MassTransit یک **filter** است — یک گام در receive pipeline که پیش از consumer شما اجرا می‌شود.

# ۱۴ — فیلترها و middleware — Throttling

## فیلترها و middleware

> [!info] یک filter کجا می‌نشیند
> MassTransit دور هر پیام یک **pipeline** می‌سازد. هر گام یک *filter* است: می‌تواند پیام را بازرسی کند، تغییرش دهد، به تأخیر بیندازد، retry کند، یا short-circuit کند — و بعد یا filter بعدی را صدا بزند یا بایستد.

```text
   broker ──► [ receive endpoint ] ──► filter ──► filter ──► filter ──► consumer
                                        │          │          │
                                    deserialise  retry    throttle
                                        │          │          │
                                 (یا middleware سفارشی خودتان — فقط یک filter است)
```

| نوع filter | کجا اجرا می‌شود | مثال |
| -------------- | ---- | ------- |
| **Receive filter** | پیش از consumer، به‌ازای هر پیام | retry، throttle، deserialisation |
| **Publish / Send filter** | پیش از آن‌که پیام از bus خارج شود | outbox، headerها، tracing |
| **Consumer filter** | دور `Consume` مربوط به consumer | متریک، unit of work |
| **Custom middleware** | هر جایی که ثبتش کنید | tenant resolution، rate limit به‌ازای tenant |

> [!tip] filter یک نقطهٔ توسعه است، نه یک فهرست ویژگی
> همه‌چیز در این یادداشت — throttling همین‌جا، و **debouncing / load shedding / backpressure** در [[16 - Debouncing, Load Shedding and Backpressure]] — همان ایده‌اند در جای دیگری از pipeline.

## throttling چیست

> [!quote] از منبع
> Throttling در نرم‌افزار اساساً **محدودکردن عمدی نرخ یک منبع یا عملیات** است تا سیستم زیر workloadهای متغیر پایدار، پاسخ‌گو و منصفانه بماند. در همه‌چیز از APIها تا databaseها، message queueها و حتی UI rendering استفاده می‌شود.
>
> **Throttling** وقتی است که نرم‌افزار آگاهانه فرکانس یا سرعت وقوع برخی اقدام‌ها را کنترل می‌کند. این می‌تواند یعنی:
> - محدودکردن **requestها در ثانیه** به یک سرویس وب
> - کند کردن **خواندن/نوشتن داده**
> - محدودکردن **اجرای taskهای موازی**
> - جلوگیری از **overload پردازنده/شبکه**

| چه چیزی محدود می‌شود | اثر |
| --------------- | ------ |
| **requestها در ثانیه** به یک سرویس وب | callee را از یک burst محافظت می‌کند |
| **خواندن/نوشتن داده** | lock کمتر، timeout کمتر |
| **اجرای taskهای موازی** | CPU و حافظهٔ محدود به‌ازای هر node |
| **بار CPU / شبکه** | node را زیر اشباع نگه می‌دارد |

```text
   بدون throttling                    با throttling (N در ثانیه)

## چرا به throttling نیاز داریم

> [!quote] از منبع
> Throttling استفاده می‌شود برای:
> - **جلوگیری از overload** — از crash سرویس به‌خاطر requestهای بیش‌ازحد جلوگیری می‌کند.
> - **تأمین انصاف** — جلوی یک کاربر را می‌گیرد که همهٔ resourceها را تصاحب کند.
> - **بهینه‌سازی عملکرد** — latency را زیر load سنگین پایین نگه می‌دارد.
> - **محافظت از dependencyهای بیرونی** — APIها، DBها یا سرویس‌های third-party معمولاً محدودیت‌های خودشان را دارند.

| هدف | failureی که جلوگیری می‌کند |
| ---- | ------------------- |
| **جلوگیری از overload** | crash سرویس زیر موفقیت خودش |
| **تأمین انصاف** | یک tenant پرصدا که کل queue را مصرف می‌کند |
| **بهینه‌سازی عملکرد** | فروپاشی latency وقتی utilization از حدود ۷۰–۸۰٪ می‌گذرد |
| **محافظت از dependencyها** | خوردن به سهمیهٔ سخت یک third party (و مسدود شدن) |

> [!warning] throttling همان queue محدود نیست
> یک queue می‌تواند یک burst را جذب کند؛ throttling تصمیم می‌گیرد **با چه سرعتی آن را تخلیه کنید**. اگر throttle کنید اما **عمق queue** را هرگز monitor نکنید، backlog بی‌نهایت رشد می‌کند — overload فقط از API به دیسک منتقل می‌شود.

## throttling در MassTransit

> [!info] دو شکل عملی
> ۱. **محدودیت prefetch / هم‌روندی** روی receive endpoint — broker حداکثر *N* پیام unacked تحویل می‌دهد، پس حداکثر *N* consumer هم‌زمان اجرا می‌شوند.
> ۲. **یک filter محدودکنندهٔ نرخ** در pipeline — تعداد ثابتی پیام در یک بازهٔ زمانی، مستقل از این‌که چند consumer وجود دارد.

```csharp
cfg.ReceiveEndpoint("order-created", e =>
{
    // شکل ۱ — هم‌روندی محدود (prefetch + concurrency limit)
    e.PrefetchCount = 16;
    e.ConcurrentMessageLimit = 8;

    // شکل ۲ — محدودکردن نرخ: یک token bucket در pipeline
    e.UseRateLimit(1000, TimeSpan.FromSeconds(1));   // ۱۰۰۰ پیام / ثانیه
    e.UseConcurrencyLimit(8);                        // حداکثر ۸ هم‌زمان

    e.ConfigureConsumer<OrderCreatedConsumer>(context);
});
```

| تنظیم | چه چیزی را bound می‌کند | اگر خیلی بالا باشد | اگر خیلی پایین باشد |
| ---- | ----- | ------------------------- | ------------------------ |
| `PrefetchCount` | پیام‌های unacked نگه‌داشته‌شده توسط client | فشار حافظه، unacked طولانی | consumerهای بیکار |
| `ConcurrentMessageLimit` | handlerهای موازی | جهش CPU، تمام‌شدن connectionهای DB | throughput پایین |
| `UseRateLimit` | پیام در پنجرهٔ زمانی | خطاهای سهمیهٔ پایین‌دست | backlog قابل‌مشاهده |

> [!tip] Prefetch ≈ هم‌روندی × latency میانگین × throughput
> یک قاعدهٔ سرانگشتی از مستندات RabbitMQ: `prefetch = concurrency × expected processing time (s)`. خیلی کوچک یعنی consumerها گرسنه می‌مانند؛ خیلی بزرگ یعنی کل queue را در حافظه buffer می‌کنید.

## کاربردها

> [!quote] از منبع
> - **APIها** — محدود به ۱۰۰ request در دقیقه به‌ازای هر client
> - **Databaseها** — کندکردن batch insertها برای اجتناب از locking و timeout
> - **Messaging systemها** — consumerهای Kafka پیام‌ها را با نرخ کنترل‌شده pull می‌کنند
> - **UI rendering** — throttling رویدادهای scroll/resize در JS برای جلوگیری از lag
> - **Background jobها** — فقط N job در ثانیه پردازش کن تا از جهش CPU جلوگیری شود

| لایه | محدودیت | چرا |
| ----- | ----- | --- |
| **API** | ۱۰۰ req/min به‌ازای هر client | انصاف بین tenantها |
| **Database** | کندکردن batch insertها | اجتناب از lock contention و timeout |
| **Messaging** | نرخ pull کنترل‌شده | نگه‌داشتن consumerها در بودجه‌شان |
| **UI** | throttling scroll/resize | بدون jank — به [[16 - Debouncing, Load Shedding and Backpressure]] هم نگاه کنید |
| **Background jobs** | N job در ثانیه | بدون جهش CPU که latency درخواست را خراب کند |

> [!success] خلاصهٔ فصل
> throttle کنید تا **چیزی که صدا زده می‌شود** محافظت شود، نه صداکننده. در MassTransit دو اهرم هستند: **prefetch/concurrency** (چه مقدار کار در جریان است) و یک **filter محدودکنندهٔ نرخ** (چه مقدار کار در هر ثانیه). همیشه آن را با یک alarm عمق queue جفت کنید.

---

**قبلی:** [[13 - MassTransit]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - Push vs Pull Model]]

#rabbitmq/flow-control/throttling


   ████████████████  → overload      █ █ █ █ █ █ █ █  → steady
   queue تخلیه می‌شود، API 503،         queue ممکن است کمی رشد کند،
   پایین‌دست timeout می‌شود            پایین‌دست سالم می‌ماند
```

