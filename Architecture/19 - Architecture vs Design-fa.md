---
title: Architecture در برابر Design
lang: fa
dir: rtl
chapter: 19
section: تاریخ و تحول
tags:
  - architecture
  - design
  - nfr
  - architecture-characteristic
created: 2026-11-15
---

> [!abstract] فصل ۱۹ — تاریخ و تحول
> در گذشته architect **business**، **دامنه**، **scope** و **NFRها** را می‌شناخت — و بر اساس آن دانش سیستم را طراحی می‌کرد. امروز architect به **structure** اشاره می‌کند — اینکه componentها چطور ارتباط برقرار می‌کنند — و سپس تیم شروع به ساختن می‌کند: **architecture کلی است، design جزئیات**.

# ۱۹ — Architecture در برابر Design

## architect تاریخی

> [!quote] چطور کار می‌کرد
> در گذشته architect وارد پروژه می‌شد و **business** را می‌شناخت، **دامنه** را می‌شناخت، **scope** را می‌شناخت و **NFRها** را می‌شناخت. بر اساس همین شناخت، سیستم را طراحی می‌کرد.
>
> به این فرایند **architecture** گفته می‌شود: رسیدن به **architecture characteristicها**.

## جدایی مدرن

> [!quote] اول structure، بعد قوانین
> در مرحلهٔ بعد architect به **structure** معماری اشاره می‌کند — اینکه مثلاً **monolithic** است یا **microservices** — و اینکه **componentها** چطور با هم ارتباط برقرار می‌کنند.
>
> سپس، پس از انتخاب، architect شروع به **ساختن قوانین و ساختن componentها** می‌کند.

| | Architecture | Design |
| --- | --- | --- |
| دامنه | کل | اجزا |
| تصمیم‌ها | ساختاری، برگشت‌ناپذیر | محلی، به‌راحتی تغییرپذیر |
| مالک | Architect | Developer (با راهنمایی architect) |
| مصنوعات | سبک‌ها، characteristics، decisions، principles | کلاس‌ها، moduleها، patternها |

## شکافی که باید بسته می‌شد

> [!warning] مسئلهٔ تاریخی
> در گذشته **هیچ ارتباطی بین architect و developer نبود**: architect به **تصویر بزرگ** نگاه می‌کرد و developer روی **جزئیات** (design) کار می‌کرد. هیچ چیزی قصد و نیت architect را به کد نمی‌رساند.

پاسخ مدرن **همکاری** است — ببینید [[03 - Architectural Thinking]]. Architecture و design دو رتبه نیستند؛ دو **سطح بزرگ‌نمایی** از یک گفت‌وگو هستند.

```text
   Architecture  ──────────────────────────────────►
   (zoom out)                                        (zoom in)
                     Design  ──────────────────────►
```

> [!info] بعدی
> واژگان آن شکاف → [[20 - Architecture Pattern vs Architecture Style]].

---

**قبلی:** [[18 - Software Architecture History]] · **فهرست:** [[00 - Index]] · **بعدی:** [[20 - Architecture Pattern vs Architecture Style]]

#architecture/history
