---
title: Thread چیست
lang: fa
dir: rtl
chapter: 10
section: Threadها
tags:
  - async
  - thread
  - multithreading
created: 2026-11-15
---

> [!abstract] فصل ۱۰ — Threadها
> کوتاه‌ترین تعریف کل مطالب — و همان چیزی که باقی چیزها روی آن آویزان است: <mark>یک thread کوچک‌ترین واحد اجرا درون یک برنامه است</mark>.

# ۱۰ — Thread چیست

## تعریف

> [!quote] از منبع
> <mark>«thread» به کوچک‌ترین واحد اجرا درون یک برنامه اشاره دارد.</mark>

## در مقایسه با همسایه‌هایش

| واحد | دامنه | «کوچک‌ترین واحدِ…» |
| ---- | ----- | ------------------- |
| **Process** | یک container جدای resources | *مالکیت resource* — ببینید [[02 - Process]] |
| **Thread** | یک مسیر اجرا درون یک process | **اجرا** ← همین یادداشت |
| **Goroutine** | یک task منطقی درون runtime گو | *زمان‌بندی* — ببینید [[05 - Go Scheduler]] |
| **Task** | یک وعدهٔ عملیات ناهمگام در .NET | *ترکیب / await کردن* — ببینید [[21 - Multithreading in .NET and the Task Class]] |

```text
  Process
  ┌──────────────────────────────────────────────────────────┐
  │  shared: code, heap, handles, static data                │
  │                                                          │
  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
  │  │  Thread 1    │  │  Thread 2    │  │  Thread 3    │    │
  │  │ own stack    │  │ own stack    │  │ own stack    │    │
  │  │ own PC       │  │ own PC       │  │ own PC       │    │
  │  │ own regs     │  │ own regs     │  │ own regs     │    │
  │  └──────────────┘  └──────────────┘  └──────────────┘    │
  └──────────────────────────────────────────────────────────┘
```

> [!info] چرا «کوچک‌ترین واحد **اجرا**» دقیق است
> یک thread کوچک‌ترین چیزی است که **OS scheduler می‌تواند اجرا کند**. هیچ چیز کوچک‌تری توسط OS زمان‌بندی نمی‌شود. به همین دلیل آن *بخش‌هایی* که یک thread مالک آن‌هاست — **stack**، **program counter** و **registerها** — دقیقاً محتوای اسلاید «thread anatomy» در [[12 - Process Control Block and Thread Anatomy]] است.

> [!tip] هزینه‌ای که از آن نتیجه می‌شود
> هر thread به stack خودش نیاز دارد (معمولاً **۱MB** فضای آدرس رزروشده روی .NET برای یک `Thread`). پس هزاران thread برابر *هزاران مگابایت* است — دلیلی که runtimeهای مدیریت‌شده poolها، `Task`ها و goroutineها را روی threadهای خام اضافه می‌کنند.

---

**قبلی:** [[09 - CPU-Bound Applications]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Scheduling Algorithms]]

#async/threads
