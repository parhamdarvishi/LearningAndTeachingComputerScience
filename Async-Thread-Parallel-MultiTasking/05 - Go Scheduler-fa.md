---
title: Go Scheduler
lang: fa
dir: rtl
chapter: 5
section: سیستم‌عامل و Scheduling
tags:
  - async
  - scheduler
  - golang
  - goroutine
created: 2026-11-15
---

> [!abstract] فصل ۰۵ — سیستم‌عامل و Scheduling
> Go به threadهای *بیشتر* نیاز ندارد — یک **scheduler بین application و OS** اضافه می‌کند. این یادداشت مدل **G-M-P** و تندترین جملهٔ کل مطالب را معرفی می‌کند: <mark>یک goroutine یک‌به‌یک با یک thread نیست</mark>.

# ۰۵ — Go Scheduler

## نکتهٔ کلیدی

> [!quote] از منبع — ترجمه از فارسی
> **نکته:** یک **goroutine** در Go **معادل** یک **thread** **نیست**. یک **scheduler** — که **OS** فراهم می‌کند — **بین** **application** و OS نشسته است.

> [!info] تصویرهای منبع
> منبع دو اسکرین‌شات را جاسازی کرده: یکی با برچسب **OS / Application** و یکی با برچسب **Go**. با هم همان جملهٔ بالا را می‌گویند — runtime گو لایهٔ scheduling خودش را *داخل* application وارد می‌کند، پس OS فقط تعداد کمی thread (M) می‌بیند، نه هزاران goroutine (G).

## G-M-P

> [!quote] از منبع
> - **G** = **Goroutine**
> - **M** = **Machine / OS Thread**
> - **P** = **Processor**

| نماد | نام | در عمل چیست |
| ------ | ---- | ---------------------- |
| **G** | Goroutine | یک واحد کار کوچک با stack خودش (از حدود ۲KB شروع می‌شود و رشد می‌کند) |
| **M** | Machine / OS thread | یک thread واقعی که OS زمان‌بندی می‌کند |
| **P** | Processor | یک context زمان‌بندی — مجوزی برای اجرای کد Go؛ به تعداد `GOMAXPROCS` |

```text
                  Go Scheduler  (inside the runtime)

        ┌── P0 ──┐     ┌── P1 ──┐     ┌── P2 ──┐     ┌── P3 ──┐
        │ local  │     │ local  │     │ local  │     │ local  │
        │ runq G │     │ runq G │     │ runq G │     │ runq G │
        └───┬────┘     └───┬────┘     └───┬────┘     └───┬────┘
            │              │              │              │
            ▼              ▼              ▼              ▼
        ┌── M0 ──┐     ┌── M1 ──┐     ┌── M2 ──┐     ┌── M3 ──┐
        │ OS th. │     │ OS th. │     │ OS th. │     │ OS th. │
        └───┬────┘     └───┬────┘     └───┬────┘     └───┬────┘
            ▼              ▼              ▼              ▼
        ┌── C0 ──┐     ┌── C1 ──┐     ┌── C2 ──┐     ┌── C3 ──┐
        │  core  │     │  core  │     │  core  │     │  core  │
        └────────┘     └────────┘     └────────┘     └────────┘

   many G  ──►  one M  (multiplexing)  ──►  one core at a time
```

> [!tip] سه قاعدهٔ سرانگشتی برای G-M-P
> - **G** ارزان است — می‌توانید صدها هزار از آن داشته باشید.
> - **M** گران است — OS محدود می‌کند که چند تا بخواهید.
> - **P** همان *درجهٔ concurrency* است — `GOMAXPROCS` به‌طور پیش‌فرض به تعداد coreهاست، پس حداکثر *P* goroutine در هر لحظه کد Go اجرا می‌کنند.

## Concurrency در برابر parallelism

> [!quote] از منبع — ترجمه از فارسی
> - این همان مدل معروف **G-M-P** است.
> - **Concurrency** = مدیریت چند task به‌شکل درهم‌تنیده / هم‌پوشان.
> - **Parallelism** = اجرای واقعی چند task در همان لحظه، روی چند processor.

> [!warning] جمله‌ای که مردم اشتباه می‌گویند
> **Goroutineها به‌خودی‌خود هیچ‌چیز را parallel نمی‌کنند.** آن‌ها *ساختار برنامه* را concurrent می‌کنند. parallelism واقعی به بیش از یک **P** *و* بیش از یک **core** نیاز دارد — وگرنه goroutineها فقط به‌نوبت اجرا می‌شوند.

> [!info] مطالب مرتبط در این vault
> سمت Go این موضوع با جزئیات بیشتر در [[Golang/20 - Concurrency, Standard Library and HTTP|Concurrency, Standard Library and HTTP]] پوشش داده شده. یادداشت بعد فهرست می‌کند که کدام بخش‌های داخلی scheduler ارزش مطالعه به‌عنوان تمرین را دارند: [[06 - Scheduler Topics for Practice]].

---

**قبلی:** [[04 - OS Scheduler]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Scheduler Topics for Practice]]

#async/os
