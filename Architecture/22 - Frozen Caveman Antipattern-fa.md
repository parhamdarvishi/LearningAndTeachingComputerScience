---
title: Anti-pattern مرد غارنشین یخ‌زده
lang: fa
dir: rtl
chapter: 22
section: تاریخ و تحول
tags:
  - architecture
  - antipattern
  - frozen-caveman
created: 2026-11-15
---

> [!abstract] فصل ۲۲ — تاریخ و تحول
> anti-pattern **frozen caveman** توصیف‌کنندهٔ کسی است که کار را **به همان روش گذشته** انجام می‌دهد و هرگز به‌روز نمی‌شود. در software architecture یعنی معماری‌ای که امروز تولید می‌کنید، معماری **ده سال پیش** است — و به همین دلیل architectها و engineerهای مدرن باید نزدیک به هم بمانند.

# ۲۲ — Anti-pattern مرد غارنشین یخ‌زده

## Anti-pattern

> [!warning] تعریف
> anti-pattern **frozen caveman** می‌گوید: فردی می‌آید و می‌خواهد کار را **بر اساس آنچه در گذشته انجام می‌شد** انجام دهد. کاری که می‌کند **شبیه گذشته** است.
>
> این موضوع در مورد software architectها هم صدق می‌کند: اگر فردی **خودش را به‌روز نکند**، معماری‌ای که تولید می‌کند معماری **گذشته** است.

```text
   Frozen caveman                        Current architect
   ─────────────                         ─────────────────
   "We always built it this way"         "These characteristics, these options,
   "One server, one database"             these trade-offs — here is the why."
        ▲                                      ▲
        └── no new input ──────────────────────┘
```

## نشانه‌ها

| نشانه | واقعاً چه معنایی دارد |
| ------- | -------------------- |
| هر مسئله همان راه‌حل را می‌گیرد | جعبه‌ابزار هرگز رشد نکرده |
| سبک‌های جدید بدون تحلیل trade-off رد می‌شوند | architect یادگیری را متوقف کرده |
| *«ما در سال ۲۰۱۰ این‌طور انجامش دادیم»* به‌عنوان استدلال | اقتدار جای استدلال را گرفته |
| تیم‌ها architect را دور می‌زنند | معماری به یک blocker تبدیل شده |

## پادزهر

> [!quote] از منبع
> امروزه architectها و engineerها **بسیار به هم نزدیک** هستند — شکافی که به یک frozen caveman اجازهٔ بقا می‌داد بسته شده است.

- **technical breadth** را به‌روز نگه دارید → [[04 - Technical Breadth vs Technical Depth]]
- تصمیم‌ها را دوباره ارزیابی کنید، نه اینکه فقط از آن‌ها دفاع کنید → [[24 - Architecture Decisions Revisited]]
- هر سبک را با **trade-offهایش** بسنجید، نه با آشنایی → [[16 - Laws of Software Architecture]]

> [!tip] یک آزمون ساده
> از architect بپرسید: *«کدام چیزی را که پنج سال پیش توصیه می‌کردید امروز **توصیه نمی‌کنید**، و چرا؟»* یک frozen caveman هیچ جوابی ندارد.

> [!info] بعدی
> بازگشت به `-ilities`، این بار به‌شکل یک چک‌لیست → [[23 - Architecture Characteristics Revisited]].

---

**قبلی:** [[21 - Clean Architecture]] · **فهرست:** [[00 - Index]] · **بعدی:** [[23 - Architecture Characteristics Revisited]]

#architecture/history
