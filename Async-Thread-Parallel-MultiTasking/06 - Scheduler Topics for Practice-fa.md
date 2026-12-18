---
title: مباحث Scheduler برای تمرین
lang: fa
dir: rtl
chapter: 6
section: سیستم‌عامل و Scheduling
tags:
  - async
  - scheduler
  - golang
  - exercise
created: 2026-11-15
---

> [!abstract] فصل ۰۶ — سیستم‌عامل و Scheduling
> اسلاید تکلیف: چهار مبحث scheduler برای مطالعه به‌عنوان **تمرین**، به‌علاوهٔ یک مرجع بیرونی که منبع برای **process schedulerها در سیستم‌عامل** می‌دهد.

# ۰۶ — مباحث Scheduler برای تمرین

## تکلیف

> [!quote] از منبع — ترجمه از فارسی
> **مباحث مهم برای مطالعه به‌عنوان تمرین:**
> - blocking syscall
> - network polling
> - work stealing
> - thread parking
> - scheduler handoff

## هر کدام چه معنایی دارد

| موضوع | چیست | چرا مهم است |
| ----- | ---------- | -------------- |
| **Blocking syscall** | یک system call که thread صداکننده را تا برگشتنش block می‌کند (مثلاً یک خواندن sync) | Go باید **P** را **تحویل بدهد** تا goroutineهای دیگر روی آن M همچنان اجرا شوند |
| **Network polling** | انتظار برای socketهای بسیار با یک poller (`epoll`، `kqueue`، IOCP) به‌جای یک thread برای هر socket | به همین دلیل Go می‌تواند ۱۰۰k اتصال را با چند thread سرو کند |
| **Work stealing** | یک **P** بیکار نیمی از run queue یک P دیگر را می‌دزدد | coreها را بدون یک قفل مرکزی مشغول نگه می‌دارد |
| **Thread parking** | خواباندن یک OS thread تا وقتی دوباره به آن نیاز شود | جلوگیری از سوزاندن CPU روی threadهایی که چیزی برای اجرا ندارند |
| **Scheduler handoff** | انتقال یک **P** از یک **M** مسدودشده به یک **M** تازه/دیگر | بدون آن، یک syscall مسدودکننده همهٔ goroutineهای آن thread را متوقف می‌کرد |

```text
  M0 (blocked in syscall)          M1 (fresh / park-unabled)
  ┌────────────────────┐           ┌────────────────────┐
  │  G1  ← blocking    │           │  (idle)            │
  │  P? ─────────────┐ │           │                    │
  └──────────────────┼─┘           └────────────────────┘
                     │   handoff
                     └──────────────►  P continues on M1
                                       └── G2, G3, G4 keep running
```

> [!tip] چطور تمرین کنیم
> مستندات `proc.go` / `runtime` را برای این پنج کلیدواژه بخوانید و بتوانید هر کدام را در یک جمله توضیح دهید: **این مکانیزم چه مسئله‌ای را حل می‌کند**. همان سطحی است که مصاحبه‌کنندگان می‌پرسند.

## مرجع

> [!quote] لینک منبع
> **Process Schedulers in Operating System** — GeeksforGeeks:
> <https://www.geeksforgeeks.org/operating-systems/process-schedulers-in-operating-system/>
>
> *(لینک در منبع به‌شکل به‌هم‌ریخته چاپ شده — `htps://…operatt ngi -systems` — و اینجا بازیابی شده است.)*

> [!info] بازگشت به مدل
> این پنج موضوع دقیقاً همان مکانیزم‌هایی هستند که باعث می‌شوند [[05 - Go Scheduler|مدل G-M-P]] از I/O واقعی جان سالم به در ببرد. نمای فقط-OS همین داستان، [[04 - OS Scheduler]] است.

---

**قبلی:** [[05 - Go Scheduler]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Parallel Processing]]

#async/os
