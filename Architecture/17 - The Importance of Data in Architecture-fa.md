---
title: اهمیت داده در Architecture
lang: fa
dir: rtl
chapter: 17
section: نقش Architect
tags:
  - architecture
  - data
  - operational-data
  - analytic-data
  - domain
created: 2026-11-15
---

> [!abstract] فصل ۱۷ — نقش Architect
> **داده همه‌چیز است.** هر سیستم سازمانی باید با داده سر و کار داشته باشد، و داده گرایش دارد **از سیستم‌ها و معماری‌ها عمر بیشتری کند** — یعنی کل software architecture **در خدمت داده** است. Architect **operational data** را از **analytic data** جدا می‌کند و به جزئیات دامنهٔ business *نیاز ندارد*.

# ۱۷ — اهمیت داده در Architecture

## داده از معماری عمر بیشتری می‌کند

> [!important] تعریف
> برای بسیاری در معماری، **داده همه‌چیز است**. هر سازمانی که هر سیستمی می‌سازد باید با داده سر و کار داشته باشد، چون داده گرایش دارد خیلی بیشتر از سیستم‌ها یا معماری **زندگی کند** و به فکر و طراحی دقیق نیاز دارد.
>
> این اتکا به داده یعنی **کل software architecture در خدمت داده است** تا مطمئن شود دادهٔ درست برای همهٔ بخش‌های سازمان در دسترس و قابل استفاده است.

```text
   System v1 ─┐
   System v2 ─┼──► DATA  ──► still here after every rewrite
   System v3 ─┘
```

## تفکیک مهم است

| نوع | چه چیزی نگه می‌دارد | مثال‌ها |
| ---- | ------------- | -------- |
| **Operational data** | عملیات روزمرهٔ business | **Sales**، **transaction data**، **inventory** |
| **Analytic data** | دادهٔ تجمیعی / تاریخی برای گزارش‌گیری | DWH، BI martها، metricها |

> [!tip] چرا این تفکیک مهم است
> Operational data به **درستی و latency پایین** نیاز دارد؛ analytic data به **حجم و تاریخ**. ترکیب‌شان مسئلهٔ کلاسیک را می‌سازد: queryهای گزارش‌گیری مسیر تراکنش را کند می‌کنند.

## دانش دامنه

> [!quote] از منبع
> Architect **نیازی ندارد هیچ جزئیاتی دربارهٔ دامنه بداند**.

**اما دامنه در نرم‌افزار چیست؟** همان *حوزهٔ business* است که سیستم در آن کار می‌کند — فروش، لجستیک، بانکداری، بازی.

> [!info] چرا به دامنه نیاز نداریم
> چون مثلاً وقتی می‌گوییم **«elasticity»** می‌خواهیم، **مهم نیست** که یک وب‌سایت e-commerce است یا یک بازی آنلاین. **architecture characteristic مستقل از دامنه است** — و همین دقیقاً آن را در بین کسب‌وکارها قابل استفادهٔ مجدد می‌کند. جزئیات دامنه مسئولیت developerهایی است که آن را می‌سازند.

> [!warning] بیش از حد پیش نروید
> Architect به دانش دامنهٔ **کافی** نیاز دارد تا **feasibility** و اولویت‌ها را بسنجد (ببینید [[15 - Expectations of an Architect]]) — فقط جزئیات پیاده‌سازی را نه.

> [!info] بعدی
> همهٔ این ایده‌ها از کجا آمدند → [[18 - Software Architecture History]].

---

**قبلی:** [[16 - Laws of Software Architecture]] · **فهرست:** [[00 - Index]] · **بعدی:** [[18 - Software Architecture History]]

#architecture/architect-role
