---
title: قابلیت‌های Async و Variance
lang: fa
dir: rtl
chapter: 14
section: سبک‌های اصلی معماری
tags:
  - architecture
  - event-driven
  - asynchronous
  - variance
  - design-principles
created: 2026-11-15
---

> [!abstract] فصل ۱۴ — سبک‌های اصلی معماری
> Event-driven architecture **فقط به ارتباط async** تکیه دارد — هم **fire-and-forget** (بدون پاسخ) و هم **request/reply** (پاسخی از consumer). وقتی یک architecture decision را **نمی‌توان** همه‌جا اعمال کرد، آن قاعده را می‌توان از طریق یک **variance** شکست.

# ۱۴ — قابلیت‌های Async و Variance

## قابلیت‌های async

> [!important] تعریف
> event-driven architecture style یک **characteristic یکتا** نسبت به سایر سبک‌های معماری دارد: **فقط به ارتباط async** برای هر دو تکیه می‌کند:
> - پردازش **fire-and-forget** — *پاسخی لازم نیست*
> - پردازش **request/reply** — *پاسخ از event consumer لازم است*

| حالت | Producer منتظر می‌ماند؟ | استفاده برای |
| ---- | --------------- | ------- |
| **Fire-and-forget** | نه | اعلان‌ها، audit، side effectها |
| **Request/reply** | بله (پاسخ هم‌بسته‌شده) | queryها، تأییدیه‌های command |

> [!example] یک design principle از منبع
> *«هر وقت ممکن بود، از **async messaging** بین سرویس‌ها برای افزایش performance بهره ببرید.»*
> واژه‌های **هر وقت ممکن بود** را بخوانید: این یک **principle** (راهنما) است، نه یک تصمیم مطلق — و دقیقاً به همین دلیل بخش بعدی وجود دارد.

## Variance

> [!important] تعریف
> **variance** در software design چیست؟ اگر یک **architecture decision نتواند در بخشی از سیستم** به‌دلیل یک شرط یا محدودیت دیگر پیاده‌سازی شود، می‌توان آن تصمیم (یا قاعده) را از طریق چیزی به نام **variance** **شکست**.

```text
   Architecture decision:  "Services communicate asynchronously."
                 │
                 ├── applies normally ──► 95% of the system
                 │
                 └── VARIANCE ──────────► one endpoint needs a
                                           synchronous reply
                                           (documented, scoped, temporary)
```

| variance باید… | وگرنه |
| ----------------- | --------- |
| **Scoped** — یک component، یک مرز | بی‌صدا تبدیل به قاعدهٔ جدید می‌شود |
| **Justified** — یک constraint نام‌برده‌شده | شبیه تنبلی به نظر می‌رسد |
| **Recorded** — در یک decision record | هیچ‌کس نمی‌داند دلیل تفاوت کد چیست |
| **Reviewed** — وقتی constraint رفت، بازبینی شود | تا ابد زنده می‌ماند |

> [!warning] Varianceها رایگان نیستند
> هر variance قاعده را ضعیف می‌کند. چند variance مستند، مهندسی سالم است؛ انبوهی از استثناهای نانوشته یعنی قاعده از ابتدا اشتباه بوده.

## Design principles

> [!info] تعریف
> یک **design principle** یک **راهنما (guideline)** است.

| | Decision | Principle |
| --- | -------- | --------- |
| جمله‌بندی | *باید / نباید* | *هر وقت ممکن بود* |
| اجرا | Review تغییر را مسدود می‌کند | Reviewer دربارهٔ trade-off گفت‌وگو می‌کند |
| دریچهٔ فرار | فقط یک **variance** | قضاوت روزمره |

> [!info] بعدی
> از سبک‌ها به شخصِ اعمال‌کننده‌شان → [[15 - Expectations of an Architect]].

---

**قبلی:** [[13 - Event-Driven Architecture Style]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - Expectations of an Architect]]

#architecture/styles
