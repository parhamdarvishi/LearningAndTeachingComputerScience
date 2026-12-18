---
title: C4 Model چیست؟
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - c4-model
  - foundations
  - notation
  - tooling
  - diagrams
created: 2026-11-15
---

> [!abstract] فصل ۱ — مبانی
> C4 model یک **رویکرد «abstraction-first» برای diagramming software architecture** است که بر **مجموعه‌ای کوچک از abstractionهای سلسله‌مراتبی** و **مجموعه‌ای کوچک از diagramهای سلسله‌مراتبی** بنا شده است. این مدل **notation independent** و **tooling independent** است — یادگیری‌اش آسان و برای developer دوستانه است.

# ۱ — C4 Model چیست؟

## چهار ادعا

| ادعا | معنا |
| ----- | ------- |
| **مجموعه‌ای از abstractionهای سلسله‌مراتبی** | software systems، containers، components و code. |
| **مجموعه‌ای از diagramهای سلسله‌مراتبی** | system context، containers، components و code. |
| **Notation independent** | از UML، boxes-and-lines، C4-PlantUML، Mermaid یا Structurizr استفاده کنید — مدل همان است. |
| **Tooling independent** | برای رسم viewها به یک editor یا vendor خاص گره نمی‌خورید. |

> [!quote] تعریف، عیناً
> C4 model یک **رویکرد «abstraction-first» برای diagramming software architecture** است که بر abstractionهایی بنا شده که بازتاب نحوهٔ فکر کردن و ساختن software توسط software architectها و developerهاست. مجموعهٔ کوچک abstractionها و diagram typeها یادگیری و استفاده از C4 model را آسان می‌کند.

## استعارهٔ zoom

```text
        ┌───────────────────────────────────────────────────────────────┐
        │                      Software System                          │
        │   ┌───────────────────────────────────────────────────────┐   │
        │   │                  Container                            │   │
        │   │   ┌─────────────────────────────────────────────┐     │   │
        │   │   │              Component                      │     │   │
        │   │   │   ┌───────────────────────────────────┐     │     │   │
        │   │   │   │             Code                  │     │     │   │
        │   │   │   └───────────────────────────────────┘     │     │   │
        │   │   └─────────────────────────────────────────────┘     │   │
        │   └───────────────────────────────────────────────────────┘   │
        └───────────────────────────────────────────────────────────────┘

        Level 1     Level 2      Level 3       Level 4
        Context     Containers   Components    Code
        ───────────────────────────────────────────────►
                          zoom in
```

> [!info] چرا «abstraction-first»
> شما انتخاب می‌کنید **برای چه کسی diagram می‌کشید** — یک stakeholder غیرفنی، یک developer جدید، یا خودتان در حین debug — و بعد **levelی** را برمی‌دارید که به سؤال او پاسخ می‌دهد. level تعیین‌کنندهٔ abstraction است و abstraction تعیین می‌کند چه چیزی باید در صفحه باشد. کار را با انتخاب shape و arrow شروع نمی‌کنید.

> [!tip] نام
> **C4** = **C**ontext، **C**ontainers، **C**omponents، **C**ode — سطح‌های **۱ تا ۴**، از بیشترین zoom تا کمترین. برای دیدن کلید رنگی سطح‌ها در این پوشه به [[11 - Style Snippet]] مراجعه کنید.

## چهار سطح در یک نگاه

| Level | Diagram | مخاطب | پرسشی که پاسخ می‌دهد |
| :---: | ------- | -------- | ------------------- |
| **۱** | System context | همه، از جمله افراد غیرفنی | چه کسی از سیستم استفاده می‌کند و سیستم با چه چیزهای دیگری حرف می‌زند؟ |
| **۲** | Container | افراد فنی، داخل و خارج تیم | اجزای deployable/runnable کدام‌اند و چطور با هم ارتباط برقرار می‌کنند؟ |
| **۳** | Component | Architectها و Developerها | بلوک‌های ساختمانی اصلی داخل یک container کدام‌اند؟ |
| **۴** | Code | Developerها، وقتی واقعاً لازمش دارید | چه classها / interfaceهایی یک component را پیاده‌سازی می‌کنند؟ |

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - Abstraction]]

#c4-model/foundations
