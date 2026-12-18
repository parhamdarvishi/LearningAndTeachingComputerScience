---
title: Resilience، Service Discovery و Scaling
lang: fa
dir: rtl
chapter: 33
section: Microservices
tags:
  - architecture
  - microservices
  - sagas
  - circuit-breaker
  - service-discovery
  - scalability
  - elasticity
created: 2026-11-15
---

> [!abstract] فصل ۳۳ — Microservices
> مجموعهٔ نهایی دغدغه‌های سیستم distributed: **تراکنش‌ها و sagaها** (هرگز تراکنش را بین فراخوانی سرویس‌ها گسترش نده — به‌جایش **local transaction** را commit کن)، **fallacyهای** *«شبکه قابل اعتماد است»* و *«latency صفر است»* (**retryها**، **circuit breakerها**، **Polly**، **SLA**)، **service discovery** از طریق **DNS**، و تفاوت **scalability** و **elasticity**.

# ۳۳ — Resilience، Service Discovery و Scaling

## تراکنش و Saga

> [!important] تراکنش‌ها باید ایزوله باشند
> تراکنش‌ها باید **ایزوله** باشند — اما بین سرویس‌ها نمی‌توانید یک تراکنش ACID واحد داشته باشید.

> [!warning] توصیه
> **تا جای ممکن از تراکنش بین تراکنش‌هایتان پرهیز کنید.** اگر مجبور شدید این کار را بکنید، **به granularity خود فکر کنید** (دانه‌بندی مرزهای سرویس‌های شما).

> [!info] قاعدهٔ saga
> در یک **saga**، **هر طرف local transaction خودش را commit می‌کند**.

```text
   Order saga (each step = local transaction)
   ──────────────────────────────────────────
   1. Order    ── create order       ✔ committed
   2. Payment  ── charge card        ✔ committed
   3. Stock    ── reserve items      ✘ failed
                 └── compensation: refund payment  (reverse 2)
                 └── compensation: cancel order    (reverse 1)
```

| مفهوم | معنا |
| ------- | ------- |
| **Local transaction** | یک سرویس، یک پایگاه داده، ACID |
| **Saga** | دنباله‌ای از local transactionها + اقدام‌های **compensating** |
| **Granularity** | سرویس‌های بزرگ‌تر = گام‌های بین‌سرویسی کمتر |

> [!tip] Saga + choreography یا orchestration
> یک saga می‌تواند **orchestrated** باشد (یک saga orchestrator مالک گام‌هاست) یا **choreographed** (eventها گام‌ها را هدایت می‌کنند) → [[32 - Orchestration vs Choreography]].

## Fallacy: The Network is Reliable

> [!danger] Fallacy: The Network is Reliable!
> در ساده‌ترین حالت می‌خواهیم یک ارتباط **REST** بین دو سرویس داشته باشیم.

| Pattern | مسئله‌ای که حل می‌کند |
| ------- | ----------------- |
| **Retry** | *اگر سرویس صرفاً پایین باشد چه؟* عملیات را دوباره تلاش کن. |
| **Circuit Breaker** | *اگر سرویس پایین باشد و نباید مدام منتظر بمانیم چه؟* صدا زدنش را متوقف کن. |
| **SLA** | بودجهٔ **X ثانیه** برای پاسخ داریم — و باید حفظش کنیم. |

> [!example] با Polly
> **Retry** و **Circuit Breaker** در .NET با پکیج **Polly** پیاده‌سازی می‌شوند — retry policy، circuit-breaker policy و timeout policy که در یک pipeline ترکیب می‌شوند.

## Circuit Breaker Pattern States

```text
        ┌──────────┐   failures exceed threshold   ┌───────────┐
        │  CLOSED  │ ─────────────────────────────►│   OPEN    │
        │ (normal) │                               │ (fast-fail)│
        └────▲─────┘                               └─────┬─────┘
             │ success                                   │ after timeout
        ┌────┴───────┐   trial call fails          ┌─────▼─────┐
        │ HALF-OPEN  │◄────────────────────────────│           │
        │ (probe)    │─────────────► OPEN          └───────────┘
        └────────────┘   trial call succeeds
              │
              └────────────► CLOSED
```

| حالت | رفتار |
| ----- | --------- |
| **Closed** | فراخوانی‌ها عادی جاری‌اند؛ خطاها شمرده می‌شوند. |
| **Open** | فراخوانی‌ها **فوراً** fail می‌شوند — بدون انتظار، منابع حفظ می‌شوند. |
| **Half-open** | یک فراخوانی آزمایشی تصمیم می‌گیرد: بازگشت به *closed* یا بازگشت به *open*. |

## Fallacy: Latency is zero

> [!danger] Fallacy: Latency is zero
> آیا واقعاً همین‌طور است؟ وقتی یک service call داریم، **مدتی می‌گذرد** — و وقتی **دو سرویس** درگیرند، آیا آن زمان را می‌دانیم؟
>
> آیا **دانستن** آن فایده دارد؟ **بله** — چون در یک **زنجیره** از فراخوانی‌ها، دانستنش خیلی مهم است.

> [!example] چرا میانگین گمراه می‌کند
> اگر `A → B → C` و هر فراخوانی به‌طور میانگین ۱۰۰ms طول بکشد، زنجیره برای کاربر میانه ~۲۰۰ms هزینه دارد — اما **p95** می‌تواند ۱ ثانیه باشد. SLA کاربر نهایی باید روی **کل زنجیره** محاسبه شود، نه هر hop.

## Service Discovery چیست؟

> [!important] تعریف
> Service discovery یعنی سرویس چطور **IP address و port جاری** سرویس دیگری را در یک **محیط dynamic سمت سرور** پیدا می‌کند.

```text
   Service ──► DNS / registry ──► name → current IP:port ──► endpoint
              (like a database record: domain name + IP)
```

> [!info] تشبیه از منبع
> مثل یک **پایگاه داده** است که در آن **رکوردی از نام دامنه و IP** داریم — و به یک **سرور** می‌رسیم. در محیط dynamic، instance پشت آن نام مدام عوض می‌شود، پس lookup هم باید dynamic باشد.

## Scalability در برابر Elasticity

| | **Scalability** | **Elasticity** |
| --- | --------------- | -------------- |
| معنا | ظرفیت می‌تواند با بار **رشد** کند | ظرفیت با بار **به‌طور خودکار رشد و کوچک می‌شود** |
| جهت | یک‌طرفه، بلندمدت | دوطرفه، نزدیک به زمان واقعی |
| هزینه | برای پیک می‌پردازید | برای استفادهٔ واقعی می‌پردازید |

> [!note] یادداشت پایانی
> این یادداشت مطالب را تمام می‌کند. هر چیزی که پیش از آن بود — سبک‌ها، characteristics، decisions، طراحی microservice — وجود دارد تا این مکانیزم‌های distributed (sagaها، circuit breakerها، discovery، elasticity) **آگاهانه انتخاب شوند**، نه از یک قالب کپی شوند.

---

**قبلی:** [[32 - Orchestration vs Choreography]] · **فهرست:** [[00 - Index]]

#architecture/distributed
