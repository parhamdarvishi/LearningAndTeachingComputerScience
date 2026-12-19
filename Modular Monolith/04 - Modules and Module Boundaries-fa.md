---
title: ماژول‌ها و مرزهای ماژول
lang: fa
dir: rtl
chapter: 4
section: مبانی و مقایسه
tags:
  - modular-monolith
  - module
  - boundaries
  - cohesion
  - coupling
created: 2026-12-19
---

> [!abstract] فصل ۴ — مبانی و مقایسه
> یک **ماژول** بخشی **منسجم (cohesive)** از اپلیکیشن است که یک **business capability مشخص** را مالک می‌شود و **جزئیات پیاده‌سازی داخلی خود را پنهان** می‌کند. یک مرز خوب، رفتارهای مرتبط را کنار هم می‌گذارد و مسئولیت‌های نامرتبط را از هم جدا می‌کند.

# ۴ — ماژول‌ها و مرزهای ماژول

## تعریف

> [!quote] عیناً
> یک **ماژول** بخشی **cohesive** از یک اپلیکیشن است که یک **business capability مشخص** را مالک می‌شود و **جزئیات پیاده‌سازی داخلی خود را پنهان** می‌کند.
>
> یک مرز ماژولی خوب، رفتارهای مرتبط را کنار هم گروه می‌کند و مسئولیت‌های نامرتبط را از هم جدا نگه می‌دارد.

## ویژگی‌های یک ماژول خوب

| ویژگی | معنا |
| ----- | ---- |
| **High Cohesion** | business ruleها و رفتارهای مرتبط در کنار هم زندگی می‌کنند. |
| **Low Coupling** | ماژول تا حد ممکن کم به سایر ماژول‌ها وابسته است. |
| **Encapsulation** | کلاس‌ها و داده‌های داخلی پنهان‌اند. |
| **Clear Responsibility** | ماژول هدفی دارد که به‌خوبی فهمیده می‌شود. |
| **Explicit Public API** | سایر ماژول‌ها از مجموعه‌ای کوچک از **public contractها** استفاده می‌کنند. |

> [!tip] معیار سریع
> اگر برای توضیح کار ماژول به کلمهٔ **«و»** زیاد نیاز دارید، احتمالاً مرز را اشتباه گذاشته‌اید: «مدیریت پزشک **و** پرداخت **و** ارسال پیام» یک ماژول نیست، سه ماژول است.

## مثال: سیستم نوبت‌دهی

ماژول‌های ممکن عبارت‌اند از:

- Doctor Management
- Appointment Management
- Payment Management
- Notification Management

> [!example] مرز را کجا بکشیم
> مثلاً **Appointment Management** مالک **قواعد رزرو و وضعیت نوبت** است. این ماژول نباید **مالک پروفایل پزشک یا تراکنش‌های پرداخت** بشود.

```text
Appointment Management
   owns: availability, reservation rules, appointment status
   does NOT own: doctor profile, payment transaction
```

## از تقسیم‌بندی صرفاً بر اساس نوع فنی پرهیز کنید

> [!quote] عیناً
> ساختاری مثل `Controllers`، `Services` و `Repositories` در سراسر solution ممکن است code را **از نظر فنی سازمان دهد**، اما لزوماً **ماژول‌های business نمی‌سازد**.
>
> مرزهایی را ترجیح دهید که **business capabilityها را بازتاب می‌دهند**. لایه‌های فنی می‌توانند **داخل هر ماژول** وجود داشته باشند.

```text
 ❌ بر اساس نوع فنی                ✅ بر اساس business capability
 src/                                src/
  ├── Controllers/                     ├── DoctorManagement/
  ├── Services/                        │   ├── Domain/  Application/
  ├── Repositories/                    │   └── Infrastructure/  Contracts/
  └── Entities/                        └── AppointmentManagement/
                                           ├── Domain/  Application/
                                           └── Infrastructure/  Contracts/
```

## مرز ماژول فقط یک folder نیست

> [!quote] عیناً
> پوشه‌های جداگانه **سازمانی** هستند. **project/assemblyهای جدا، visibility محدود (`internal`)، project referenceهای کنترل‌شده و architecture testها** می‌توانند به اعمال مرز کمک کنند.

| ابزار | چه چیزی را اعمال می‌کند |
| ----- | ------------------------ |
| project/assembly جدا | مرز فیزیکی؛ دسترسی تصادفی سخت‌تر می‌شود |
| `internal` | جزئیات پیاده‌سازی از بیرون دیده نمی‌شود |
| project reference محدود | وابستگی تصادفی به Infrastructure/Domain دیگری |
| architecture test | نقض ruleها را در CI می‌گیرد |

> [!info] مرتبط
> - [[05 - DDD and Bounded Contexts]]
> - [[07 - Encapsulation and Dependencies]]

## این مسیر به کجا می‌رسد

> [!info] بعدی
> از کجا بفهمیم یک ماژول کجاست؟ DDD و Bounded Contextها کمک می‌کنند → [[05 - DDD and Bounded Contexts]].

---

**قبلی:** [[03 - Modular Monolith vs Microservices]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - DDD and Bounded Contexts]]

#modular-monolith/foundations
