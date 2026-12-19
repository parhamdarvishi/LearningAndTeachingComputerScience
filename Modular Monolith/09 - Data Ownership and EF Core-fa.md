---
title: مالکیت داده و EF Core
lang: fa
dir: rtl
chapter: 9
section: پیاده‌سازی
tags:
  - modular-monolith
  - ef-core
  - data-ownership
  - transactions
created: 2026-12-19
---

> [!abstract] فصل ۹ — پیاده‌سازی
> یک Modular Monolith می‌تواند **یک database فیزیکی** داشته باشد، در حالی که **مالکیت داده را به‌ازای هر ماژول** جدا نگه می‌دارد. اصل مهم این است که **هر ماژول داده خودش را مالک است و کنترل می‌کند** و سایر ماژول‌ها به‌جای خواندن و نوشتن مستقیم جدول‌های آن، از **public contractها** استفاده می‌کنند.

# ۹ — مالکیت داده و EF Core

> [!quote] عیناً
> یک Modular Monolith می‌تواند **یک database فیزیکی** استفاده کند، در حالی که **مالکیت داده را به‌ازای هر ماژول** جدا نگه می‌دارد.
>
> اصل مهم این است:
>
> > **هر ماژول داده خودش را مالک است و کنترل می‌کند. سایر ماژول‌ها باید به‌جای خواندن یا نوشتن مستقیم جدول‌های آن، از public contractهای آن استفاده کنند.**

## یک DbContext جدا برای هر ماژول

> [!quote] عیناً
> در **Entity Framework Core**، هر ماژول می‌تواند `DbContext` خودش را تعریف کند.
>
> ```csharp
> public sealed class AppointmentDbContext : DbContext
> {
>     public AppointmentDbContext(
>         DbContextOptions<AppointmentDbContext> options)
>         : base(options)
>     {
>     }
>
>     protected override void OnModelCreating(ModelBuilder modelBuilder)
>     {
>         modelBuilder.HasDefaultSchema("appointments");
>     }
> }
> ```
>
> **Doctor Management** می‌تواند context و schema خودش را داشته باشد:
>
> ```csharp
> protected override void OnModelCreating(ModelBuilder modelBuilder)
> {
>     modelBuilder.HasDefaultSchema("doctors");
> }
> ```

```text
یک database فیزیکی — schemaها مالکیت را نشان می‌دهند
┌───────────────────────────────────────────────────┐
│                    ShopDb                         │
│  ┌────────────────────┐   ┌────────────────────┐  │
│  │  schema: doctors   │   │ schema: appointments│ │
│  │  DoctorDbContext   │   │ AppointmentDbContext│ │
│  └────────────────────┘   └────────────────────┘  │
│  ┌────────────────────┐                           │
│  │  schema: payments  │                           │
│  └────────────────────┘                           │
└───────────────────────────────────────────────────┘
```

## تمایزهای مهم

> [!quote] عیناً
> - **`DbContext`های جدا** به‌طور خودکار **database فیزیکی جدا** نمی‌سازند.
> - **schemaهای جدا** سازمان‌دهی منطقی فراهم می‌کنند و می‌توانند به روشن‌شدن **مالکیت** کمک کنند.
> - **یک schema به‌تنهایی مرز ماژول را اعمال نمی‌کند.** **ruleهای سطح code** هم باید رعایت شوند.
> - از **joinهای بین‌ماژولی و دسترسی مستقیم به جدول** که ماژول‌ها را به **persistence model یکدیگر** coupled می‌کند پرهیز کنید.

| ابزار | چه چیزی را می‌گیرد — و چه چیزی را نه |
| ----- | ------------------------------------- |
| `DbContext` جدا | مرز در سطح code — اما یک database فیزیکی مشترک است |
| schema جدا | وضوح مالکیت — اما تا وقتی code به آن احترام بگذارد |
| architecture test | دسترسی مستقیم و referenceهای ممنوع (سطح تعامل) |

## تراکنش‌ها (Transactions)

> [!quote] عیناً
> ماژول‌ها در **یک process و یک database رابطه‌ای** ممکن است گاهی در یک **تراکنش مشترک database** شرکت کنند. با این حال، **به‌اشتراک‌گذاری بیش از حد تراکنش‌ها می‌تواند coupling شدید ایجاد کند**.
>
> **مالکیت روشن و workflowهای صریح application** را ترجیح دهید. اگر یک **فرایند business از چند ماژول عبور می‌کند**، آگاهانه تصمیم بگیرید که **consistency و مدیریت شکست** چطور باید کار کند.

> [!warning] تراکنش، مرزها را نرم می‌کند
> اشتراک تراکنش بین ماژول‌ها آسان به نظر می‌رسد، اما معمولاً به این معنا است که **یک ماژول به جزئیات database ماژول دیگر دست زده** — و همین مرز را از بین می‌برد.

> [!tip] تصمیم‌های روشن برای فرایندهای چندماژولی
> - **کدام ماژول مالک این فرایند است؟**
> - اگر مرحلهٔ دوم شکست خورد، **چه چیزی جبران می‌شود**؟
> - آیا **event** یا **workflow صریح** بهتر نیاز business را برآورده می‌کند؟
> - آیا حالت **نیمه‌کاره** برای مدتی قابل پذیرش است؟

## این مسیر به کجا می‌رسد

> [!info] بعدی
> ماژول‌ها حالا داده خودشان را دارند؛ نوبت این است که در **host** ثبت شوند → [[10 - Registering Modules in ASP.NET Core]].

---

**قبلی:** [[08 - Communication Between Modules]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Registering Modules in ASP.NET Core]]

#modular-monolith/implementation
