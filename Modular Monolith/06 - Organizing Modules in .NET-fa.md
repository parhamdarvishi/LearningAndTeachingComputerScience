---
title: سازمان‌دهی ماژول‌ها در .NET
lang: fa
dir: rtl
chapter: 6
section: طراحی مرزها
tags:
  - modular-monolith
  - dotnet
  - aspnet-core
  - solution-structure
created: 2026-12-19
---

> [!abstract] فصل ۶ — طراحی مرزها
> یک Modular Monolith را می‌توان در .NET با **یک host مربوط به ASP.NET Core** و **چند project یا assembly ماژول** پیاده‌سازی کرد. ساختار دقیق projectها به **اندازهٔ اپلیکیشن** و **سبک معماری داخل هر ماژول** بستگی دارد.

# ۶ — سازمان‌دهی ماژول‌ها در .NET

## ساختار نمونهٔ solution

> [!quote] عیناً
> ```text
> src/
>   ├── WebHost/
>   │   └── WebHost.csproj
>   │
>   ├── Modules/
>   │   ├── DoctorManagement/
>   │   │   ├── DoctorManagement.Domain/
>   │   │   ├── DoctorManagement.Application/
>   │   │   ├── DoctorManagement.Infrastructure/
>   │   │   └── DoctorManagement.Contracts/
>   │   │
>   │   ├── AppointmentManagement/
>   │   │   ├── AppointmentManagement.Domain/
>   │   │   ├── AppointmentManagement.Application/
>   │   │   ├── AppointmentManagement.Infrastructure/
>   │   │   └── AppointmentManagement.Contracts/
>   │   │
>   │   └── PaymentManagement/
>   │       ├── PaymentManagement.Domain/
>   │       ├── PaymentManagement.Application/
>   │       ├── PaymentManagement.Infrastructure/
>   │       └── PaymentManagement.Contracts/
>   │
>   └── BuildingBlocks/
> ```
>
> این یک **مثال** است، نه ساختار اجباری. یک ماژول کوچک ممکن است به **یک project جدا برای هر لایه** نیاز نداشته باشد.

> [!tip] نام‌گذاری معنادار
> نام projectها business capability را نشان می‌دهند، نه نوع فنی: `AppointmentManagement.Domain` خواناست، `Application.Domain` نه.

## مسئولیت‌ها داخل یک ماژول

| project | مسئولیت |
| ------- | --------- |
| **Domain** | Entities، value objectها، domain serviceها و business ruleها. |
| **Application** | Use caseها و orchestration در سطح application. |
| **Infrastructure** | دسترسی به database و integrationهای فنی بیرونی. |
| **Contracts** | interfaceهای public، مدل‌های request/response و contractهای integration-event که به سایر ماژول‌ها بیرون داده می‌شوند. |

> [!quote] عیناً
> یک لایهٔ **Presentation** هم می‌تواند به‌ازای هر ماژول سازمان یابد، یا host می‌تواند endpointها را با استفاده از **متدهای ثبت endpoint ارائه‌شده توسط ماژول** map کند.

## Clean Architecture داخل ماژول‌ها

> [!quote] عیناً
> **Clean Architecture** را می‌توان **داخل هر ماژول** برای سازمان‌دهی مسئولیت‌ها و **جهت وابستگی** استفاده کرد.
>
> این مسئله **از Modular Monolith جداست**:
>
> - **Modular Monolith** مرزهای **بین ماژول‌ها** را تعریف می‌کند.
> - **Clean Architecture** مسئولیت‌ها و وابستگی‌ها را **داخل یک ماژول** سازمان می‌دهد.

```text
        بین ماژول‌ها                       داخل یک ماژول
   ┌──────────┐   ┌──────────┐        ┌──────────────────────┐
   │ Module A │   │ Module B │        │ Presentation         │
   └────┬─────┘   └────┬─────┘        │   ▼                  │
        │   contracts  │              │ Application          │
        └──────┬───────┘              │   ▼                  │
               │                      │ Domain               │
          Modular Monolith            │  ▲ (Infrastructure)  │
          = مرزها                    └──┴───────────────────┘
                                         Clean Architecture
```

## Project referenceها

> [!quote] عیناً
> **project referenceها** باید از **ruleهای وابستگی عمدی** پیروی کنند. مثلاً ماژول دیگری نباید برای **دسترسی به database یا repository**، به **project مربوط به Infrastructure** یک ماژول رفرنس بدهد.

> [!warning] ممنوعیت متداول
> رفرنس دادن به `*.Infrastructure` یا `*.Domain` ماژول دیگر، مرز را از بین می‌برد. مسیر درست از طریق `*.Contracts` است — به [[07 - Encapsulation and Dependencies]] نگاه کنید.

## این مسیر به کجا می‌رسد

> [!info] بعدی
> مرزهایی که ساختیم چطور **در C# اعمال** می‌شوند؟ → [[07 - Encapsulation and Dependencies]].

> [!info] مرتبط
> - [[07 - Encapsulation and Dependencies]]
> - [[10 - Registering Modules in ASP.NET Core]]

---

**قبلی:** [[05 - DDD and Bounded Contexts]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Encapsulation and Dependencies]]

#modular-monolith/boundaries
