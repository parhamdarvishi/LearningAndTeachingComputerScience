---
title: Programming Paradigmها
lang: fa
dir: rtl
chapter: 10
section: مبانی زبان
tags:
  - golang
  - go
  - paradigm
  - fundamentals
created: 2026-11-15
---

> [!abstract] فصل ۱۰ — مبانی زبان
> paradigmها **رویکردهای متفاوتی به ساختاردهی و طراحی برنامه‌ها** هستند، هر کدام با نقاط قوت و ضعف خودشان بسته به دامنهٔ مسئله و نیازمندی‌ها. این یادداشت موارد اصلی را فهرست می‌کند و سپس **Go** را میان آن‌ها می‌نشاند.

# ۱۰ — Programming Paradigmها

## paradigmها

> [!quote] از منبع
> این paradigmها رویکردهای متفاوتی به ساختاردهی و طراحی برنامه‌ها ارائه می‌دهند، هر کدام با نقاط قوت و ضعف خودشان بسته به دامنهٔ مسئله و نیازمندی‌ها.

| Paradigm | ایدهٔ اصلی | زبان‌های معمول |
| -------- | --------- | ---------------- |
| **Procedural** | برنامه‌ها حول **functionها / procedureها** سازمان می‌یابند که روی داده عمل می‌کنند، بر پایهٔ **procedure callها** که در آن functionها برای انجام کارهای خاص تعریف می‌شوند. | C، Pascal |
| **Functional** | محاسبه را **ارزیابی functionهای ریاضی** می‌بیند؛ از تغییر state و دادهٔ قابل‌تغییر پرهیز می‌کند. functionها **شهروندان درجه‌یک** هستند — قابل‌ارسال به‌عنوان آرگومان، قابل‌بازگشت به‌عنوان مقدار. | Haskell، Lisp، Erlang |
| **Imperative** | تمرکز بر **توالی دستورهایی که state برنامه را تغییر می‌دهند**. شامل هم procedural و هم object-oriented. | C، Java (سبک imperative) |
| **Declarative** | **رفتار مطلوب** را بیان می‌کند بدون مشخص کردن صریح گام‌های رسیدن به آن. | SQL، HTML (markup) |
| **Logic** | مجموعه‌ای از **factها و ruleها** را تعریف می‌کند، سپس **query** می‌پرسد تا سامانه واقعیت‌ها یا رابطه‌های تازه را استنتاج کند. | Prolog |
| **Event-Driven** | برنامه‌ها برای **واکنش به eventها** طراحی می‌شوند — ورودی کاربر یا eventهای سامانه. رایج در GUIها و سامانه‌های real-time. | JavaScript (web) |
| **Concurrent** | **چند task را هم‌زمان** مدیریت می‌کند، اجازه می‌دهد برنامه‌ها از پردازنده‌های multi-core به‌خوبی استفاده کنند و taskها را موازی انجام دهند. | Go، Erlang |
| **Parallel** | مسئله را به **taskهای کوچک‌تر که هم‌زمان روی چند پردازنده / core اجرا می‌شوند** تقسیم می‌کند. معمول high-performance computing. | C++، Go (با goroutineها) |
| **Aspect-Oriented (AOP)** | OOP را با ماژولار کردن **cross-cutting concernها** (logging، امنیت) به واحدهای جدا به نام **«aspect»** تکمیل می‌کند — جداسازی بهتر دغدغه‌ها. | AspectJ |
| **Dataflow** | محاسبه به‌شکل یک **گراف جهت‌دار** مدل می‌شود: nodeها واحدهای پردازشی، یال‌ها وابستگی‌های داده. **جریان داده** اجرا را تعیین می‌کند. | LabVIEW |
| **Reactive** | **جریان‌ها و eventهای دادهٔ ناهم‌گام** را مدیریت و به آن واکنش نشان می‌دهد؛ مفید برای دادهٔ real-time، UIها و اپ‌های streaming. | Rx |

## Go کجا می‌ایستد

> [!quote] پشتیبانی Go از paradigmها (جدول منبع)
>
> | Paradigm | Go |
> | -------- | -- |
> | **Imperative** | ✅ بله — paradigm اصلی |
> | **Procedural** | ✅ بله |
> | **Concurrent** | ✅ بله — **بسیار قوی** |
> | **Object-Oriented** | ⚠️ پشتیبانی **به سبک خودش** (بدون class، بدون inheritance) |
> | **Functional** | ⚠️ پشتیبانی **محدود** (functionها به‌عنوان مقدار، closureها — بدون map/filter در خود زبان) |

```text
        Imperative  ─────────────►  the base paradigm
             │
    ┌────────┼─────────┬──────────────┐
    ▼        ▼         ▼              ▼
Procedural Concurrent  OOP        Functional
 (funcs)   (goroutines) (own style) (limited)
```

> [!info] چرا «concurrent» بسیار قوی علامت خورده
> concurrency در Go یک کتابخانه نیست — بخشی از زبان است: `go f()`، `chan T`، `select`، `sync`. مقایسه کنید با C، که در آن concurrency یعنی pthread یا یک کتابخانهٔ مخصوص platform.

> [!warning] OOP در Go «به سبک خودش» است
> Go **methodها، interfaceها و embedding** را دارد، اما **class و inheritance ندارد**. طراحی‌هایی که بر سلسله‌مراتب عمیق class تکیه دارند ضعیف ترجمه می‌شوند؛ طراحی‌های مبتنی بر composition مستقیم ترجمه می‌شوند. ببینید [[23 - OOP in Go vs CSharp]].

> [!tip] خواندن عملی
> به‌طور پیش‌فرض کد **imperative و procedural** بنویسید، جایی که کمک می‌کند با **struct + interface** مدل کنید، برای concurrency از **goroutine و channel** استفاده کنید، و ایده‌های **functional** (functionهای مرتبه‌بالا، helperهای خالص) را جایی که تبدیل داده را ساده می‌کنند قرض بگیرید.

---

**قبلی:** [[09 - Go Characteristics]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Software Design Principles]]

#go/foundations/paradigms
