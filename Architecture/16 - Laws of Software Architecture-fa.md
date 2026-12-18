---
title: قوانین Software Architecture
lang: fa
dir: rtl
chapter: 16
section: نقش Architect
tags:
  - architecture
  - laws
  - trade-offs
created: 2026-11-15
---

> [!abstract] فصل ۱۶ — نقش Architect
> **قانون اول:** همه‌چیز در software architecture یک **trade-off** است. **قانون دوم:** **چرا** مهم‌تر از **چگونه** است. سعی نکنید *بهترین* طراحی را پیدا کنید — برای **کم‌بدترین ترکیب trade-offها** تلاش کنید.

# ۱۶ — قوانین Software Architecture

## دو قانون

> [!important] قوانین
> **قانون اول:** همه‌چیز در software architecture یک **trade-off** است.
> **قانون دوم:** **چرا** مهم‌تر از **چگونه** است.

## قانون اول — همه‌چیز یک trade-off است

> [!quote] از منبع
> در software architecture دنبال **بهترین طراحی** نگردید؛ به‌جایش برای **کم‌بدترین ترکیب trade-offها** تلاش کنید.

| انتخاب | به دست می‌آورید | می‌پردازید |
| ------ | -------- | ------- |
| Microservices | deploy مستقل، مقیاس | network latency، هزینهٔ ops |
| پایگاه دادهٔ مشترک | query ساده، سازگاری | coupling، هماهنگی schema |
| فراخوانی‌های sync | استدلال ساده | زنجیرهٔ availability (**[[33 - Resilience, Service Discovery and Scaling]]**) |
| messaging async | decoupling، performance | سازگاری نهایی (eventual consistency)، debug سخت‌تر |

> [!tip] سبک «بهترین» وجود ندارد
> هر جمله‌ای به شکل *«X بهتر از Y است»* ناقص است. جملهٔ کامل این است: *«X **برای این characteristicها** بهتر از Y است، و **برای آن‌ها** بدتر»* — ببینید [[08 - Architecture Style Catalog]].

## قانون دوم — چرا مهم‌تر از چگونه است

ثبت اینکه چیزی **چگونه** ساخته شد آسان است؛ ثبت اینکه **چرا** آن‌گونه ساخته شد همان چیزی است که تیم بعدی را نجات می‌دهد. تمام دلیل وجود decision recordها همین است:

> [!example] یک decision record
> **Context:** سرویس گزارش‌گیری به دادهٔ جاری سفارش نیاز دارد.
> **Alternatives:** view پایگاه دادهٔ مشترک · فراخوانی sync REST · اشتراک domain event.
> **Choice:** اشتراک domain event (async).
> **Impact:** سازگاری نهایی در گزارش‌ها؛ بدون coupling در زمان اجرا به سرویس سفارش‌ها.

schema کامل → [[30 - Good Decision Attributes]].

> [!info] بعدی
> تنها چیزی که هر معماری به آن خدمت می‌کند → [[17 - The Importance of Data in Architecture]].

---

**قبلی:** [[15 - Expectations of an Architect]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - The Importance of Data in Architecture]]

#architecture/laws
