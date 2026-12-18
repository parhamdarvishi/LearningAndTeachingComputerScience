---
title: Decompose by Business Capability
lang: fa
dir: rtl
chapter: 4
section: Decomposition و مهاجرت
tags:
  - microservices
  - decomposition
  - patterns
created: 2026-11-15
---

> [!abstract] فصل ۰۴ — Decomposition و مهاجرت
> مطمئن‌ترین برش برای یک مرز microservice: **سیستم را به سرویس‌هایی تقسیم کنید که با business domainها هم‌راستا هستند**، جایی که هر سرویس یک **business function سرتاسری** را انجام می‌دهد.

# ۰۴ — Decompose by Business Capability

## ایده

> [!quote] Business capability
> سیستم را به سرویس‌هایی تقسیم کنید که با **business domainها** هم‌راستا هستند. هر سرویس یک **business function سرتاسری** را انجام می‌دهد.

«سرتاسری» (end-to-end) کلمهٔ باربر است: سرویس کل جریان قابلیتش را در اختیار دارد — API، منطق و داده — به‌جای اینکه مالک یک برش افقی مثل «لایهٔ persistence» باشد.

## مثال: یک برنامهٔ e-commerce

> [!example] سه capability، سه سرویس
> در یک برنامهٔ e-commerce:

| سرویس | business capability که مالک آن است |
| ------- | --------------------------- |
| `OrderService` | سفارش‌ها را مدیریت می‌کند |
| `ProductService` | محصولات را مدیریت می‌کند |
| `NotificationService` | اعلان‌ها را مدیریت می‌کند |

```text
                 ┌───────────────────────────────────────────┐
   Client ──────►│  OrderService        ── events ──► NotificationService
                 │  (orders + its data)                      │
                 │  ProductService      (products + its data)│
                 └───────────────────────────────────────────┘
        each box: own deployable · own pipeline · own schema
```

دقت کنید که سرویس‌ها `CustomerController`، `CustomerRepository` و `CustomerValidator` **نیستند**. آن‌ها لایه‌اند؛ capability همان است که *«کسب‌وکار می‌تواند یک سفارش بگیرد»* است.

## مزایا (Pros)

| مزیت | چرا برقرار است |
| --- | ------------ |
| **ساختار کسب‌وکار را بازتاب می‌دهد** | نقشهٔ سرویس‌ها مثل org chart و domain model خوانده می‌شود — خوب برای domain-driven design |
| **خودمختاری تیم را تشویق می‌کند** | یک تیم مالک یک capability به‌صورت سرتاسری است، پس می‌تواند بدون پرسیدن از کسی تصمیم بگیرد، بسازد و deploy کند |

> [!success] واقعاً چه چیزی می‌خرید
> یک مرز که **از refactoring جان سالم به در می‌برد**. لایه‌های فنی تغییر می‌کنند (یک ORM جدید، یک transport جدید)؛ business capabilityها نه. بریدن بر اساس capability یعنی مرزهای سرویس شما کم‌نوسان‌ترین چیز در سیستم هستند.

## معایب (Cons)

| عیب | چرا دردناک است |
| --- | ------------ |
| **نیازمند درکی عمیق از domain است** | نمی‌توانید capabilityای را که نفهمیده‌اید نام ببرید — تقسیم، هر شکاف در مدل شما را آشکار می‌کند |
| **تعریف مرزها در ابتدا می‌تواند سخت باشد** | هیچ کامپایلری نیست که بگوید برش اشتباه است؛ در production متوجه می‌شوید |

> [!warning] برش اول معمولاً اشتباه است، و این اشکالی ندارد
> مرزهای capability **کشف** می‌شوند، نه یک‌بار روی whiteboard طراحی. با واضح‌ترین capabilityها شروع کنید، انتظار داشته باشید بعداً دو سرویس را ادغام کنید یا یک aggregate را جابه‌جا کنید، و مطمئن شوید قواعد مالکیت داده چنین جابه‌جایی‌ای را اجازه می‌دهند.

> [!tip] چطور capabilityها را پیدا کنیم
> کسب‌وکار را بخوانید، نه codebase را: *«این شرکت برای پول درآوردن چه می‌کند؟»* فعل‌های آن پاسخ — *سفارش گرفتن*، *بسته ارسال کردن*، *صورت‌حساب کردن از مشتری*، *به خریدار اطلاع دادن* — کاندیداهای شما هستند. سپس مرزها را در برابر **bounded contextهای** پوشهٔ DDD بررسی کنید.

---

**قبلی:** [[03 - Decomposition Pattern]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Strangler Pattern]]

#microservices/decomposition
