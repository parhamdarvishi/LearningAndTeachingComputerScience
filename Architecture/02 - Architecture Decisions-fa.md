---
title: Architecture Decisions
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - architecture
  - foundations
  - architecture-decision
  - design-principles
created: 2026-11-15
---

> [!abstract] فصل ۲ — مبانی
> **Architecture decisions** **قوانین** ساخت یک سیستم را تعریف می‌کنند. آن‌ها constraintهایی هستند که کل تیم باید رعایت کند — مثلاً *«فقط لایهٔ business و services می‌تواند به لایهٔ persistence دسترسی داشته باشد»*. **Design principles** نرم‌ترند: آن‌ها *guideline* هستند، نه قانون.

# ۲ — Architecture Decisions

## تعریف

> [!important] تعریف
> عامل بعدی که software architecture را تعریف می‌کند **architecture decisions** است. Architecture decisions **قوانین نحوهٔ ساخت یک سیستم** را تعریف می‌کنند.

```text
        ┌───────────────┐   ┌───────────────┐   ┌───────────────┐
        │ Presentation  │   │  Business /   │   │  Persistence  │
        │   Layer       │   │ Service Layer │   │    Layer      │
        └───────────────┘   └───────┬───────┘   └───────▲───────┘
                                    │                   │
                                    └───────────────────┘
              ✔ Only the business and services layer can access
                the persistence layer
```

> [!quote] قاعده، عیناً از منبع
> **فقط لایهٔ business و services می‌تواند به لایهٔ persistence دسترسی داشته باشد.**

لایهٔ presentation **نباید** مستقیم با پایگاه داده حرف بزند — باید از لایهٔ business/service عبور کند. این یک جمله، یک architecture decision است: هر component آینده، هر developer و هر pull request را محدود می‌کند.

## Decision در برابر principle

| جنبه | Architecture decision | Design principle |
| ------ | --------------------- | ---------------- |
| ماهیت | یک **قانون** — باید / نباید | یک **راهنما** — هر وقت ممکن بود |
| مالک | Architect | Architect، که تیم اجرا می‌کند |
| مثال | *فقط لایهٔ business به persistence دست می‌زند.* | *از messaging async بین سرویس‌ها برای افزایش performance استفاده کنید.* |
| اگر نقض شود | Architecture نقض شده است | یک trade-off مستند می‌شود |

> [!example] یک principle، نه decision
> *«هر وقت ممکن بود، از messaging async بین سرویس‌ها برای افزایش performance بهره ببرید.»*
> واژه‌های **هر وقت ممکن بود** آن را یک **principle** می‌کند: فراخوانی async ترجیح دارد، اما فراخوانی همگام (sync) هم وقتی توجیه دارد مجاز است.

## چرا مهم هستند

> [!tip] نوشتن decisionها ارزان است، نادیده‌گرفتنشان گران
> یک قاعدهٔ یک‌خطی ماه‌ها گفت‌وگوی *«چه کسی تصمیم گرفت از controller به پایگاه داده query بزنیم؟»* را جلوگیری می‌کند. قاعده را زودهنگام بنویسید و **context**، **alternatives** و **impact** را ثبت کنید — ببینید [[30 - Good Decision Attributes]].

> [!warning] تصمیم‌های بیش از حد
> هر تصمیم آزادی را کم می‌کند. فهرست را کوتاه نگه دارید و هر مورد را واقعاً **architectural** کنید — مرزهای component، مالکیت داده، سبک ارتباط، محدودیت‌های deployment — نه جزئیات framework.

> [!info] بعدی
> Decisionها در خلأ رخ نمی‌دهند: architect برای یافتنشان به یک طرز فکر خاص نیاز دارد → [[03 - Architectural Thinking]].

---

**قبلی:** [[01 - What is Software Architecture]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - Architectural Thinking]]

#architecture/foundations
