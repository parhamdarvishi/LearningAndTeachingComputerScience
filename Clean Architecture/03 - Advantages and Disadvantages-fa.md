---
title: مزایا و معایب
lang: fa
dir: rtl
chapter: 3
section: مبانی
tags:
  - clean-architecture
  - trade-offs
  - maintainability
  - testability
created: 2026-11-14
---

> [!abstract] فصل ۳ — مبانی
> چه چیزی **به دست می‌آورید** — maintainability، patternها، DI، modularity، testability — و چه چیزی **می‌پردازید** — abstraction و indirection، سربار DI، پیچیدگی، و توکن‌های AI.

# ۳ — مزایا و معایب

## مزایا

> [!success] Clean Architecture چه چیزی به شما می‌دهد
> - کد با **جداسازی مسائل (separation of concerns)** در طول زمان **قابل نگهداری و قابل توسعه** می‌ماند.
> - **تشویق می‌کند به استفاده از**
>   - **Design patternها**
>   - **Dependency injection**
>   - **Inversion of control**
> - **Modularity**
> - **Testability**

## معایب

> [!danger] Clean Architecture چه هزینه‌ای دارد
> - **افزایش abstraction و indirection**
> - **سربار dependency injection**
> - **افزایش پیچیدگی**
> - **توکن‌های AI** — آیتم *«AI tokens»* منبع: فایل‌های بیشتر، لایه‌های بیشتر و boilerplate بیشتر یعنی context بیشتر برای خواندن توسط انسان و توکن بیشتر برای مصرف مدل.

## جدول trade-off

| جنبه | ✅ مزیت | ⚠️ بهایی که می‌پردازید | نشانهٔ معمول |
| ------ | ----------- | -------------------- | --------------- |
| **Separation of concerns** | هر لایه یک دلیل تغییر دارد | پروژه‌ها و فایل‌های بیشتر | یک قابلیت کوچک به ۴ پروژه دست می‌زند |
| **Design patternها** | راه‌حل‌های شناخته‌شده و قابل تست | patternهایی که به‌خاطر خودشان استفاده می‌شوند | یک interface با یک implementation و بدون test double |
| **Dependency injection** | coupling شل، اجزای قابل جایگزینی | سربار composition root | `Program.cs` به یک دیوار ثبت (registration) تبدیل می‌شود |
| **Inversion of control** | هسته portها را تعریف می‌کند | indirection هنگام خواندن کد | *«Ctrl-click»* از سه interface می‌پرد |
| **Modularity** | مرزهای زمان compile | ارجاع‌های پروژهٔ بیشتر برای نگهداری | مرز همان لحظه‌ای که یک `using` اضافه شود نشت می‌کند |
| **Testability** | تست‌های Domain بدون پایگاه داده | setup تست برای لایه‌های بیرونی | fixture برای قوانین business محض |
| **توکن‌های AI / context** | — | سطح بزرگ‌تر codebase | فایل‌های بیشتر برای خواندن قبل از دست‌زدن به یک قاعده |

> [!warning] چه وقت هزینه‌ها برنده می‌شوند
> اگر application یک **CRUD API** کوچک بدون قوانین business واقعی است، Clean Architecture **تشریفات بدون محافظت** اضافه می‌کند. ارزش آن با **مقدار و طول عمر قوانین business** رشد می‌کند — نه با اندازهٔ codebase.

> [!tip] قاعدهٔ سرانگشتی
> اول **جهت وابستگی** و **لایهٔ Domain** را بردارید. لایه‌هایی را اضافه کنید که هزینه‌شان را جبران می‌کنند: `Contracts` وقتی مصرف‌کنندهٔ دیگری ظاهر می‌شود ([[13 - Application Contracts]])، یک adapter `Infrastructure` وقتی یک فناوری باید قابل جایگزینی باشد ([[14 - Infrastructure Layer]]).

> [!info] بعدی
> قاعده‌ای که کل ماجرا را کار می‌اندازد: [[04 - The Dependency Rule]].

---

**قبلی:** [[02 - The Four Layers]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - The Dependency Rule]]

#clean-architecture/trade-offs
