---
title: Circuit Breaker
lang: fa
dir: rtl
chapter: 7
section: Resilience Patternها
tags:
  - microservices
  - resilience
  - patterns
created: 2026-11-15
---

> [!abstract] فصل ۰۷ — Resilience Patternها
> وقتی یک dependency در حال شکست است، گران‌ترین کاری که می‌توانید بکنید **این است که مدام از آن بپرسید**. Circuit breaker یک call محکوم به شکست را به یک شکست فوری تبدیل می‌کند، و به dependency فرصت بازیابی می‌دهد.

# ۰۷ — Circuit Breaker

## ایده

> [!info] Circuit breaker (به‌معنی تحت‌اللفظی «قطع‌کنندهٔ مدار»)
> یک **circuit breaker** callها به یک dependency remote را wrap می‌کند و نتیجه‌شان را پایش می‌کند. اگر نرخ خرابی از یک آستانه عبور کند، breaker **باز می‌شود**: callهای بعدی **بلافاصله** شکست می‌خورند، بدون دست‌زدن به dependency. بعد از یک دورهٔ خنک‌شدن، **نیم‌باز** می‌شود، چند call آزمایشی را عبور می‌دهد، و اگر موفق بودند دوباره **بسته** می‌شود.

سه حالت، کل pattern هستند:

```text
              failures exceed threshold
     ┌─────────────┐ ───────────────────────────► ┌─────────────┐
     │   CLOSED    │                              │    OPEN     │
     │ (calls pass)│ ◄─── trial calls succeed ──┐ │ (fail fast) │
     └─────────────┘                             │ └─────────────┘
                                                  │        │ cool-down elapsed
                                                  │        ▼
                                             ┌──────────────────┐
                                             │    HALF-OPEN     │
                                             │ (a few trials)   │
                                             └──────────────────┘
```

| حالت | چه بر سر callها می‌آید | چه کاری می‌کنید |
| ----- | --------------------- | ------------------ |
| **Closed** | callها عادی عبور می‌کنند؛ نتیجه‌ها **شمرده** می‌شوند | عملیات عادی، جمع‌آوری آمار |
| **Open** | callها **بلافاصله شکست می‌خورند** بدون هیچ hop شبکه‌ای | محافظت از threadهای خودتان در برابر dependencyای که می‌دانید خراب است |
| **Half-open** | **تعداد محدودی call آزمایشی** اجازه داده می‌شود | آزمودن اینکه dependency بازیابی شده یا نه |

## State transitionها

> [!important] Circuit Breaker State Transitions
> - **Closed → Open** — نرخ خرابی (یا نرخ call کند) در یک پنجره از آستانهٔ پیکربندی‌شده عبور می‌کند.
> - **Open → Half-open** — بازهٔ انتظار / خنک‌شدن منقضی شده است.
> - **Half-open → Closed** — همهٔ callهای آزمایشی مجاز موفق می‌شوند.
> - **Half-open → Open** — هر call آزمایشی شکست می‌خورد؛ تایمر از نو شروع می‌شود.

## چرا ارزش پیچیدگی‌اش را دارد

| بدون breaker | با breaker |
| ----------------- | -------------- |
| هر request کل timeout را می‌پردازد | requestها در حال open در میکروثانیه شکست می‌خورند |
| threadها و اتصال‌ها روی dependency مرده انباشته می‌شوند | منابع شما برای مسیرهای سالم آزاد می‌مانند |
| dependency در حین بازیابی‌اش کوبیده می‌شود | dependency فضای تنفس برای restart می‌گیرد |
| خرابی به callerهای شما پخش می‌شود (ببینید [[11 - Fail Fast]]) | خرابی به یک قابلیت مهار می‌شود |

> [!tip] یک fallback باید چه باشد
> باز کردن breaker فقط نیمی از پاسخ است — caller به یک **fallback** نیاز دارد: یک مقدار cache‌شده، یک پیش‌فرض، یک پاسخ degraded، یا یک خطای صادقانه. breakerی که fallback ندارد فقط *نحوهٔ* شکست‌خوردن request را عوض می‌کند.

> [!warning] اشتباهات رایج پیکربندی
> - **آستانه بیش از حد پایین** — یک افت گذرای واحد مدار را باز می‌کند و outageی می‌سازد که خودتان ایجاد کرده‌اید.
> - **خنک‌شدن بیش از حد کوتاه** — dependency وقتی هنوز boot می‌شود دوباره کوبیده می‌شود.
> - **breakerهای per-node روی یک dependency مشترک** — ده instance هر کدام به آمار خرابی خودش نیاز دارد پیش از آنکه یکی‌شان باز شود؛ در عمل ممکن است به محافظت سمت سرور هم نیاز داشته باشید، مثل rate limitهای [[06 - Bulkhead Pattern]].

> [!example] در .NET
> در ASP.NET Core این با **Polly** پیاده‌سازی می‌شود (`AddResiliencePipeline`، `CircuitBreakerStrategyOptions`)، معمولاً همراه با strategyهای retry و timeout — ببینید [[12 - Web API Service Concerns]].

---

**قبلی:** [[06 - Bulkhead Pattern]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Sidecar Pattern]]

#microservices/resilience
