---
title: Traditional Monolith در برابر Modular Monolith
lang: fa
dir: rtl
chapter: 2
section: مبانی و مقایسه
tags:
  - modular-monolith
  - monolith
  - comparison
  - architecture
created: 2026-12-19
---

> [!abstract] فصل ۲ — مبانی و مقایسه
> هر دو معماری عموماً به‌صورت **یک اپلیکیشن** deploy می‌شوند. تفاوت اصلی‌شان در **نحوهٔ سازمان‌دهی code و وابستگی‌ها** است: مونولیت سنتی ممکن است حول **لایه‌های فنی یا کد مشترک** شکل بگیرد، در حالی که Modular Monolith **ماژول‌های صریح** با مرزهای عمدی می‌سازد.

# ۲ — Traditional Monolith در برابر Modular Monolith

## مقایسه

| جنبه | Traditional Monolith | Modular Monolith |
|---|---|---|
| Deployment | یک واحد | یک واحد |
| ساختار داخلی | ممکن است حول لایه‌های فنی یا کد مشترک سازمان یابد | سازمان‌یافته به ماژول‌های صریح |
| مرزها | اغلب ضمنی یا ضعیف | عمدی و اعمال‌شده |
| وابستگی‌ها | می‌تواند به‌شدت coupled شود | باید از ruleهای صریح پیروی کند |
| دسترسی به داده | اغلب مشترک بین featureها | مالکیت داده به ماژول‌ها تخصیص می‌یابد |
| اثر تغییر | تغییرها می‌توانند در کل codebase پخش شوند | مرزها هدف‌شان محدودکردن اثر تغییر است |

> [!tip] یک ردیف را بخوان
> در **هر دو** ردیفِ Deployment، پاسخ «یک واحد» است. تفاوت از ردیف **مرزها** شروع می‌شود: در مونولیت سنتی مرزها اتفاقی‌اند و در Modular Monolith **قراردادی** و **قابل‌تست**.

## مونولیت سنتی

> [!quote] عیناً
> یک مونولیت سنتی می‌تواند به‌صورت یک اپلیکیشن ساده شروع شود. با رشد featureها، business logic ممکن است در **shared serviceها، repositoryها و جدول‌های database** پراکنده شود.
>
> بدون مرزهای روشن، یک feature ممکن است به **جزئیات پیاده‌سازی داخلی feature دیگری** وابسته شود.

```text
Traditional Monolith — features روی هم می‌افتند
   Feature A ──┐
               ├──► Shared Service ──► Shared Table
   Feature B ──┘
        │
        └──► Feature C (جزئیات داخلی A را می‌خواند)
```

## Modular Monolith

> [!quote] عیناً
> یک Modular Monolith **مدل تک‌deployment** را حفظ می‌کند، اما **مرزهای صریح** را معرفی می‌کند. هر ماژول یک **business capability مشخص** را مالک است و تنها **قابلیتی را که سایر ماژول‌ها لازم دارند** بیرون می‌دهد.

```text
Modular Monolith — مرزها صریح‌اند
   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
   │  Module A   │   │  Module B   │   │  Module C   │
   │  DB schema  │   │  DB schema  │   │  DB schema  │
   └──────┬──────┘   └──────┬──────┘   └──────┬──────┘
          └──────────── contract ──────────────┘
```

## تمایز مهم

> [!quote] عیناً
> یک مونولیت سنتی **لزوماً بد طراحی نشده** است، و یک Modular Monolith **به‌طور خودکار خوب طراحی نمی‌شود**. Modularity به **کیفیت و اعمال مرزها** بستگی دارد، نه به نام یا ساختار پوشه‌ها.

> [!warning] نام، معماری نمی‌سازد
> نامیدن یک پروژه «Modular Monolith» یا ساختن پوشه‌هایی به نام ماژول، به‌خودی‌خود چیزی را modular نمی‌کند. آنچه مهم است **ruleهای قابل‌اعمال** است: `internal`، project referenceهای کنترل‌شده و architecture testها.

## این مسیر به کجا می‌رسد

> [!info] بعدی
> پس چه زمانی به‌جای این معماری سراغ Microservices برویم؟ → [[03 - Modular Monolith vs Microservices]].

---

**قبلی:** [[01 - What is a Modular Monolith]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - Modular Monolith vs Microservices]]

#modular-monolith/foundations
