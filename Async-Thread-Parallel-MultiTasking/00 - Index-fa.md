---
title: Async / Thread / Parallel / MultiTasking — فهرست
lang: fa
dir: rtl
chapter: 0
section: فهرست
tags:
  - async
  - threading
  - concurrency
  - index
created: 2026-11-15
---

> [!abstract] Async / Thread / Parallel / MultiTasking — همنشینی (concurrency) از پایه
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **concurrency**: از **اینکه concurrency واقعاً چیست**، از راه زنجیرهٔ **process → thread → scheduler** در سیستم‌عامل، **Go scheduler (`G-M-P`)**، کار **I/O-bound در برابر CPU-bound**، **threadها و thread pool**، **`async` / `await`** و **خانوادهٔ `Task`**، تا **سؤال‌های کلاسیک مصاحبه** و **همگام‌سازی (synchronization)، deadlockها و `SpinLock`**.
>
> **۲۶ یادداشت** (۲۴ فصل + یک جفت ضمیمه) · دقیقاً به ترتیب مطالب اصلی · همهٔ متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. مبانی · `01 – 02`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - Concurrency]] |
| 02 | [[02 - Process]] |

## 🟦 ۲. سیستم‌عامل و Scheduling · `03 – 06`

| # | یادداشت |
| :-: | ---- |
| 03 | [[03 - Step by Step Understanding of a Process]] |
| 04 | [[04 - OS Scheduler]] |
| 05 | [[05 - Go Scheduler]] |
| 06 | [[06 - Scheduler Topics for Practice]] |

## 🟩 ۳. دسته‌بندی بار کاری · `07 – 09`

| # | یادداشت |
| :-: | ---- |
| 07 | [[07 - Parallel Processing]] |
| 08 | [[08 - IO Bound vs CPU Bound]] |
| 09 | [[09 - CPU-Bound Applications]] |

## 🟨 ۴. Threadها · `10 – 16`

| # | یادداشت |
| :-: | ---- |
| 10 | [[10 - What is a Thread]] |
| 11 | [[11 - Scheduling Algorithms]] |
| 12 | [[12 - Process Control Block and Thread Anatomy]] |
| 13 | [[13 - Foreground and Background Threads]] |
| 14 | [[14 - Starting and Stopping Threads]] |
| 15 | [[15 - Thread Priorities]] |
| 16 | [[16 - Thread-Local Variables]] |

## 🟧 ۵. ناهمگامی در C# · `17 – 20`

| # | یادداشت |
| :-: | ---- |
| 17 | [[17 - Async Await in CSharp]] |
| 18 | [[18 - Asynchronous Program Example]] |
| 19 | [[19 - Async Task and Async Task of T]] |
| 20 | [[20 - ValueTask vs Task]] |

## 🟥 ۶. Multitasking با Task · `21 – 23`

| # | یادداشت |
| :-: | ---- |
| 21 | [[21 - Multithreading in .NET and the Task Class]] |
| 22 | [[22 - Task Run Advantages and Disadvantages]] |
| 23 | [[23 - Thread Sleep vs Task Delay]] |

## ⬛ ۷. همگام‌سازی و ایمنی · `24 – 26`

| # | یادداشت |
| :-: | ---- |
| 24 | [[24 - Thread Safety and Race Conditions]] |
| 25 | [[25 - Threading Primitives Compared]] |
| 26 | [[26 - Deadlocks and SpinLock]] |

## 📎 Appendix

| # | یادداشت |
| :-: | ---- |
| — | [[27 - Style Snippet]] *(CSS اختیاری برای این پوشه)* |
| — | [[Async_Thread_Parallel_MultiTasking]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام‌های `chapter` و `section` و یک tag به شکل `#async/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای دیدن snippet اختیاری CSS (که هم به‌شکل `_css/async-thread-notes.css` و هم `.obsidian/snippets/async-thread-notes.css` عرضه شده) به [[27 - Style Snippet]] نگاه کنید که palette رنگی concurrency، headingهای کارت‌مانند و palette آرام‌تر برای code را به این پوشه اضافه می‌کند.

> [!note] سیاست ترجمه
> فایل اصلی انگلیسی و فارسی را با هم ترکیب کرده است. در این یادداشت‌ها هر جملهٔ فارسی **به انگلیسی بازنویسی** شده است — چیزی حذف نشده، فقط ترجمه شده. جایی که ترتیب جمله در منبع به‌خاطر copy/paste راست‌به‌چپ به‌هم‌ریخته بود، جمله با ترتیب صحیح انگلیسی و با حفظ معنای اصلی بازسازی شد.
>
> نسخهٔ `-fa` هر یادداشت، ترجمهٔ فارسی همان مطالب است: **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!info] مطالب مرتبط در این vault
> **[[CSharp/00 - Index|CSharp]]** — به‌ویژه *[[CSharp/31 - async await and foreach Internals|async await and foreach Internals]]*، *[[CSharp/40 - Lock, Covariance and Contravariance|Lock, Covariance and Contravariance]]* و *[[CSharp/41 - Disposable, Volatile and Async Streams|Disposable, Volatile and Async Streams]]* — و **[[Golang/20 - Concurrency, Standard Library and HTTP|Concurrency, Standard Library and HTTP]]** که سمت goroutineِ [[05 - Go Scheduler]] را پوشش می‌دهد.

#async/index
