---
title: Paradigmهای برنامه‌نویسی
lang: fa
dir: rtl
chapter: 2
section: پلتفرم و Paradigmها
tags:
  - csharp
  - paradigm
  - fundamentals
created: 2026-11-14
---

> [!abstract] فصل ۰۲ — پلتفرم و Paradigmها
> **راه‌های اصلی ساختاردهی یک برنامه** — و جایگاه C# در میان آن‌ها.

# ۰۲ — Paradigmهای برنامه‌نویسی

> [!quote] چرا paradigmها مهم‌اند
> paradigmها رویکردهای متفاوتی برای ساختاردهی و طراحی برنامه‌ها ارائه می‌دهند، که هر کدام بسته به دامنهٔ مسئله و نیازمندی‌ها نقاط قوت و ضعف خودشان را دارند.

## paradigmها

| Paradigm | ایدهٔ اصلی | زبان‌های معمول |
| -------- | --------- | ---------------- |
| **Procedural** | برنامه‌ها حول **تابع‌ها / procedureها** که روی داده عمل می‌کنند سازمان می‌یابند، بر اساس فراخوانی procedure. | C، Pascal |
| **Functional** | محاسبه به‌عنوان **ارزیابی توابع ریاضی** در نظر گرفته می‌شود؛ از state و دادهٔ تغییرپذیر پرهیز می‌شود. تابع‌ها شهروند درجه‌یک هستند (به‌عنوان مقدار پاس و برگردانده می‌شوند). | Haskell، Lisp، Erlang، F# |
| **Imperative** | تمرکز روی **دنبالهٔ دستورهایی است که state برنامه را تغییر می‌دهند**. شامل procedural و شی‌گرا. | C، Java (سبک imperative) |
| **Declarative** | **چه چیزی** می‌خواهید را توصیف می‌کنید، نه مراحل رسیدن به آن را. | SQL، HTML (markup) |
| **Logic** | **factها و ruleها** را تعریف می‌کنید، سپس query می‌پرسید؛ سیستم factها و رابطه‌های تازه را استنتاج می‌کند. | Prolog |
| **Event-driven** | برنامه **به رویدادها پاسخ می‌دهد** — ورودی کاربر، رویدادهای سیستمی. رایج در GUIها و سیستم‌های real-time. | JavaScript (وب)، C# (WinForms/WPF) |
| **Concurrent** | **چند task را هم‌زمان** مدیریت می‌کند، تا پردازنده‌های multi-core به‌طور کارآمد استفاده شوند. | Go، Erlang، C# (async/TPL) |
| **Parallel** | مسئله را به **taskهای کوچک‌تر که هم‌زمان اجرا می‌شوند** تقسیم می‌کند؛ معمول در high-performance computing. | C#، C++ (PLINQ، TPL) |
| **Aspect-oriented (AOP)** | OOP را با ماژول‌کردن **دغدغه‌های cross-cutting** (logging، security) در واحدهای جداگانه به نام *aspect* تکمیل می‌کند. | AspectJ، C# (IL weaving، interceptorها) |
| **Dataflow** | محاسبه به‌شکل یک **گراف جهت‌دار** مدل می‌شود: nodeها واحدهای پردازش، edgeها وابستگی داده؛ جریان داده اجرا را تعیین می‌کند. | LabVIEW، TPL Dataflow |
| **Reactive** | **جریان‌های دادهٔ async و رویدادها** را مدیریت و به آن‌ها واکنش نشان می‌دهد؛ عالی برای دادهٔ real-time و رابط کاربری. | Rx (Reactive Extensions)، C# |

> [!info] C# چند-paradigm است
> C# فقط «زبان OOP» نیست. در یک فایل می‌توانید کد imperative بنویسید، از سبک **functional** در LINQ استفاده کنید، با **object**ها مدل کنید، و **eventها**، **هم‌زمانی** و جریان‌های **reactive** را مدیریت کنید.

## چطور انتخاب کنیم

> [!tip] قاعدهٔ سرانگشتی
> paradigmی را انتخاب کنید که **مسئله** را آسان‌ترین بیان می‌کند — نه یکی که *syntax* را کوتاه‌ترین می‌کند. OOP برای مدل‌سازی دامنه، LINQ/functional برای تبدیل داده، async/concurrent برای I/O، eventها برای UI.

---

**قبلی:** [[01 - Windows Applications]] · **بعدی:** [[03 - Software Design Principles]]

#csharp/paradigm
