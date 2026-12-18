---
title: Parallel Processing
lang: fa
dir: rtl
chapter: 7
section: دسته‌بندی بار کاری
tags:
  - async
  - parallelism
  - concurrency
created: 2026-11-15
---

> [!abstract] فصل ۰۷ — دسته‌بندی بار کاری
> **Parallel processing** همان concurrency با یک هدف است: <mark>یک کار بزرگ را بردار، تقسیمش کن، قطعات را هم‌زمان اجرا کن</mark> — و مثل multithreading، با threadها پیاده‌سازی می‌شود.

# ۰۷ — Parallel Processing

## تعریف

> [!quote] از منبع
> **Parallel Processing (برنامه‌نویسی)** — انجام کار زیاد با تقسیم آن بین چند thread که هم‌زمان اجرا می‌شوند. Parallel processing از multithreading استفاده می‌کند.

## دو ایده کنار هم

| | **Concurrency** | **Parallelism** |
| --- | --- | --- |
| به چه سؤالی پاسخ می‌دهد | «چطور با کارهای بسیاری در یک زمان *سروکار داشته باشم*؟» | «چطور این کار بزرگ را *سریع‌تر تمام کنم*؟» |
| ساختار | taskهای مستقل بسیار، درهم‌تنیده | یک کار، **تقسیم‌شده** به قطعات |
| به چند core نیاز دارد؟ | نه | **بله** — وگرنه فقط time slicing است |
| ابزار معمول .NET | `async` / `await` | `Parallel.For`، PLINQ، `Task.Run` + `Task.WhenAll` |
| فصل منبع | [[01 - Concurrency]] | همین یادداشت |

```text
   Concurrency (interleaved)              Parallelism (divided)

   time ───────────────────►              time ───────────────────►
   T1 ████░░░░████░░░░████                job ████████████████████
   T2 ░░░░████░░░░████░░░░                    ├── chunk A ──┐
   T3 ░░░░░░░░████░░░░████                    ├── chunk B ──┤ run at
                                              └── chunk C ──┘ the same
   one core is enough                         instant, on 3 cores
```

> [!info] «تقسیم کردن» تمام ترفند است
> Parallel processing فقط وقتی ارزش دارد که کار **مستقل و قابل تقسیم** باشد. اگر قطعات باید منتظر هم بمانند (یک شمارندهٔ مشترک، یک قفل، یک پایگاه داده)، هزینهٔ هماهنگی می‌تواند بهره را از بین ببرد — موضوع [[24 - Thread Safety and Race Conditions]].

> [!tip] کدام بارهای کاری بهره می‌برند
> محاسبهٔ سنگین، نه انتظار: encoding، hashing، پردازش تصویر، حلقه‌های عددی بزرگ. یادداشت بعد این مرز را دقیق می‌کشد: [[08 - IO Bound vs CPU Bound]].

---

**قبلی:** [[06 - Scheduler Topics for Practice]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - IO Bound vs CPU Bound]]

#async/workloads
