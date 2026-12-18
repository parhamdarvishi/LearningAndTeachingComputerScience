---
title: Architecture Characteristics
lang: fa
dir: rtl
chapter: 6
section: Characteristics
tags:
  - architecture
  - characteristics
  - ilities
  - criteria
created: 2026-11-15
---

> [!abstract] فصل ۶ — Characteristics
> یک راه‌حل نرم‌افزاری از **domain requirements** *و* **architecture characteristics** تشکیل شده است. یک architecture characteristic باید **سه معیار** را برآورده کند: یک **دغدغهٔ طراحی غیردامنه‌ای** را مشخص کند، **بر جنبهٔ ساختاری** طراحی تأثیر بگذارد، و **برای موفقیت application حیاتی یا مهم** باشد.

# ۶ — Architecture Characteristics

## چرا وجود دارند

> [!quote] از منبع
> یک راه‌حل نرم‌افزاری از **domain requirements و architecture characteristics هر دو** تشکیل شده است.

**Domain requirements** توصیف می‌کنند *چه چیزی* business می‌خواهد (*«مشتری می‌تواند سفارش ثبت کند»*). **Architecture characteristics** توصیف می‌کنند سیستم باید کارها را *چقدر خوب* انجام دهد (*«باید از خرابی یک node جان سالم به در ببرد»*، *«باید زیر بار سریع بماند»*). هیچ‌کدام اختیاری نیستند.

## سه معیار

> [!important] یک architecture characteristic سه معیار را برآورده می‌کند
> ۱. **یک دغدغهٔ طراحی غیردامنه‌ای را مشخص می‌کند.**
> ۲. **بر جنبهٔ ساختاری طراحی تأثیر می‌گذارد.**
> ۳. **برای موفقیت application حیاتی یا مهم است.**

| # | معیار | با این بسنجید |
| :-: | --------- | ------------ |
| ۱ | غیردامنه‌ای | *این دربارهٔ business است یا دربارهٔ سیستم؟* |
| ۲ | تأثیر ساختاری | *نادیده‌گرفتنش componentها، مرزها یا deployment را عوض می‌کند؟* |
| ۳ | حیاتی برای موفقیت | *بدون آن پروژه شکست می‌خورد؟* |

> [!example] اعمال آزمون
> *«رابط کاربری باید dark mode داشته باشد»* → **نه** یک architecture characteristic (domain/UX، بدون تأثیر ساختاری، حیاتی نیست).
> *«سیستم باید در طول failover پایگاه داده در دسترس بماند»* → **هست** یک architecture characteristic (غیردامنه‌ای، replication و componentهای failover را اجباری می‌کند، حیاتی برای business).

## انواع characteristics

| نوع | توضیح کوتاه | یادداشت |
| ---- | ----------------- | ---- |
| **Operational** | سیستم *در زمان اجرا چطور رفتار می‌کند* | [[07 - Architecture Characteristics Types]] |
| **Structural** | سیستم *چطور ساخته، نصب و تحول می‌یابد* | [[07 - Architecture Characteristics Types]] |
| **Cross-cutting** | دغدغه‌هایی که *از عرض* هر لایه می‌گذرند | [[07 - Architecture Characteristics Types]] |

> [!warning] characteristics مبهم بی‌فایده‌اند
> *«سیستم باید سریع باشد»* را نمی‌توان طراحی یا تست کرد. **«زمان پاسخ percentile ۹۵ زیر ۲۰۰ms با ۵٬۰۰۰ کاربر هم‌زمان»** را می‌توان. هر characteristic را **قابل اندازه‌گیری** کنید — ببینید [[14 - Asynchronous Capabilities and Variance]] برای وقتی که نمی‌توان برآورده‌اش کرد.

> [!info] بعدی
> فهرست کامل `-ilities`، دسته‌بندی‌شده بر اساس نوع → [[07 - Architecture Characteristics Types]].

---

**قبلی:** [[05 - Modularity]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Architecture Characteristics Types]]

#architecture/characteristics
