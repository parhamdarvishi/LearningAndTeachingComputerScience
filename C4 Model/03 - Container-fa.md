---
title: Container
lang: fa
dir: rtl
chapter: 3
section: Containerها
tags:
  - c4-model
  - container
  - deployment
created: 2026-11-15
---

> [!abstract] فصل ۳ — Containerها
> در C4 model یک **container** نمایندهٔ **یک application یا یک data store** است — چیزی که **باید در حال اجرا باشد** تا کل software system کار کند. این **Docker container نیست**.

# ۳ — Container

> [!danger] Docker نیست!
> «Container» در اینجا **هیچ ارتباطی با Docker ندارد**. یک Docker container یکی از راه‌های ممکن برای *بسته‌بندی و اجرای* یک C4 container است. C4 container **واحد زمان اجرا (run time)** است — یک process، یک app، یک database، یک store.

## تعریف

> [!quote] عیناً
> در C4 model، **یک container نمایندهٔ یک application یا یک data store است**. یک container **چیزی است که باید در حال اجرا باشد** تا کل software system کار کند.

## چه چیزی یک چیز را container می‌کند

| آزمون | سؤالی که باید پرسید | اگر بله |
| ---- | --------------- | ------ |
| **Runtime** | آیا باید برای کار کردن سیستم **در حال اجرا باشد**؟ | یک container کاندید است |
| **Deployable / runnable** | آیا می‌توان آن را **به‌تنهایی deploy، restart یا scale کرد**؟ | یک container است |
| **Boundary** | آیا سیستم **data یا logic در داخل آن** دارد؟ | یک container است |
| **Ownership** | آیا شما آن را **مالکیت/پیکربندی می‌کنید**، حتی اگر hosted باشد؟ | یک container است (ببینید [[05 - Container - Questions and Answers]]) |

## Containerها در یک سیستم وب معمولی

```text
                          ┌──────────────────────────────┐
     [Person]  ──────────►│  Web Application  [Container] │
                          └──────────────┬───────────────┘
                                         │ JDBC / TCP
                          ┌──────────────▼───────────────┐
                          │  Database         [Container] │
                          └──────────────────────────────┘
```

> [!info] چرا «container» و نه «process» / «app» / «server»
> اصطلاحاتی مثل **«process»**، **«application»**، **«app»**، **«server»**، **«deployable unit»** هر کدام معنای ضمنی خاص خودشان را دارند، بنابراین نام **«container»** به‌عنوان **یک توصیف عمومی** برای چیزی که componentها در آن زندگی می‌کنند انتخاب شد.
>
> در حالی که بسیاری از تیم‌ها با موفقیت از C4 model به‌صورت فعلی استفاده می‌کنند، **اگر لازم بود می‌توانید اصطلاحات را تغییر دهید**.

> [!tip] آزمونی که بحث‌ها را فیصله می‌دهد
> «آیا آن را **restart** می‌کنم، **scale** می‌کنم، یا **monitor** می‌کنم به‌صورت جداگانه؟» اگر بله → یک C4 container است. اگر فقط در زمان compile وجود دارد (یک JAR، یک DLL، یک NuGet package) → **container نیست**.

> [!example] Containerها در یک شرکت .NET
> یک **Blazor / ASP.NET Core API** (یک container)، یک **background worker / hosted service** (container دوم)، یک **SQL Server database** (سومی)، یک **Redis cache** (چهارمی)، یک **Azure Blob Storage account** (پنجمی)، و **SPA** که به browser سرو می‌شود (ششمی).

> [!info] بعدی
> کاتالوگ انواع container → [[04 - Container Types]].

---

**قبلی:** [[02 - Abstraction]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Container Types]]

#c4-model/container
