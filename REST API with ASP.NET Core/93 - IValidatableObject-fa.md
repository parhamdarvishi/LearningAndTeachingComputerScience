---
title: IValidatableObject
lang: fa
dir: rtl
chapter: 93
section: Validation
tags:
  - rest-api
  - aspnet-core
  - validation
created: 2026-12-19
---

> [!abstract] فصل ۹۳ — Validation
> جایگزین **داخلی** FluentValidation — برای بیشتر اپ‌های MVC کافی است.

# ۹۳ — IValidatableObject

## نظر صادقانه

> من **FluentValidation** را دوست دارم، اما صادقانه interface داخلی **`IValidatableObject`** **بیشتر مواقع کارم را راه می‌اندازد** وقتی اپ ASP.NET MVC می‌سازم.

> متد **`Validate` در زمان model binding fire می‌شود** — اما **فقط اگر از قبل هیچ خطای validation از Data Attribute وجود نداشته باشد**.

## مثال

```csharp
public class CreateBookingDto : IValidatableObject
{
    [Required]
    public DateTime StartDate { get; set; }

    [Required]
    public DateTime EndDate { get; set; }

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (EndDate <= StartDate)
        {
            yield return new ValidationResult(
                "'End date' must be after 'start date'.",
                new[] { nameof(EndDate) });
        }

        if ((EndDate - StartDate).TotalDays > 30)
        {
            yield return new ValidationResult(
                "A booking cannot exceed 30 days.",
                new[] { nameof(StartDate), nameof(EndDate) });
        }
    }
}
```

## نکات مهم

> Data Attributeها خوب‌اند، اما می‌بینم تقریباً همیشه به **کد سفارشی** برای چیزهایی مثل **validation cross-property** نیاز داریم — پس تمایل ندارم از آن‌ها استفاده کنم، چون ترجیح می‌دهم **رویکردها را قاطی نکنم**.

> همچنین می‌توانید از **`CustomValidationAttribute`** استفاده کنید.

| نکته | پیامد |
| ------ | ----------- |
| فقط وقتی اجرا می‌شود که validation attributeها پاس شوند | Data Annotations + `IValidatableObject` در **همان** دور اجرا می‌شوند؛ خطاهای attribute می‌توانند خطاهای سطح-object را پنهان کنند |
| `Validate` **پس از** binding اجرا می‌شود | نمی‌تواند جلوی ورودی بدشکل را بگیرد — این یک `400` از binding است |
| بدون async | نمی‌تواند داخل `Validate` یک database یا service را صدا بزند |
| فقط یک متد | ترکیب/ترکیب‌پذیری ریزدانهٔ به‌ازای هر قاعده محدود است |

## IValidatableObject در برابر FluentValidation

| جنبه | `IValidatableObject` | FluentValidation |
| ------ | -------------------- | ---------------- |
| پکیج | داخلی | خارجی |
| قواعد cross-property | ✅ | ✅ (تمیزتر) |
| قواعد شرطی | `if` دستی | `.When(...)` / `.Unless(...)` |
| قواعد async | ❌ | ✅ `.MustAsync` |
| استفادهٔ مجدد بین تایپ‌ها | ❌ گره‌خورده به یک کلاس | ✅ مجموعه قواعد قابل‌ترکیب |
| قاطی‌کردن با Data Annotations | ⚠️ گیج‌کننده | ❌ یا آن دیگری |
| Testing | آسان | آسان |

> [!tip] برای هر مدل یک رویکرد انتخاب کنید
> یا Data Annotations **یا** FluentValidation. قاطی‌کردن هر دو یعنی debug کردن دو pipeline validation برای یک `400`.

> [!info] همچنین ببینید
> [[91 - Packages for Validation]] · [[92 - FluentValidation]]

---

**قبلی:** [[92 - FluentValidation]] · **بعدی:** [[94 - AutoMapper]]

#rest-api/validation
