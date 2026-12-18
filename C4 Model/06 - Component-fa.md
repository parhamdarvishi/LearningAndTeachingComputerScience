---
title: Component
lang: fa
dir: rtl
chapter: 6
section: Componentها
tags:
  - c4-model
  - component
  - interface
created: 2026-11-15
---

> [!abstract] فصل ۶ — Componentها
> یک **component** یک **گروه‌بندی از functionality مرتبط است که پشت یک interface خوش‌تعریف کپسوله شده**. Componentها **به‌صورت جداگانه deploy نمی‌شوند** — **container** واحد deploy است، و همهٔ componentهای داخل یک container در همان process space اجرا می‌شوند.

# ۶ — Component

## تعریف

> [!quote] عیناً
> واژهٔ «component» اصطلاحی به‌شدت چندمعنا در صنعت توسعهٔ software است، اما در C4 model، **یک component یک گروه‌بندی از functionality مرتبط است که پشت یک interface خوش‌تعریف کپسوله شده**. **اگر از زبانی مثل Java یا C# استفاده می‌کنید، ساده‌ترین راه فکر کردن به component این است که مجموعه‌ای از classهای پیاده‌سازی پشت یک interface است.**

## «Component» چه چیزی به شما می‌دهد

| ویژگی | مقدار |
| -------- | ----- |
| **Scope** | داخل **یک** container |
| **Shape** | یک **گروه‌بندی از functionality مرتبط** |
| **Boundary** | یک **interface خوش‌تعریف** |
| **Deployability** | **به‌صورت جداگانه deploy نمی‌شود** |
| **Process** | **داخل process همان container** اجرا می‌شود |
| **Implementation** (OOP) | **مجموعه‌ای از classها و interfaceها** |

> [!danger] هشدار: componentها واحد deploy نیستند
> در C4 model، componentها **واحدهای deploy جداگانه نیستند**. در عوض این **container** است که واحد deploy است. به بیان دیگر، **همهٔ componentهای داخل یک container در همان process space اجرا می‌شوند**.

> [!warning] Packaging یک دغدغهٔ orthogonal است
> جنبه‌هایی مثل **اینکه componentها چطور بسته‌بندی می‌شوند** — **یک component در برابر چند component به ازای هر JAR file، DLL، shared library و غیره** — یک **orthogonal concern** است. C4 component diagram componentها و روابطشان را نشان می‌دهد؛ و عمداً نشانی نمی‌دهد که آن‌ها در کدام assembly، project یا package زندگی می‌کنند.

## روابط داخل یک container

```text
┌─────────────────────────── API Application [Container] ───────────────────────────┐
│                                                                                    │
│  ┌────────────────────┐   uses    ┌──────────────────────────┐                     │
│  │ Sign In Component  │──────────►│ Security Component       │                     │
│  └─────────┬──────────┘           └──────────────────────────┘                     │
│            │ uses                                                                  │
│            ▼                                                                       │
│  ┌────────────────────┐   uses    ┌──────────────────────────┐                     │
│  │ Accounts Component │──────────►│ E-mail Component         │                     │
│  └─────────┬──────────┘           └──────────────────────────┘                     │
│            │ reads / writes                                                        │
└────────────┼───────────────────────────────────────────────────────────────────────┘
             ▼
      [Database]  — a different container
```

> [!tip] چطور componentها را پیدا کنیم
> بر اساس **مسئولیت داخل یک container** گروه‌بندی کنید، نه بر اساس لایهٔ فنی. «Accounts»، «Payments»، «Security»، «Notification» component هستند؛ «Controllers»، «Services»، «Repositories» **لایه (layer)** هستند — component نیستند، چون هر feature از همهٔ آن‌ها عبور می‌کند.

> [!example] در یک container با clean architecture
> **Domain** قواعد را در خود دارد، **Application** use caseها را، **Infrastructure** adapterهای فنی را، و **Presentation** نقاط ورود را. یک component به معنای C4 معمولاً **یک برش عمودی (vertical slice)** از آن لایه‌ها را گروه‌بندی می‌کند — مثلاً «Accounts» = موجودیت accounts + use caseهای accounts + adapter مربوط به accounts.

> [!info] بعدی
> نسبت component با زبان برنامه‌نویسی → [[07 - Component vs Code]].

---

**قبلی:** [[05 - Container - Questions and Answers]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Component vs Code]]

#c4-model/component
