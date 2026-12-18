---
title: Process Control Block و آناتومی Thread
lang: fa
dir: rtl
chapter: 12
section: Threadها
tags:
  - async
  - process
  - thread
  - operating-system
created: 2026-11-15
---

> [!abstract] فصل ۱۲ — Threadها
> هر process یک **main thread** دارد، و کنار آن یک **GC thread** و یک **finalization thread** هم وارد می‌شوند. این یادداشت همچنین **چهار چیزی که هر thread مالک آن است** را فهرست می‌کند.

# ۱۲ — Process Control Block و آناتومی Thread

## اسلاید به انگلیسی

> [!quote] از منبع — ترجمه از فارسی
> برای درک این موضوع باید بدانیم که **هر برنامه یک فایل قابل اجرا (executable) است**. در هر process یک **main thread** داریم، و کنار آن یک **GC thread** و یک **finalization thread** هم به همراه **processor** وارد می‌شوند.
>
> **برنامهٔ در حال اجرا process نامیده می‌شود، و thread واحد پایهٔ اجراست.**

> [!info] خواندن ترتیب منبع به‌شکل درست
> خط فارسی در منبع به‌خاطر copy/paste راست‌به‌چپ به‌هم‌ریخته است. با ترتیب درست، دو گزاره دارد:
> ۱. **هر برنامه یک فایل executable است**؛ وقتی اجرا می‌شود به یک **process** تبدیل می‌شود، و هر process یک **main thread** دارد.
> ۲. کنار آن main thread، **GC thread** و **finalization thread** به همراه **processor** وارد می‌شوند.
>
> جملهٔ انگلیسی که عیناً در منبع مانده — *«برنامهٔ در حال اجرا process نامیده می‌شود و thread واحد پایهٔ اجراست.»* — همان ایدهٔ [[02 - Process]] و [[10 - What is a Thread]] است.

## threadهایی که در .NET مجانی به دست می‌آورید

| Thread | نقش |
| ------ | ---- |
| **Main thread** | `Main` را اجرا می‌کند؛ کد شما از آنجا شروع می‌شود |
| **GC thread** | garbage collector را اجرا می‌کند — یک thread *background* در .NET Server GC |
| **Finalization thread** | بدنه‌های `~Finalizer()` را برای objectهای درون finalization queue اجرا می‌کند |

> [!warning] چرا GC thread برای concurrency مهم است
> یک فراخوانی **blocking** روی main thread نمی‌تواند GC را متوقف کند، اما *می‌تواند* finalization thread را از اجرای finalizerها بازدارد، و قطعاً continuationهای async شما را از ادامه‌دادن بازمی‌دارد. همین دلیل عملی پرهیز از `Thread.Sleep` و `.Result` است — ببینید [[23 - Thread Sleep vs Task Delay]].

## آناتومی یک thread

> [!quote] از منبع — ترجمه از فارسی
> **هر thread شامل:**
> - Thread id
> - Program counter
> - Register set
> - Stack

| بخش | چه چیزی نگه می‌دارد | چرا باید per-thread باشد |
| ---- | ------------- | ------------------------- |
| **Thread id** | شناسهٔ kernel | scheduler با همین به threadها اشاره می‌کند |
| **Program counter** | آدرس دستور بعدی | دو thread در جاهای متفاوت کد هستند |
| **Register set** | registerهای CPU (شامل flagها، stack pointer) | آن‌ها *همان* وضعیت ماشین‌اند |
| **Stack** | متغیرهای محلی، پارامترها، آدرس‌های برگشت | یک stack برای هر مسیر اجرا |

```text
  Thread
  ┌──────────────────────────────────────────┐
  │  Thread id        : 0x1A2B               │
  │  Program counter  : 0x7FF6_0100          │  ← where to execute next
  │  Registers        : RAX RBX RCX … RSP    │  ← the machine state
  │  Stack            : ┌───────────────┐    │
  │                     │ main() frame  │    │
  │                     │ DoWork() frame│    │
  │                     └───────────────┘    │
  └──────────────────────────────────────────┘
        this whole block is the thread's CONTEXT
        — saved and restored on every context switch ([[04 - OS Scheduler]])
```

> [!tip] پل به async
> وقتی یک thread pre-empt می‌شود، OS **دقیقاً همین بلوک** را ذخیره می‌کند — id، PC، registerها، stack pointer — تا بعداً بتواند ادامه دهد. `async` / `await` چیزی مشابه را *در user space* انجام می‌دهد: وضعیت state machine را ذخیره می‌کند و **thread** را به pool برمی‌گرداند — ببینید [[17 - Async Await in CSharp]].

---

**قبلی:** [[11 - Scheduling Algorithms]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - Foreground and Background Threads]]

#async/threads
