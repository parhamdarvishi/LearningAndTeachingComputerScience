---
title: چرا Aggregate؟
lang: fa
dir: rtl
chapter: 39
section: Aggregateها
tags:
  - ddd
  - aggregate
  - invariants
  - concurrency
created: 2026-11-14
---

> [!abstract] فصل ۳۹ — Aggregateها
> چهار مزیت عینی: **invariantهای atomic**، **کاهش جفت‌شدگی**، **هم‌روندی قابل‌مدیریت** و **خانه‌های روشن برای repositoryها و eventها**.

# ۳۹ — چرا Aggregate؟

## چهار دلیل

> [!important] چرا مرزهای aggregate می‌کشیم
> 1. **invariantها را به‌طور atomic نگه داریم** (درون یک تراکنش واحد).
> 2. **جفت‌شدگی را کاهش دهیم** با پنهان‌کردن اجزای درونی پشت root.
> 3. **هم‌روندی را قابل‌مدیریت کنیم** (نقاط نوشتن کوچک‌تر).
> 4. **به شما مکان‌های روشن برای repositoryها و domain eventها بدهیم.**

## ۱. Invariantهای atomic

```text
   ┌────────────── Order ───────────────┐
   │  total = Σ lines                   │
   │  lines.Count ≥ 1                   │
   │  status ≠ Confirmed  ⇒ no edits    │
   └────────────────────────────────────┘
        all of these are true — or none are
```

| بدون aggregate | با aggregate |
| -------------------- | ----------------- |
| «جمع order باید برابر مجموع lineها باشد» مسئولیت یک سرویس است | root با هر تغییر دوباره محاسبه می‌کند |
| کرش بین دو به‌روزرسانی یک جمع غلط جا می‌گذارد | یک تراکنش، یک ذخیره |

## ۲. جفت‌شدگی کمتر

> [!info] پنهان‌کردن اجزای درونی
> کد بیرونی فقط به **root** ارجاع دارد. نمی‌تواند به `OrderLine` دست ببرد و تغییرش دهد، پس اجزای درونی را می‌توان **آزادانه بازآرایی کرد** بدون دست‌زدن به یک caller.

| قبل | بعد |
| ------ | ----- |
| `order.Lines.Clear(); order.Lines.Add(...)` | `order.ReplaceLines(...)` |
| هر caller لیست درونی را می‌شناسد | root نمایان‌گری خودش را در دست دارد |

## ۳. هم‌روندی قابل‌مدیریت

> [!example] نقاط داغ کوچک‌تر
> اگر aggregate **یک order** باشد، دو مشتری دو order متفاوت را تأیید می‌کنند → **بدون رقابت**. اگر aggregate «كل orderهای آن روز» بود، هر تأیید برای همان سطر می‌جنگید.

| اندازهٔ aggregate | رقابت |
| -------------- | ---------- |
| بیش از حد بزرگ | هر نوشتن همه چیز را قفل می‌کند |
| اندازهٔ درست | فقط نوشتن روی **همان aggregate** تعارض دارد |
| بیش از حد کوچک | invariantها باید در سراسر aggregateها اعمال شوند → eventual consistency همه‌جا |

> [!tip] هم‌روندی خوش‌بینانه
> یک `RowVersion` / `ConcurrencyToken` به aggregate root اضافه کنید. آن‌گاه تعارض یعنی *«یک نفر همین aggregate را عوض کرد»* — که دقیقاً همان دانه‌بندی‌ای است که می‌خواهید تشخیص دهید.

## ۴. خانه‌های روشن برای repositoryها و eventها

| عنصر | مرز |
| ------- | -------- |
| **Repository** | یکی به ازای **aggregate root** — نه به ازای entity ([[41 - Golden Rules]]) |
| **Domain event** | توسط **root** برافراشته می‌شود، و چیزی را که برای aggregate رخ داده توصیف می‌کند ([[42 - Domain Events]]) |
| **تراکنش** | دقیقاً یک aggregate را commit می‌کند |

> [!info] بعدی
> چطور aggregateها با هم حرف می‌زنند — درون و در سراسر contextها — موضوع [[40 - Communication between Aggregates]] است.

---

**قبلی:** [[38 - Aggregates]] · **فهرست:** [[00 - Index]] · **بعدی:** [[40 - Communication between Aggregates]]
