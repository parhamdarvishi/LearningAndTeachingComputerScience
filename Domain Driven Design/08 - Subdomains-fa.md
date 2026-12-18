---
title: Subdomainها
lang: fa
dir: rtl
chapter: 8
section: Domain
tags:
  - ddd
  - domain
  - subdomain
created: 2026-11-14
---

> [!abstract] فصل ۰۸ — Domain
> یک subdomain **فعالیت درونی** یک domain است: مجموعه‌ای از فعالیت‌های مشخص که به یک هدف خدمت می‌کنند. دقیقاً **سه نوع** دارد.

# ۰۸ — Subdomainها

## تعریف

> [!quote] Subdomain
> یک subdomain مجموعهٔ **فعالیت‌های درونی** درون یک domain است — اجزای درونی کامل که با هم یک **هدف مشخص** را برآورده می‌کنند.
>
> به بیان دیگر: **مجموعهٔ مشخصی از فعالیت‌ها که به دستیابی به یک هدف خدمت می‌کنند**.

## اصلاً چرا تجزیه

نمی‌توانید یک business domain کامل را یک‌جا model کنید، و نباید تلاش کنید:

- واژگان از حوزه‌ای به حوزه‌ای فرق می‌کند؛
- قواعد فرق می‌کنند، و نرخ تغییرشان هم؛
- ارزش فرق می‌کند — بعضی حوزه‌ها دلیل وجود شرکت‌اند، بعضی دیگر زیرساخت.

## سه نوع

> [!important] انواع subdomain
> - **Core Subdomain** — دلیل وجود کسب‌وکار. → [[09 - Core Subdomain]]
> - **Generic Subdomain** — لازم، اما متمایزکننده نیست. → [[10 - Generic Subdomain]]
> - **Supporting Subdomain** — از core پشتیبانی می‌کند، اما core نیست. → [[11 - Supporting Subdomain]]

| نوع | ارزش کسب‌وکار | پیچیدگی | بساز یا بخر | سرمایه‌گذاری |
| ---- | -------------- | ---------- | ------------ | ---------- |
| **Core** | ⭐⭐⭐ مزیت رقابتی | بالا و در حال تغییر | **بساز** — درون‌سازمانی، بهترین افراد | حداکثر |
| **Generic** | ⭐ هیچ — همه به آن نیاز دارند | بالا، اما پایدار | **بخر / استاندارد را بپذیر** (آماده یا SaaS) | حداقل |
| **Supporting** | ⭐⭐ core را ممکن می‌کند | کم تا متوسط، بیشتر CRUD | **ساده بساز**، یا برون‌سپاری کن | متوسط |

## دو محور

تصویر کلاسیک DDD، subdomainها را روی دو محور می‌گذارد — **تمایز کسب‌وکاری** و **پیچیدگی**:

```text
                        complexity  ▲
                                    │
        Generic                     │        Core
   (complex, but not               │   (complex AND differentiating)
    differentiating —              │
    buy it, don't build it)        │
        e.g. authentication,       │   e.g. the matching algorithm,
        accounting, e-mail         │   the pricing engine
   ────────────────────────────────┼────────────────────────────────►
                                    │                       business value
        (trivial and               │        Supporting
         irrelevant —              │   (important to run, but simple:
         question whether           │    CRUD, input channels)
         it is needed)              │
```

> [!tip] قاعدهٔ سرمایه‌گذاری
> **بهترین افراد** خود را جایی بگذارید که دیاگرام می‌گوید **Core**. یک anti-pattern رایج این است که بهترین مهندسان را روی جعبه‌های **Generic** خرج کنید (یک صفحهٔ login، یک integration حسابداری) و Core را به هر که مانده بسپارید.

## مثال: یک فروشگاه، سه subdomain

| Subdomain | نوع | چرا |
| --------- | ---- | --- |
| موتور پیشنهاد product / pricing | **Core** | دلیل خرید مشتری از این‌جا و نه جای دیگر |
| Authentication، پرداخت، ایمیل | **Generic** | هر سامانه‌ای به آن نیاز دارد؛ خریدنش ارزان‌تر از اختراعش است |
| پنل ادمین برای ورود داده، گزارش‌ها | **Supporting** | لازم، پیچیدگی کم، بیشتر CRUD |

> [!info] نوع‌ها می‌توانند با گذشت زمان تغییر کنند
> یک subdomain می‌تواند **امروز Core و فردا Generic** شود (رقیب شما open-source کرده، یا یک محصول SaaS ظاهر شده). طبقه‌بندی را دوره‌ای بازبینی کنید — model و سرمایه‌گذاری باید با کسب‌وکار پیش بروند.

---

**قبلی:** [[07 - Business Domain]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Core Subdomain]]
