---
title: کپسوله‌سازی و وابستگی‌ها
lang: fa
dir: rtl
chapter: 7
section: طراحی مرزها
tags:
  - modular-monolith
  - encapsulation
  - dependencies
  - csharp
  - architecture-tests
created: 2026-12-19
---

> [!abstract] فصل ۷ — طراحی مرزها
> **کپسوله‌سازی (Encapsulation)** یعنی **پنهان‌کردن پیاده‌سازی داخلی یک ماژول** و بیرون‌دادن فقط آنچه سایر بخش‌های اپلیکیشن لازم دارند. یک ماژول باید **domain model داخلی، application logic، پیاده‌سازی persistence و دسترسی به داده خودش** را مالک باشد.

# ۷ — کپسوله‌سازی و وابستگی‌ها

## سایر ماژول‌ها از چه چیزی باید پرهیز کنند؟

> [!quote] عیناً
> سایر ماژول‌ها نباید مستقیماً به این‌ها وابسته باشند:
>
> - **Entities و value objectهای داخلی**
> - **Repositoryهای داخلی**
> - **`DbContext` یک ماژول دیگر**
> - **پیاده‌سازی‌های Infrastructure**
> - **Handlerها یا serviceهای داخلیِ application**
>
> در عوض، باید از **public contractهای ماژول** استفاده کنند.

## مثال: Appointment به اطلاعات doctor نیاز دارد

> [!danger] این کار را نکنید
> مستقیم از `DbContext` ماژول Doctor کوئری نگیرید:
>
> ```csharp
> // Avoid: Appointment reaches into Doctor's persistence details.
> var doctor = await doctorDbContext.Doctors
>     .FirstOrDefaultAsync(x => x.Id == doctorId);
> ```

> [!quote] عیناً — در عوض یک public contract بیرون بدهید
> ```csharp
> public interface IDoctorQueries
> {
>     Task<DoctorInfoDto?> GetDoctorAsync(
>         Guid doctorId,
>         CancellationToken cancellationToken);
> }
>
> public sealed record DoctorInfoDto(
>     Guid Id,
>     string FullName,
>     string Specialty,
>     bool IsActive);
> ```
>
> پیاده‌سازی `IDoctorQueries` متعلق به **Doctor Management** است. **Appointment Management** به **contract** وابسته است، نه به پیاده‌سازی داخلی ماژول Doctor.

```text
   ❌ وابستگی به پیاده‌سازی              ✅ وابستگی به contract
   Appointment ──► Doctor.DbContext       Appointment ──► IDoctorQueries
                        │                                    ▲
                        ▼                                    │
                   Doctors table                    Doctor Management
                                                    (پیاده‌سازی)
```

## اعمال مرزها در C#

> [!quote] عیناً
> تکنیک‌های مفید شامل این‌ها هستند:
>
> - برای جزئیات پیاده‌سازی‌ای که نباید از بیرون assembly دیده شوند، از **`internal`** استفاده کنید.
> - **public typeها** را به **API موردنظر ماژول** محدود نگه دارید.
> - از **project reference به Infrastructure یا Domain داخلی ماژول دیگر** پرهیز کنید.
> - برای تشخیص **وابستگی‌های ممنوعه**، **architecture test** اضافه کنید.

| تکنیک | چه چیزی را می‌گیرد |
| ----- | ------------------- |
| `internal` | استفادهٔ ناخواسته از جزئیات پیاده‌سازی |
| public API محدود | به‌اشتراک‌گذاری بیش از حد مدل |
| reference کنترل‌شده | دورزدن مرز از طریق project reference |
| architecture test | نقض rule در CI |

## مهم

> [!quote] عیناً
> یک **public contract** باید فقط **آنچه مصرف‌کننده‌ها لازم دارند** را بیرون بدهد. **یک domain entity کامل را فقط به این دلیل که ماژول دیگر به دو تا از propertyهایش نیاز دارد، بیرون ندهید.**

> [!warning] قانون «دو تا property»
> اگر ماژول B فقط دو property می‌خواهد، یک **DTO کوچک** با همان دو property بسازید — نه اینکه کل entity را public کنید. هر property که در contract می‌آید، یک **تعهد** برای آینده است.

## این مسیر به کجا می‌رسد

> [!info] بعدی
> وقتی ماژول‌ها کپسوله‌اند، چطور با هم **حرف می‌زنند**؟ → [[08 - Communication Between Modules]].

---

**قبلی:** [[06 - Organizing Modules in .NET]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Communication Between Modules]]

#modular-monolith/boundaries
