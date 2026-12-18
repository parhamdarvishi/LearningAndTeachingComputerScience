---
title: Technical Breadth در برابر Technical Depth
lang: fa
dir: rtl
chapter: 4
section: مبانی
tags:
  - architecture
  - foundations
  - breadth
  - depth
created: 2026-11-15
---

> [!abstract] فصل ۴ — مبانی
> به‌عنوان architect، **breadth مهم‌تر از depth است**. Depth به شما اجازه می‌دهد *یک* چیز را فوق‌العاده بسازید؛ breadth به شما اجازه می‌دهد انتخاب کنید *کدام* چیز ارزش ساختن دارد — و راه‌حل‌هایی را ببینید که دیگران از دست می‌دهند.

# ۴ — Technical Breadth در برابر Technical Depth

## Depth

**Depth** دانش *تخصصی* است: درون یک framework، یک پایگاه داده، یک زبان. همان چیزی است که یک developer را در یک فناوری عالی می‌کند — *«پشتهٔ دانش»* که به سمت پایین رشد می‌کند.

> [!warning] تلهٔ depth
> ماندن به‌عنوان متخصص در همهٔ چیزهای فنی **کار** architect نیست. architectی که اصرار دارد بهترین کدنویس تیم باشد، دیگر architect نیست.

## Breadth

**Breadth** دانش *متنوع* در فناوری‌ها، الگوها و سبک‌های بسیار است. همان چیزی است که به architect اجازه می‌دهد **یک مسئله را به فضای راه‌حل نگاشت کند**، به‌جای اینکه فناوری محبوبش را به هر مسئله‌ای تحمیل کند.

> [!quote] قاعدهٔ سرانگشتی
> *«به‌عنوان architect، breadth مهم‌تر از depth است.»*

```text
   Depth only                    Breadth + depth
   ──────────                    ───────────────
      ┌───┐                       ┌─┐┌─┐┌─┐┌─┐┌─┐
      │   │                       └─┘└─┘└─┘└─┘└─┘   ← breadth
      │   │                          ┌─────────┐
      │   │                          │ depth in│
      └───┘                          │ 1-2 area│
    narrow, deep                    └─────────┘
```

| | Depth | Breadth |
| --- | --- | --- |
| به چه پاسخ می‌دهد | *این از درون چطور کار می‌کند؟* | *کدام‌یک از این ده گزینه مناسب است؟* |
| ریسک نداشتنش | باگ‌های پیاده‌سازی | **انتخاب architecture اشتباه** |
| چه کسی در آن بهتر است | Senior developer | Architect |

> [!tip] یک تعادل سالم
> در **یک یا دو حوزه depth واقعی** نگه دارید (تا بتوانید feasibility را صادقانه بسنجید) و پیوسته روی **breadth** سرمایه‌گذاری کنید — سبک‌های تازه، پلتفرم‌های تازه، پارادایم‌های تازه — تا *گفت‌وگوی trade-off* آگاهانه باشد.

> [!info] بعدی
> breadth از اجزای سازنده‌ای شروع می‌شود که هر architecture آن‌ها را مشترک دارد → [[05 - Modularity]].

---

**قبلی:** [[03 - Architectural Thinking]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Modularity]]

#architecture/foundations
