---
title: Bounded Context (بخش ۱)
lang: fa
dir: rtl
chapter: 16
section: Bounded Context
tags:
  - ddd
  - bounded-context
  - problem-space
  - solution-space
created: 2026-11-14
---

> [!abstract] فصل ۱۶ — Bounded Context
> **Subdomainها در problem space زندگی می‌کنند؛ Bounded Contextها در solution space.** نگاشت میان این دو **یک‌به‌یک نیست** — و یک Bounded Context یک واحد خودمختار با تیم، سورس، architecture و زبان خودش است.

# ۱۶ — Bounded Context (بخش ۱)

## Problem space در برابر solution space

> [!info] دو جهان
> - در **Problem Space** بخش‌هایی را که متعلق به **Subdomainها** هستند شناسایی می‌کنیم.
> - در **Solution Space** — وقتی می‌خواهیم راه‌حلی ارائه دهیم — با مفهوم **Bounded Context** روبه‌رو می‌شویم.

```text
 ┌──────────────── Problem space ────────────────┐
 │  Business Domain                              │
 │    ├── Subdomain A   (Core)                   │
 │    ├── Subdomain B   (Supporting)             │
 │    └── Subdomain C   (Generic)                │
 └───────────────────┬───────────────────────────┘
                     │  design (NOT 1:1)
 ┌───────────────────▼─── Solution space ────────┐
 │  Bounded Context 1   Bounded Context 2   ...  │
 └───────────────────────────────────────────────┘
```

## سه قاعده

> [!important] قواعد Bounded Context
> - **هیچ تناظر یک‌به‌یکی** بین subdomainها و bounded contextها وجود ندارد. *ممکن است* یک‌به‌یک باشند — اما این یک تصادف است، نه یک قاعده.
> - **یک BC یک واحد خودمختار است** با **تیم، سورس‌کد، architecture و زبان خودش**.
> - یک BC **می‌تواند** به اجزای کوچک‌تر (سرویس‌ها) شکسته شود — اما تجربه نشان می‌دهد این کار **پشتیبانی و نگهداری را سخت‌تر می‌کند**.

| تصور غلط | واقعیت |
| ------------- | ------- |
| یک subdomain = یک bounded context | اغلب درست، هرگز تضمین‌شده |
| یک bounded context = یک سرویس deploy‌شدنی | اختیاری — یک BC می‌تواند یک module یا چند سرویس باشد |
| یک BC یک پوشه در solution است | یک BC یک **مرز معنایی** است؛ پوشه‌ها فقط یک راه برای نمایش آن‌اند |
| شکستن یک BC به سرویس‌ها پیشرفت است | معمولاً یک model قابل‌فهم را به چند model جفت‌شده تبدیل می‌کند |

> [!warning] هزینه‌های شکستن
> هر شکستن یک **قرارداد** می‌سازد — و هر قرارداد باید نسخه‌بندی، تست، مستند و هم‌گام شود. اگر دو بخش از model با هم تغییر می‌کنند، در همان Bounded Context تعلق دارند، هر چه دیاگرام استقرار بگوید.

## آزمون واقعی یک مرز

> [!tip] پرسشی که یک Bounded Context را آشکار می‌کند
> *«این واژه در آن سوی خط هنوز همین معنا را دارد؟»*
> اگر **بله**، خط احتمالاً مرز واقعی نیست. اگر **نه**، یکی پیدا کرده‌اید — ببینید [[20 - Bounded Context vs Subdomain]].

## پیامدها برای تیم

چون یک BC خودمختار است، **تیم** هم بخشی از مرز است:

| جنبه | متعلق به BC |
| ------ | --------------- |
| واژگان | Ubiquitous Language خودش ([[14 - Ubiquitous Language]]) |
| Model | entityها، aggregateها، value objectهای خودش |
| داده | ذخیره‌سازی خودش؛ بدون جدول مشترک با BC دیگر |
| استقرار | مستقل، اگر به‌شکل سرویس پیاده شود |
| Architecture | به ازای هر context انتخاب می‌شود — لازم نیست یکسان باشند |

> [!info] بعدی
> تعریف کامل، معیارها و نگاه Martin Fowler در [[17 - Bounded Context (Definition)]] می‌آید.

---

**قبلی:** [[15 - What is a Model]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - Bounded Context (Definition)]]
