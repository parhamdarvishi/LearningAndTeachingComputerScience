---
title: Debouncing، Load Shedding و Backpressure
lang: fa
dir: rtl
chapter: 16
section: کنترل جریان
tags:
  - rabbitmq
  - debouncing
  - load-shedding
  - backpressure
  - resilience
created: 2026-12-19
---

> [!abstract] فصل ۱۶ — سه الگوی flow-control دیگر
> **Debouncing** منتظر یک مکث می‌ماند تا عمل کند. **Load shedding** کار را رها می‌کند تا سیستم زنده بماند. **Backpressure** به producer می‌گوید آهسته‌تر. همراه با throttling، کل خانواده را پوشش می‌دهند.

# ۱۶ — Debouncing، Load Shedding و Backpressure

| الگو | روی چه اثر می‌گذارد | به چه سؤالی پاسخ می‌دهد |
| ------- | ------- | ------------------- |
| **Throttling** ([[14 - Filters and Middleware - Throttling]]) | **نرخ** | *این چقدر تند می‌تواند اجرا شود؟* |
| **Debouncing** | **زمان** | *این ورودی تمام شده؟* |
| **Load shedding** | **پذیرش** | *اصلاً می‌توانیم بپذیریمش؟* |
| **Backpressure** | **بالادست** | *لطفاً کمتر تولید کن* |

## Debouncing

> [!quote] از منبع
> تضمین این‌که یک عمل فقط **پس از یک مکث در فعالیت** triggers شود، نه به‌ازای هر رویداد.
>
> **نکات کلیدی:**
> - رایج در **برنامه‌نویسی UI** (مثل جعبه‌های جست‌وجو، رویدادهای resize/scroll)
> - مفید وقتی نمی‌خواهید **ورودی‌های تکراری سریع** را پردازش کنید
> - پیش از اجرای تابع منتظر _بی‌فعالیتی_ می‌ماند
> - کمک می‌کند **فراخوانی‌های غیرضروری** کاهش یابد، به‌ویژه به APIها

```text
   رویدادها:  x x x x x          x            x x
   debounce: ──────────► action   ───► action   ──► action
              (مکث ≥ N ms)       (مکث)        (مکث)

   throttle: ─► action ─► action ─► action ...   (یکی در هر پنجره، بی‌توجه)
```

| | **Debounce** | **Throttle** |
| --- | ------------ | ------------ |
| چه وقت fire می‌کند | وقتی ورودی N ms **متوقف** شده | حداکثر یکی به‌ازای هر N ms |
| کاربرد معمول | search-as-you-type، save-after-edit | scroll handlerها، سهمیهٔ API |
| نتیجه | **یک** فراخوانی به‌ازای هر burst | **نرخ ثابت** فراخوانی |

> [!info] Debouncing در یک سیستم messaging
> همین ایده به‌صورت **تجمیع پیام** ظاهر می‌شود: به‌جای پردازش ۴۰ رویداد «قیمت عوض شد» برای یک محصول، حدود ۱ ثانیه صبر کن و آخرین state را پردازش کن. RabbitMQ debounce داخلی ندارد، پس این با یک delay queue + یک کلید «آخرین برنده است» پیاده می‌شود، یا توسط خود consumer.

> [!tip] مقادیر عملی
> جست‌وجوی UI: ۲۰۰–۴۰۰ ms. resize پنجره: ۱۰۰–۲۰۰ ms. auto-save: ۱–۲ ثانیه. هر چیزی طولانی‌تر از این برای کاربر شبیه خرابی است.

## Load shedding

> [!quote] از منبع
> **محافظت از یک سیستم زیر بار سنگین** با انداختن یا رد کردن requestها/کارهای اضافه، به‌جای تلاش برای پردازش همه.
>
> **نکات کلیدی:**
> - وقتی resourceها پر شده‌اند استفاده می‌شود
> - **افت تدریجی (graceful degradation)** را به failure کامل سیستم ترجیح می‌دهد
> - می‌تواند **بر اساس اولویت** باشد (مثلاً اول به مشتریان premium خدمت بده)
> - مثل فیوز برق عمل می‌کند — بار اضافه را قطع می‌کند تا از ذوب‌شدن جلوگیری شود
> - یک سرویس streaming ممکن است در CPU ۹۰٪، taskهای پس‌زمینهٔ کم‌اولویت را رها کند

```text
   بار ─────────────────────────────────────────────►
        │ پذیرفته │            │ shed (503 / حذف)     │
        └──────────┴────────────┴─────────────────────┘
          عادی        افت‌کرده        overload

   قیاس فیوز: قطع‌کننده می‌پرد تا خانه را نجات دهد.
```

| کلاس اولویت | زیر overload |
| -------------- | -------------- |
| requestهای premium / پولی | سرو می‌شوند |
| requestهای استاندارد | تا وقتی ظرفیت اجازه دهد سرو می‌شوند |
| jobهای دسته‌ای / پس‌زمینه | **اول shed می‌شوند** |
| retryها و replayها | به تعویق می‌افتند |

> [!warning] Shedding باید *صریح* باشد
> انداختن یک پیام بدون هیچ ردی **از‌دست‌دادن داده با اخلاق خوب** است. به یک **dead-letter queue** shed کنید ([[17 - Dead Letter Queue and DLX]]) یا یک status قابل retry برگردانید، تا کار بعداً replay شود.

> [!danger] از‌دست‌دادن پیام گاهی انتخاب درست است
> اگر یک queue **telemetry** یا **cache invalidation hint** نگه می‌دارد، انداختن قدیمی‌ترین ارزان‌تر از crash است. اگر **payment** نگه می‌دارد، shedding هرگز قابل‌قبول نیست — تصمیم به داده بستگی دارد، و باید آگاهانه گرفته شود.

## Backpressure

> [!quote] از منبع
> **هدف:** **سیگنال‌دادن به مؤلفه‌های بالادست** که وقتی سیستم پایین‌دست overload شده، تولید داده را کند کنند.
>
> **نکات کلیدی:**
> - رایج در **streaming systemها**، **message queueها** و **برنامه‌نویسی reactive**
> - جلوی رشد بی‌کنترل queueها را می‌گیرد
> - معمولاً با **پروتکل‌های flow control** پیاده می‌شود (مثلاً اندازهٔ پنجرهٔ TCP، lag مربوط به consumer در Kafka)
>
> **مثال:** در یک pipeline پردازش ویدیو، اگر encoder فقط ۵ فریم در ثانیه را هندل کند اما دوربین ۳۰ فریم در ثانیه بفرستد، encoder سیگنالی بالادست می‌فرستد تا نرخ فریم یا اندازهٔ buffer را کم کند.

```text
   camera 30 fps ──► encoder 5 fps ──► storage
                       │
                       └── سیگنال بالادست: «آهسته‌تر / buffer را کوچک‌تر کن»

   بدون backpressure:  camera 30 fps ──► queue … ──► ✗ سرریز
   با backpressure:     camera 5 fps  ──► encoder 5 fps ──► OK
```

| مکانیزم | کجا به آن برمی‌خورید |
| --------- | ----------------- |
| **TCP window size** | شبکه از قبل به‌ازای هر connection این کار را می‌کند |
| **`basic.qos` / prefetch** | flow control مبتنی بر credit در RabbitMQ |
| **Kafka consumer lag → producerهای کند** | مدل pull، consumer-محور |
| **Publisher confirmها + queueهای محدود** | broker به publisher پشت می‌کند |
| **Reactive Streams `request(n)`** | pipelineهای Rx / `IAsyncEnumerable` |

> [!info] backpressure تنها الگویی است که کار را *حفظ* می‌کند
> throttling به تأخیر می‌اندازد، load shedding دور می‌ریزد، debouncing ادغام می‌کند — backpressure تنها الگویی است که **producer** را مسئول می‌کند، پس نه چیزی از دست می‌رود و نه چیزی روی هم انبار می‌شود. به همین دلیل پاسخ ترجیحی است وقتی producer اصلاً قابل کند شدن باشد.

> [!success] خلاصهٔ فصل
> **Debounce** = منتظر سکوت بمان. **Shed** = اضافه را رد کن، آگاهانه و قابل‌مشاهده. **Backpressure** = از producer بخواه آهسته‌تر برود. با پرسیدن *چه کسی را می‌توان تغییر داد* انتخاب کنید: ورودی (debouncing)، سیاست پذیرش (shedding)، یا producer (backpressure).

---

**قبلی:** [[15 - Push vs Pull Model]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - Dead Letter Queue and DLX]]

#rabbitmq/flow-control/patterns

