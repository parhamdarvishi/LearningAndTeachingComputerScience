---
title: Storage Engine
lang: fa
dir: rtl
chapter: 2
section: معماری یک DBMS
tags:
  - database
  - internals
  - storage-engine
  - transactions
created: 2026-11-14
---

> [!abstract] فصل ۰۲ — Storage engine
> قلب تپندهٔ پایگاه داده برای **مدیریت فیزیکی داده**: **transaction manager**، **lock manager**، **access methodها**، **buffer manager** و **recovery manager**.

# ۰۲ — Storage Engine

## ۳. ذخیره‌سازی (لایهٔ فیزیکی)

این بخش پایگاه داده است که به بایت‌های واقعی روی سخت‌افزار واقعی دست می‌زند. از پنج جزء حیاتی ساخته شده است.

| جزء | مسئولیت |
| --------- | -------------- |
| **Transaction Manager** | تضمین می‌کند تراکنش‌ها **سازگار (consistently)** اجرا شوند — مثلاً طبق اصول **ACID** — و پایگاه داده هرگز در وضعیت *ناسازگار* (خراب) نیفتد. |
| **Lock Manager** | از تداخل **هم‌زمان (concurrent)** جلوگیری می‌کند — مثلاً اگر دو نفر بخواهند هم‌زمان یک رکورد را تغییر دهند. |
| **Access Methods** | داده **روی دیسک چطور سازمان می‌یابد** — مثلاً با ساختار **B-Tree** یا **LSM-Tree**. |
| **Buffer Manager** | داده‌های پرکاربرد را در **حافظه (RAM)** نگه می‌دارد تا سیستم سریع بماند. |
| **Recovery Manager** | پس از یک خرابی (مثلاً قطع برق) پایگاه داده را با استفاده از **log** به آخرین وضعیت **سالم** برمی‌گرداند. |

> [!info] تراکنش و قفل با هم کار می‌کنند
> `Transaction Manager` + `Lock Manager` یک تیم‌اند: همکاری آن‌ها است که **concurrency control** را واقعاً رخ می‌دهد.

> [!tip] یکپارچگی منطقی در برابر یکپارچگی فیزیکی
> **transaction manager** از یکپارچگی *منطقی* محافظت می‌کند (همه‌یا‌هیچ، بدون وضعیت بینابینی)، در حالی که **lock manager** از یکپارچگی *فیزیکی* محافظت می‌کند (دو نویسنده هرگز سطرهای یکدیگر را بازنویسی نمی‌کنند).

> [!warning] چرا access methodها مهم‌اند
> دسترسی به دیسک **کند** است. access methodها تعیین می‌کنند که engine چند بار مجبور است به درِ دیسک بکوبد — هر چه کمتر، سیستم سریع‌تر.

---

**قبلی:** [[01 - Architecture of DBMS]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - Memory vs Disk-Based DBMS]]

#database/storage-engine
