---
title: ابزارها و NDepend
lang: fa
dir: rtl
chapter: 18
section: Appendix
tags:
  - clean-architecture
  - ndepend
  - metrics
  - tooling
created: 2026-11-14
---

> [!abstract] فصل ۱۸ — Appendix
> **NDepend** — ابزاری که **وابستگی‌های** پروژه‌ها و DLLهای یک application را نشان می‌دهد، و **abstractness / instability** هر کدام را رسم می‌کند.

# ۱۸ — ابزارها و NDepend

## منبع چه می‌گوید

> [!quote] NDepend
> ابزاری به نام **NDepend** داریم که در آن می‌توانیم **وابستگی‌های** پروژه‌ها و **DLLهای** یک application را ببینیم.

## در عمل چه چیزی به شما می‌دهد

| قابلیت | به چه سؤالی پاسخ می‌دهد | پیوند به |
| ---------- | --------------- | -------- |
| **Dependency graph** | کدام پروژه/DLL به کدام ارجاع می‌دهد | [[04 - The Dependency Rule]] |
| **نمودار Abstractness vs Instability** | آیا یک package در *Zone of Pain* است یا *Zone of Uselessness*؟ | [[16 - Stable Dependency and Stable Abstraction]] |
| **Namespaceها / typeهای استفاده‌شده** | کدام `using`ها واقعاً از یک مرز عبور می‌کنند | [[17 - Principle of Package Cohesion]] |
| **قواعد CQLinq** | «Domain نباید از EF Core استفاده کند»، اجراشده در CI | — |
| **بدهی / متریک‌های کد** | روند پیچیدگی و coupling در هر release | — |

> [!example] نمودار منبع
> ```text
>   Project: AuctionManagement.RestApi
>   ─────────────────────────────────────
>   Abstractness        < 0
>   Instability Dist.   < 0 4
>   (distance from the main sequence A + I = 1)
> ```
> یک **فاصله از main sequence** منفی یعنی package در **سمت اشتباه** نشسته: یا برای میزان پایداری‌اش زیادی concrete است، یا برای میزان جدایی‌اش زیادی abstract.

> [!tip] یک قاعده که اول از همه ارزش اجرا دارد
> یک قاعدهٔ CQLinq — یا صرفاً یک **unit test روی ارجاع‌های assembly** — که وقتی `Domain` یا `Application` به `Microsoft.EntityFrameworkCore`، `Microsoft.AspNetCore.*` یا `Infrastructure` ارجاع می‌دهد build را fail کند. ارزان است، و از کل معماری محافظت می‌کند.

> [!info] جایگزین‌ها
> Roslyn analyzerها (`NetArchTest`، `ArchUnitNET`)، diagramهای داخلی **Solution Architecture**، یا یک بازبینی سادهٔ `.csproj` — NDepend کامل‌ترین است، نه تنها گزینه.

> [!info] بعدی
> استایل‌دهی اختیاری برای این پوشه: [[19 - Style Snippet]].

---

**قبلی:** [[17 - Principle of Package Cohesion]] · **فهرست:** [[00 - Index]] · **بعدی:** [[19 - Style Snippet]]

#clean-architecture/tooling
