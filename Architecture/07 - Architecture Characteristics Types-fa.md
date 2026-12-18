---
title: انواع Architecture Characteristics
lang: fa
dir: rtl
chapter: 7
section: Characteristics و Styleها
tags:
  - architecture
  - characteristics
  - operational
  - structural
  - cross-cutting
created: 2026-11-15
---

> [!abstract] فصل ۷ — Characteristics و Styleها
> Architecture characteristics در سه خانواده می‌آیند — **operational**، **structural** و **cross-cutting** — و معمولاً از **business driverها** و **دغدغه‌های دامنه** (ادغام‌ها، time to market، رضایت کاربر، هزینه) مشتق می‌شوند.

# ۷ — انواع Architecture Characteristics

## Operational

رفتار سیستم در زمان اجرا:

| Characteristic | معنا |
| -------------- | ------- |
| **Availability** | سیستم وقتی باید، به درخواست‌ها پاسخ می‌دهد. |
| **Continuity** (`-ility`) | سرویس در طول تغییر و خرابی حفظ می‌شود. |
| **Performance** | کار در بودجهٔ زمانی مورد انتظار انجام می‌شود. |
| **Recoverability** | سیستم پس از خرابی به وضعیت سالم برمی‌گردد. |
| **Reliability / Safety** | آنچه باید را انجام می‌دهد، بدون سورپرایز خطرناک. |
| **Robustness** | با ورودی نامعتبر و شرایط خصمانه کنار می‌آید. |
| **Scalability** | ظرفیت با بار رشد می‌کند. |

## Structural

سیستم چگونه سرهم، نصب و تحول می‌یابد:

| Characteristic | معنا |
| -------------- | ------- |
| **Configurability** | رفتار از طریق configuration تغییر می‌کند، نه کد. |
| **Extensibility** | قابلیت‌های جدید بدون بازکاری اضافه می‌شوند. |
| **Installability** | سیستم روی محیط هدف deploy می‌شود. |
| **Reuse** | componentها می‌توانند به بیش از یک هدف خدمت کنند. |
| **Localization** | زبان‌ها، قالب‌ها و قواعد منطقه‌ای پشتیبانی می‌شوند. |
| **Maintainability** | کد فهمیده و تغییر داده می‌شود. |
| **Portability** | بین پلتفرم‌ها جابه‌جا می‌شود. |
| **Supportability** | operations می‌توانند آن را عیب‌یابی و رفع کند. |
| **Upgradeability** | نسخه‌های جدید به‌صورت امن roll-out می‌شوند. |

## Cross-cutting

دغدغه‌هایی که در هر لایه پخش شده‌اند:

| Characteristic | معنا |
| -------------- | ------- |
| **Accessibility** | برای افراد با توانایی‌های مختلف قابل استفاده است. |
| **Archivability** | داده به‌درستی نگه‌داری و بازنشسته می‌شود. |
| **Authentication** | *چه کسی* صدا می‌زند. |
| **Authorization** | صداکننده *چه کاری* مجاز است انجام دهد. |
| **Legal** | محدودیت‌های قانونی و قراردادی. |
| **Privacy** | دادهٔ شخصی به‌شکل قانونی مدیریت می‌شود. |
| **Security** | سیستم در برابر حمله مقاومت می‌کند. |
| **Supportability** | سیستم قابل بهره‌برداری و debug است. |
| **Usability** | استفادهٔ درست از آن آسان است. |

## استخراج characteristics از دغدغه‌های دامنه

> [!important] روش
> فهمیدن **اهداف کلیدی دامنه** و **وضعیت دامنه** به architect اجازه می‌دهد این دغدغه‌های دامنه را به **`-ilities`** ترجمه کند، که سپس پایهٔ **architecture decisionهای درست و قابل توجیه** می‌شود.

| دغدغهٔ دامنه | Architecture characteristics |
| -------------- | ---------------------------- |
| Mergers and acquisition | Interoperability، scalability، adaptability، extensibility |
| Time to market | Agility، testability، deployability |
| User satisfaction | Performance، availability، fault tolerance، testability، agility، security |
| Competitive advantage | Agility، testability، deployability، scalability، availability، fault tolerance |
| Time and budget | Simplicity، feasibility |

> [!tip] ستون راست را مثل فهرست خرید بخوانید
> *«Mergers and acquisition»* یک `-ility` نیست — اما فوراً **interoperability** و **adaptability** را پیشنهاد می‌دهد. این جدول پلی از زبان business به زبان architecture است.

> [!info] بعدی
> وقتی characteristics شناخته شدند، باید یک **style** برای برآورده‌کردنشان انتخاب شود → [[08 - Architecture Style Catalog]].

---

**قبلی:** [[06 - Architecture Characteristics]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Architecture Style Catalog]]

#architecture/characteristics
