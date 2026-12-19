---
title: EF Core در برابر Dapper (قسمت ۲)
lang: fa
dir: rtl
chapter: 88
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
  - dapper
  - performance
created: 2026-12-19
---

> [!abstract] فصل ۸۸ — Entity Framework
> قسمت ۲: انتزاع پایین چه معنایی دارد، و مقایسهٔ **performance**.

# ۸۸ — کدام ORM برای پروژهٔ .NET شما بهتر است؟ — قسمت ۲

## انتزاع حداقلی چه معنایی دارد

> این یعنی **کنترل بیشتری روی SQL queryهایی** که اجرا می‌شوند خواهید داشت، که می‌تواند مفید باشد اگر می‌خواهید **performance queryهایتان را بهینه کنید**.

> با این حال، همچنین یعنی باید **ساختار database زیرین را به‌خوبی بفهمید** و **با SQL خام راحت باشید**.

## ۲. Performance

> **Dapper انتزاع کمتری ارائه می‌دهد و می‌تواند در اجرای queryهای پیچیده سریع‌تر از EF Core باشد.**

> **Dapper SQL queryهایی را که از کدتان ارائه می‌دهید اجرا می‌کند**، در حالی که **EF Core آن‌ها را بر اساس مدل داده‌ای که تعریف کرده‌اید تولید می‌کند**.

> هرچند **EF 8 پشتیبانی SQL خام خواهد داشت**، مشابه Dapper، **performance هنوز هم‌سطح نیست**.

> ارزش اشاره دارد که **تفاوت performance بین EF Core و Dapper همیشه قابل‌توجه نیست**، و در بعضی موارد **EF Core می‌تواند به‌همان سرعت Dapper باشد**.

## خلاصه

| سناریو | برندهٔ محتمل |
| -------- | ------------- |
| CRUD ساده بر اساس primary key | مساوی (EF Core ممکن است به‌خاطر tracking/caching سریع‌تر باشد) |
| query گزارش‌گیری پیچیده با چند join | **Dapper** (تخصیص کمتر، بدون tracking) |
| projectionهای بزرگِ «خواندن ۱۰۰ هزار ردیف» | **Dapper** با `Query<T>` |
| نوشتن با entityهای مرتبط بسیار | **EF Core** (change tracking، batching) |
| micro-benchmark یک SELECT | حاشیه‌ای — اغلب در حد نویز |

## نقاط داغ معمول در EF Core

| مشکل | راه‌حل |
| ------- | --- |
| Change tracking روی queryهای فقط-خواندنی | `.AsNoTracking()` |
| over-fetch ستون‌ها | `.Select(p => new Dto { ... })` |
| queryهای **N+1** | `.Include()` یا یک projection |
| client-side evaluation | مطمئن شوید predicate به SQL ترجمه می‌شود |
| بار کردن graphهای عظیم | split query / pagination |

> [!tip] پاسخ عملی
> با دادهٔ واقعی و queryهای واقعی اندازه بگیرید. «Dapper سریع‌تر است» برای *بعضی* queryها درست و برای بعضی غلط است — و EF Core برای بقیهٔ codebase به‌طور چشمگیری **پربازده‌تر** است.

---

**قبلی:** [[87 - EF Core vs Dapper (Part 1)]] · **بعدی:** [[89 - EF Core vs Dapper (Part 3)]]

#rest-api/ef-core
