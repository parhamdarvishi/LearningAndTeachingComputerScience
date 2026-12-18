---
title: Decomposition Pattern
lang: fa
dir: rtl
chapter: 3
section: Decomposition و مهاجرت
tags:
  - microservices
  - decomposition
  - patterns
created: 2026-11-15
---

> [!abstract] فصل ۰۳ — Decomposition و مهاجرت
> پیش از اینکه بتوانید سرویس‌های زیادی داشته باشید، به یک **قاعده برای بریدن** نیاز دارید. Decomposition pattern همان قاعده است: monolith را بر اساس **business capability** یا **functional responsibility** ببرید، هرگز بر اساس لایه‌های فنی.

# ۰۳ — Decomposition Pattern

## تعریف

> [!quote] Decomposition pattern
> در **microservices architecture**، **decomposition pattern** به **استراتژی تجزیهٔ یک سیستم monolithic به سرویس‌های کوچک‌تر و مستقل** اشاره دارد. هر سرویس حول یک **business capability** یا **functional responsibility** مشخص طراحی می‌شود، که **scalability**، **maintainability** و **استقرار مستقل** را ممکن می‌کند.

سه نتیجه مستقیماً از این تقسیم حاصل می‌شود:

| نتیجه | چرا رخ می‌دهد |
| ------- | -------------- |
| **Scalability** | همان سرویسی را که داغ است مقیاس می‌دهید، نه کل برنامه را |
| **Maintainability** | کدبیس کوچک‌تر با یک دلیل برای تغییر، استدلال درباره‌اش راحت‌تر است |
| **Independent deployment** | انتشار یک سرویس به انتشار بقیه نیازی ندارد |

## چرا decomposition مهم است

> [!info] یک monolith وقتی رشد می‌کند چه شکلی است
> در یک monolith، **همهٔ قابلیت‌ها همان codebase، دیتابیس و pipeline استقرار را به اشتراک می‌گذارند**. وقتی سیستم رشد می‌کند، چنین می‌شود:

- **مقیاس‌دادن بخش‌های خاص سخت می‌شود** — کل برنامه شبیه‌سازی می‌شود حتی وقتی فقط search زیر بار است.
- **استقرار تغییرات خطرناک می‌شود** — هر تغییر، تغییر کل برنامه است، با شعاع انفجار کل برنامه.
- **کار مستقل تیم‌ها دشوار می‌شود** — همه یک build، یک release train و یک دسته merge conflict را به اشتراک می‌گذارند.

```text
        Monolith                                  Decomposed
┌─────────────────────────────┐        ┌───────────┐ ┌───────────┐ ┌──────────────┐
│  Orders   Search   Billing  │        │  Orders   │ │  Search   │ │   Billing    │
│ ─────────────────────────── │  ───►  │  service  │ │  service  │ │   service    │
│     one build · one DB      │        │  own DB   │ │  own DB   │ │   own DB     │
└─────────────────────────────┘        └───────────┘ └───────────┘ └──────────────┘
       scale everything                     scale only what is hot
```

## دو محور decomposition

| محور | Pattern | واحدی که بر اساس آن می‌برید |
| ---- | ------- | ------------------ |
| **Business** | Decompose by **Business Capability** | کسب‌وکار چه می‌کند → ببینید [[04 - Decompose by Business Capability]] |
| **Domain** | Decompose by **Subdomain** | subdomainها و bounded contextهای مدل (DDD) |
| **Evolution** | pattern **Strangler** | monolith را تکه‌تکه جایگزین کنید → ببینید [[05 - Strangler Pattern]] |

> [!important] قاعدهٔ مرز
> مرز سرویس باید جایی کشیده شود که **یک business capability تمام می‌شود**، نه جایی که یک لایهٔ فنی تمام می‌شود. `OrderService` یک مرز است. `RepositoryService`، `ValidationService` یا `UtilitiesService` **نیستند** — این‌ها پوشه‌های شما را از روی شبکه می‌فرستند.

> [!warning] decomposition یک‌طرفه است مگر سرمایه‌گذاری کنید
> وقتی داده بین سرویس‌ها تقسیم شد، «فقط دوباره join کردنش» دیگر یک `JOIN` نیست. اگر دو capability مدام در همان تراکنش به دادهٔ همدیگر نیاز دارند، آن‌ها **یک capability** بوده‌اند و برش در جای اشتباهی زده شده.

> [!tip] heuristic عملی
> بپرسید *«چه کسی این تغییر را می‌خواهد؟»*. اگر همان تیم همیشه دو تکه را با هم تغییر می‌دهد، در یک سرویس جا دارند. اگر دو تیم متفاوت همیشه در همان یک تکه به هم می‌خورند، این دو سرویس هستند در یک پالتو.

---

**قبلی:** [[02 - Design Patterns Catalog]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Decompose by Business Capability]]

#microservices/decomposition
