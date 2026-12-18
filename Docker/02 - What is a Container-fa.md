---
title: Container چیست
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - docker
  - foundations
  - containers
created: 2026-11-15
---

> [!abstract] فصل ۰۲ — مبانی
> Container یک **واحد on-demand** است که برای deploy کردن یک اپلیکیشن مشخص ساخته می‌شود — و کل هدف آن **تضمین** این است که هر چیزی که یک‌بار build شده، هر کسی بتواند اجرا کند، فارغ از OS و فارغ از اینکه چه dependencyهایی دارد یا ندارد.

# ۰۲ — Container چیست

> [!quote] از منبع — تعریف
> یک واحد on-demand که ممکن است برای deploy کردن یک اپلیکیشن یا environment مشخص توسعه داده شود، **«Docker Container»** نامیده می‌شود. برای برآوردن کامل معیارها از دید یک operating system، می‌تواند یک Ubuntu container، CentOS container و غیره باشد.

## 🟩 ۱. مسئله‌ای که container حل می‌کند

> [!quote] از منبع
> به بیان دیگر، می‌خواهم راهی پیدا کنم که تضمین کنم وقتی اپلیکیشنم build شد، **هر کسی بتواند از آن استفاده کند — فارغ از OSای که دارد، نسخهٔ dependencyای که دارد، یا حتی اینکه آن را دارد یا ندارد.**

| علت «روی ماشین من کار می‌کند» | container چطور آن را حذف می‌کند |
| ------------------------------ | -------------------------- |
| **نسخهٔ OS** متفاوت | image پایه، user-land مربوط به OS را pin می‌کند (`ubuntu:24.04`، `alpine:3.20`، …) |
| **نسخهٔ dependency** متفاوت | dependencyها در زمان build داخل image کپی می‌شوند و با یک digest ثابت می‌شوند |
| dependency **اصلاً نصب نیست** | چیزی روی host نصب نمی‌شود؛ image همه چیز را حمل می‌کند |
| **environment variable / config** متفاوت | `ENV` در Dockerfile به‌همراه فایل‌های compose/env آن را صریح می‌کند |
| «یک نفر سرور مشترک را **patch کرد**» | host فقط برای kernel مشترک است؛ بقیه image است |

```text
   dev machine                 CI runner                 production
   ┌──────────┐               ┌──────────┐              ┌──────────┐
   │  image   │  ── same ──►  │  image   │  ── same ─►  │  image   │
   │  :1.4.2  │   digest      │  :1.4.2  │   digest     │  :1.4.2  │
   └──────────┘               └──────────┘              └──────────┘
```

> [!info] «On-demand»
> container **وقتی لازم شود** ساخته می‌شود و بعد از آن دور انداخته می‌شود. شما آن را هفته‌ها قبل تخصیص نمی‌دهید و تعمیرش نمی‌کنید: آن را با یک نمونهٔ تازه از image **جایگزین** می‌کنید. به همین دلیل «pets vs cattle» توصیف رایجی برای containerها است.

## 🟩 ۲. Container در برابر image و process

| مفهوم | چیست | عمر |
| ------- | ---------- | -------- |
| **Image** | یک بستهٔ لایه‌ای read-only (filesystem + config) | طولانی — ذخیره‌شده در یک registry |
| **Container** | یک *نمونهٔ در حال اجرا* از یک image به‌همراه یک لایهٔ writable | کوتاه — از ثانیه‌ها تا ماه‌ها |
| **Process** | چیزی که واقعاً داخل container اجرا می‌شود | تا وقتی entrypoint اجرا می‌شود |

> [!tip] قاعده‌ای که همه چیز را ساده نگه می‌دارد
> **اگر process اصلی خروج بگیرد، container خارج می‌شود.** container یک «سروری که بالا می‌ماند» نیست؛ بسته‌بندی‌ای دور یک process foreground است. به همین دلیل `nginx` در foreground اجرا می‌شود و اینکه یک container دیتابیس، یک process است.

> [!warning] «Ubuntu container» به معنای «یک ماشین کامل Ubuntu» نیست
> یک container `ubuntu`، **user-land** مربوط به Ubuntu (packageها، `/etc`، کتابخانه‌ها) روی kernel **host** است. نمی‌توانید داخل آن یک kernel module متفاوت load کنید، و یک virtual machine نیست — ببینید [[06 - Virtual Machines vs Containers]].

> [!success] خلاصه
> Container = **یک process ایزوله‌شده** + **filesystem یک image** + **یک لایهٔ writable**. وجودش برای این است که build تکرارپذیر و قابل حمل باشد: *build once, run anywhere* ([[01 - What is Docker]]).

---

**قبلی:** [[01 - What is Docker]] · **بعدی:** [[03 - Brief History of Container Technology]]

#docker/containers
