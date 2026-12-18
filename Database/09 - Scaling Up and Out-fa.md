---
title: Scaling Up و Scaling Out
lang: fa
dir: rtl
chapter: 9
section: مدل‌های پایگاه داده و Scaling
tags:
  - database
  - scalability
  - performance
created: 2026-11-14
---

> [!abstract] فصل ۰۹ — Scaling up و scaling out
> دو راه برای تحمل رشد: **بزرگ‌تر کردن یک ماشین** (*scaling up*)، یا **افزودن ماشین‌های بیشتر** (*scaling out*).

# ۰۹ — Scaling Up و Out

## دو جهت

> [!info] Scaling up
> **افزایش ظرفیت سرور** برای بهبود performance — CPU بیشتر، RAM بیشتر، دیسک‌های سریع‌تر روی همان ماشین.
> ```text
>   ( 🖥 )   →   ( 🖥🖥🖥 )        same machine, more power
> ```

> [!info] Scaling out
> **افزودن سرورهای بیشتر** برای بهبود performance — کار بین ماشین‌های بسیار پخش می‌شود.
> ```text
>   ( 🖥 )   →   ( 🖥 ) ( 🖥 ) ( 🖥 )     more machines, same size
> ```

## در یک نگاه

| | **Scale up (عمودی)** | **Scale out (افقی)** |
| - | ----------------------- | -------------------------- |
| **تغییر** | ماشین بزرگ‌تر | ماشین‌های بیشتر |
| **سقف** | محدودیت سخت‌افزار — و هزینه سریع‌تر از ظرفیت رشد می‌کند | عملاً بی‌نهایت |
| **پیچیدگی** | کم: application تغییر نمی‌کند | زیاد: replication، sharding، تراکنش‌های توزیع‌شده |
| **نقطهٔ شکست واحد (SPOF)** | هنوز یک ماشین | قابل بقا — از دست دادن یک node کشنده نیست |

> [!tip] چطور به فصل‌های قبلی وصل می‌شود
> **Scaling out** دقیقاً همان چیزی است که *«کار راه دور»* در execution engine (ببینید [[01 - Architecture of DBMS]]) و **replication** را ضروری می‌کند: با سرورهای بیشتر، هماهنگ‌کردن خواندن و نوشتن بین آن‌ها بخش سخت ماجرا می‌شود.

---

**قبلی:** [[08 - Database Types]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Schema and Schemaless]]

#database/scalability
