---
title: Fail Fast
lang: fa
dir: rtl
chapter: 11
section: پایداری سیستم
tags:
  - microservices
  - stability
  - resilience
created: 2026-11-15
---

> [!abstract] فصل ۱۱ — پایداری سیستم
> وقتی سیستم کند پاسخ می‌دهد، **منابع صف می‌کشند**. وقتی **فوراً** شکست می‌خورد، منابع آزاد می‌مانند. Fail fast یک UX بی‌ادب نیست — مکانیزمی است که جلوی تبدیل یک مشکل محلی به یک **cascading failure** را می‌گیرد.

# ۱۱ — Fail Fast

## وقتی سیستم کند پاسخ می‌دهد

> [!danger] واکنش زنجیره‌ای یک پاسخ کند
> - **threadها اشغال می‌شوند** — هر request روی یک worker thread می‌نشیند.
> - **connection pool پر می‌شود** — اتصال‌ها نگه داشته می‌شوند به‌جای اینکه برگردند.
> - **queueها بلند می‌شوند** — کار در انتظار سریع‌تر از تخلیه انباشته می‌شود.
> - **timeoutها رخ می‌دهند** — و client retry می‌کند و بار بیشتری می‌آورد.
> - **سیستم‌های دیگر هم تحت فشار می‌روند** — درد شما می‌شود ترافیک آن‌ها.

این دقیقاً همان چیزی است که یک dependency کند را به یک **Cascading Failure** تبدیل می‌کند.

## اما اگر fail fast کنید

> [!success] زنجیرهٔ معکوس
> - **منابع آزاد می‌مانند** — request در میکروثانیه رد می‌شود.
> - **سیستم ظرفیتش را برای کاری که *می‌تواند* بکند نگه می‌دارد**.
> - **فشار منتشر نمی‌شود** — سلامت callerهای شما حفظ می‌شود.
> - خطا در **حالی که هنوز برای واکنش مفید است** به caller می‌رسد.

```text
   Slow response (waits)                      Fail fast (rejects)
   ─────────────────────                      ───────────────────
   Request ──► [wait 30s] ──► timeout          Request ──► ✖ 5ms
   Request ──► [wait 30s] ──► timeout          Request ──► ✔ served
   Request ──► [queue grows] ──► ✖            Request ──► ✔ served
        threads, connections and queues          capacity preserved
        are consumed by work that will fail
```

## چطور fail fast کنیم

| مکانیزم | چه می‌کند |
| --------- | ------------ |
| **Timeoutها** | زمان انتظار یک caller را سقف بزنید؛ هرگز به پیش‌فرض تکیه نکنید |
| **Circuit breaker** | صدا زدن dependencyای که از قبل در حال شکست است را متوقف کنید → [[07 - Circuit Breaker]] |
| **Bulkheadها** | نگذارید مسیر خراب کل pool را بخورد → [[06 - Bulkhead Pattern]] |
| **Validation در edge** | ورودی بد را رد کنید پیش از آنکه به هر چیز گرانی برسد |
| **Health checkها** | به load balancer اجازه دهید یک instance ناسالم را از چرخه خارج کند → [[12 - Web API Service Concerns]] |
| **Queueهای کران‌دار** | به‌جای رشد بی‌حد، رد کنید → [[10 - Steady State]] |

> [!important] Fail fast ≠ fail silently
> یک شکست سریع باید **قابل مشاهده** باشد: یک status واضح، یک خط log، یک metric و یک alert. شکست‌خوردن در ۵ میلی‌ثانیه بدون هیچ شاهدی بدتر از شکست‌خوردن در ۳۰ ثانیه با یک trace است — ظرفیت‌تان را نگه داشته‌اید و تشخیص‌تان را از دست داده‌اید.

> [!tip] timeout را کجا بگذارید
> **کوتاه‌ترین timeout را در نزدیک‌ترین hop بگذارید** و بگذارید هر لایه بودجه‌ای کمی بلندتر از لایهٔ زیرینش داشته باشد. callerی که timeoutش از caller بالایی بلندتر است هرگز فرصت استفاده از آن را پیدا نمی‌کند.

---

**قبلی:** [[10 - Steady State]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Web API Service Concerns]]

#microservices/stability
