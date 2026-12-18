---
title: Software Architecture چیست
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - architecture
  - foundations
  - definition
created: 2026-11-15
---

> [!abstract] فصل ۱ — مبانی
> برای software architecture **یک مسیر واحد** وجود ندارد، و صنعت هم تعریف خوبی برای آن ندارد. تعریف کاری این مطالب از **چهار بُعد** ساخته شده است: **structure**، **architecture characteristics**، **architecture decisions** و **design principles**. گفتن جملهٔ *«این یک microservices architecture است»* فقط **structure** را توصیف می‌کند — نه architecture را.

# ۱ — Software Architecture چیست

## مسیری وجود ندارد

> [!quote] جملهٔ آغازین
> برای software architecture **هیچ مسیری** وجود ندارد. صنعت تعریف خوبی برای software architecture ندارد.
>
> **Ralph Johnson:** *«Architecture دربارهٔ چیزهای مهم است… هر چه که آن‌ها باشند.»*

این مطالب عمداً از **تکه‌های** بسیار شروع می‌شود، نه از یک تعریف کتاب‌درسی: big design up front، تلهٔ *last 10% up front*، anti-patternها، fitness functionها، appropriate coupling، evolutionary architecture، enterprise integration patternها، سبک‌های service-based / service-oriented / space-based / microservice و غیره. همهٔ این‌ها تلاش‌هایی برای پاسخ به یک سؤال از زوایای مختلف‌اند.

## دو تعریف کلاسیک

| # | تعریف | بر چه چیزی تأکید دارد |
| :-: | ---------- | ------------------ |
| ۱ | Software architecture به‌عنوان **blueprint سیستم**. | خود *نقشه* — اجزا چه هستند و چطور کنار هم قرار می‌گیرند. |
| ۲ | Software architecture به‌عنوان **roadmap توسعهٔ سیستم**. | *مسیر* — تیم به کجا می‌رود و به چه ترتیبی. |

> [!info] ریشه‌شناسی Soft *ware*
> **Soft** ⇒ *به‌راحتی تغییرپذیر*. **Ware** ⇒ *محصول*.
> Architecture همان بخشی از محصول است که **تغییرش گران** می‌ماند — و دقیقاً به همین دلیل باید زودهنگام درباره‌اش تصمیم گرفته شود و با دقت توجیه شود.

## چهار بُعد

```text
                ┌──────────────────────────────────────────┐
                │            SOFTWARE ARCHITECTURE         │
                ├──────────────────┬───────────────────────┤
                │  1. STRUCTURE    │ 2. ARCHITECTURE       │
                │  components,     │    CHARACTERISTICS    │
                │  styles, layers  │  -ilities (ops, ...)  │
                ├──────────────────┼───────────────────────┤
                │  3. ARCHITECTURE │ 4. DESIGN             │
                │     DECISIONS    │    PRINCIPLES         │
                │  rules & laws    │  guidelines for teams │
                └──────────────────┴───────────────────────┘
```

| بُعد | به چه سؤالی پاسخ می‌دهد | کجا پوشش داده شده |
| --------- | ------------------- | ---------- |
| **Structure** | *اجزا و سبک چه هستند؟* | [[08 - Architecture Style Catalog]] |
| **Architecture characteristics** | *سیستم باید کدام `-ilities` را برآورده کند؟* | [[06 - Architecture Characteristics]] |
| **Architecture decisions** | *کدام قوانین را هیچ‌کس نباید بشکند؟* | [[02 - Architecture Decisions]] |
| **Design principles** | *چه راهنمایی‌ای انتخاب‌های روزمره را شکل می‌دهد؟* | [[02 - Architecture Decisions]] |

## «Architecture شما چیست؟»

> [!question] پاسخ کلاسیک مصاحبه
> *«یک microservices architecture است.»*
>
> اینجا architect **فقط دارد دربارهٔ structure** سیستم صحبت می‌کند، **نه architecture** سیستم. دانستن **architecture characteristics**، **architecture decisions** و **design principles** **نیز لازم است** تا معماری سیستم را کامل بفهمیم.

> [!warning] تله
> نام‌بردن از یک سبک، ساده‌ترین — و کم‌اطلاع‌رسان‌ترین — بخش پاسخ است. دو تیم می‌توانند هر دو بگویند *«microservices»* و در نهایت دو معماری کاملاً متفاوت داشته باشند، چون **characteristicها**، **decisionها** و **principleهایشان** فرق دارد.

> [!tip] یک پاسخ بهتر
> *«یک structure **service-based** است، بهینه‌شده برای **scalability** و **availability**، با این تصمیم که **فقط لایهٔ business و services می‌تواند به لایهٔ persistence دسترسی داشته باشد**، و این اصل که **سرویس‌ها هر وقت ممکن است به‌صورت async ارتباط برقرار کنند**.»*

> [!info] بعدی
> اولین بُعدی که از structure فراتر می‌رود، با قوانین تعیین می‌شود → [[02 - Architecture Decisions]].

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - Architecture Decisions]]

#architecture/foundations
