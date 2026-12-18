---
title: سبک Microkernel Architecture
lang: fa
dir: rtl
chapter: 11
section: سبک‌های اصلی معماری
tags:
  - architecture
  - architecture-style
  - microkernel
  - plug-in
created: 2026-11-15
---

> [!abstract] فصل ۱۱ — سبک‌های اصلی معماری
> سبک **microkernel** (که **plug-in architecture** هم نامیده می‌شود) سیستم را به یک **core system کوچک** به‌علاوهٔ **componentهای plug-in مستقل** می‌شکند. مناسب **applicationهای product-based** است — بسته‌بندی‌شده، دانلود و نصب‌شده به‌صورت یک deployment monolithic واحد، که معمولاً به‌عنوان محصول third-party روی سایت مشتری نصب می‌شود.

# ۱۱ — سبک Microkernel Architecture

## سبک

> [!important] تعریف
> **microkernel architecture style** (که به آن **plug-in architecture** هم می‌گویند) چند دهه پیش ابداع شد و امروز هم به‌وسعت استفاده می‌شود. برای **applicationهای product-based** مناسب است — بسته‌بندی و برای دانلود و نصب به‌عنوان یک **deployment واحد و monolithic** عرضه می‌شود، که معمولاً به‌عنوان محصول third-party روی سایت مشتری نصب می‌شود.

```text
      plug-in            ┌──────────────────────┐            plug-in
   ┌───────────┐         │                      │         ┌───────────┐
   │ Component │◄───────►│      Core System     │◄───────►│ Component │
   └───────────┘         │  (shared, stable,    │         └───────────┘
   ┌───────────┐         │   minimal logic)     │         ┌───────────┐
   │ Component │◄───────►│                      │◄───────►│ Component │
   └───────────┘         └──────────────────────┘         └───────────┘
```

## دو نوع core

| نوع core | چطور شکسته می‌شود | چه وقت استفاده کنیم |
| --------- | --------------- | -------- |
| **Layered core (technically partitioned)** | بر اساس نقش فنی (presentation، business، persistence) | Variability در همهٔ لایه‌ها پخش است |
| **Modular core (domain partitioned)** | یک module برای هر دامنهٔ business | Variability در قابلیت هر دامنه است |

```text
   Layered core                       Modular core
   ────────────                       ────────────
   Presentation Layer                 ┌────────┐  ┌────────┐
   ─────────────────                  │ Domain │  │ Domain │
   Business Layer                     └────────┘  └────────┘
   ─────────────────                  ┌────────┐  ┌────────┐
   Persistence Layer                  │ Domain │  │ Domain │
                                      └────────┘  └────────┘
```

## Characteristics

| نقطهٔ قوت | هزینه |
| -------- | ---- |
| افزودن / حذف variantها **بدون دست‌زدن به core** | قراردادهای plug-in باید از ابتدا طراحی شوند |
| core کوچک، پایدار، testable | plug-inها هنوز می‌توانند host را بشکنند |
| سفارشی‌سازی تدریجی برای هر مشتری | variantهای زیاد = buildهای زیاد برای verify |

> [!example] کجا از قبل آن را می‌بینید
> IDEها (Eclipse، افزونه‌های VS Code)، مرورگرها، پلتفرم‌های CMS، محصولات ERP با module، game engineها.

> [!warning] قرارداد همان architecture است
> اگر interface plug-in در هر release عوض شود، سبک به یک monolith معمولی فرو می‌ریزد. **core API** را کمینه، نسخه‌دار و به‌شدت پایدار نگه دارید.

> [!info] بعدی
> سبک distributed عمل‌گرا → [[12 - Service-Based Architecture Style]].

---

**قبلی:** [[10 - Pipeline Architecture Style]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Service-Based Architecture Style]]

#architecture/styles
