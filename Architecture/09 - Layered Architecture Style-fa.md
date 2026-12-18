---
title: سبک Layered Architecture
lang: fa
dir: rtl
chapter: 9
section: سبک‌های اصلی معماری
tags:
  - architecture
  - architecture-style
  - layered
  - n-tiered
  - layers-of-isolation
created: 2026-11-15
---

> [!abstract] فصل ۹ — سبک‌های اصلی معماری
> **Layered architecture** (که **n-tiered** هم نامیده می‌شود) یکی از رایج‌ترین سبک‌های معماری است. نقاط قوتش **سادگی، آشنایی و هزینهٔ پایین** است؛ ضعفش این است که یک request باید از هر لایه پایین برود و لایه‌ها می‌توانند نشت کنند.

# ۹ — سبک Layered Architecture

## سبک

> [!important] تعریف
> **Layered architecture**، که به **n-tiered** architecture style هم شناخته می‌شود، یکی از رایج‌ترین سبک‌های معماری است.

Componentها در **لایه‌های افقی منطقی** سازمان می‌یابند، و هر لایه یک **نقش مشخص** در application دارد (مثل *presentation logic* یا *business logic*).

```text
   ┌──────────────────────────────────────────────┐
   │  Presentation Layer                          │  UI, controllers, view models
   ├──────────────────────────────────────────────┤
   │  Business Layer                              │  domain logic, use cases
   ├──────────────────────────────────────────────┤
   │  Persistence Layer                           │  repositories, data access
   ├──────────────────────────────────────────────┤
   │  Database Layer                              │  storage
   └──────────────────────────────────────────────┘
             ▲ requests travel top-down
```

## نقاط قوت

| نقطهٔ قوت | چرا |
| -------- | --- |
| **Simplicity** | یادگیری آسان، توضیح دادن به developerهای تازه آسان. |
| **Familiarity** | تقریباً هر framework *از قبل* لایه‌ای است. |
| **Low cost** | اجزای متحرک کم، ساخت و بهره‌برداری ارزان. |

> [!success] چه وقت انتخاب خوبی است
> applicationهای business داخلی، سیستم‌های پر CRUD، تیم‌های کوچک، و هر محصولی که **time to market** و **simplicity** بالاترین characteristicهای آن است.

## Layers of isolation

> [!important] تعریف
> هر لایه می‌تواند یا **closed** و یا **open** باشد. یک **closed layer** یعنی وقتی یک request به‌صورت top-down از لایه‌ای به لایهٔ دیگر می‌رود، request **نمی‌تواند از هیچ لایه‌ای بپرد** — باید از لایهٔ بلافاصله زیرین خود عبور کند تا به لایهٔ بعدی برسد.

| نوع لایه | رفتار | اثر |
| ---------- | --------- | ------ |
| **Closed** | باید از لایهٔ زیرین عبور کند | Isolation — تغییرها محدود می‌مانند |
| **Open** | می‌تواند skip شود | Performance — hops کمتر، coupling بیشتر |

> [!example] یک لایهٔ open
> علامت‌گذاری لایهٔ *business* به‌عنوان **open** به لایهٔ presentation اجازه می‌دهد از آن رد شود و مستقیم persistence را صدا بزند — سریع‌تر، اما اکنون کد UI می‌تواند به منطق داده نشت کند.

> [!warning] چه چیزی خراب می‌شود
> در عمل *«هر چیز مربوط به infrastructure در پایین‌ترین لایه تمام می‌شود»* و **لایهٔ business به‌شدت به data access couple می‌شود**. پیاده‌سازی data access بدون دست‌زدن به کد business قابل جایگزینی نیست. راه‌حل یک design principle است: **interface** را جایی بگذارید که *استفاده* می‌شود و **implementation** را در لایهٔ بیرونی.

> [!info] بعدی
> سبک monolithic بنیادی دیگر → [[10 - Pipeline Architecture Style]].

---

**قبلی:** [[08 - Architecture Style Catalog]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Pipeline Architecture Style]]

#architecture/styles
