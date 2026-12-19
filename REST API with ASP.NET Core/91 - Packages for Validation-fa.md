---
title: پکیج‌های Validation
lang: fa
dir: rtl
chapter: 91
section: Validation
tags:
  - rest-api
  - aspnet-core
  - validation
created: 2026-12-19
---

> [!abstract] فصل ۹۱ — Validation
> کتابخانه‌های validation موجود، و **چرا FluentValidation** معمولاً انتخاب است.

# ۹۱ — پکیج‌های Validation

## گزینه‌ها

| کتابخانه | یادداشت |
| ------- | ----- |
| **FluentValidation** | محبوب‌ترین کتابخانهٔ validation. با یک **API روان (fluent)** قواعد را تعریف می‌کنید. یکپارچه‌سازی با ASP.NET Core آسان. |
| **Data Annotations** (داخلی) | Attributeها روی propertyها؛ بدون پکیج اضافه |
| **ExpressiveAnnotations** | annotationهای شرطی/business-rule |
| **Valit** | validation تابعی و سبک |
| **Guard Clauses (`Ardalis.GuardClauses`)** | guard clause برای بررسی آرگومان |
| **`System.ComponentModel.Annotations.Validator`** | موتور validator داخلیِ زیرین |

## چرا FluentValidation؟

> **FluentValidation** را در یک پروژهٔ .NET نصب می‌کنیم برای منطق validation **تمیز، قابل‌استفادهٔ مجدد و گویا** — برای اعتبارسنجی مدل‌ها (مثل DTOها، commandها و غیره) به‌شکلی **ساختاریافته و قابل‌test**.

| دلیل | توضیح |
| ------ | ----------- |
| **جداسازی دغدغه‌ها** | قواعد در کلاس‌های validator اختصاصی زندگی می‌کنند، نه روی DTOها |
| **سینتکس خوانا و fluent** | قواعد مثل یک جمله خوانده می‌شوند |
| **قابلیت استفادهٔ مجدد** | validatorها را بین endpointها و handlerها share کنید |
| **یکپارچگی با ASP.NET Core** | در model binding خودکار اجرا می‌شود |
| **پشتیبانی از قواعد پیچیده** | قواعد cross-property، شرطی، مجموعه‌ای |
| **تست بهتر** | validator یک کلاس ساده است که می‌توانید unit test کنید |

```csharp
public class CreateProductValidator : AbstractValidator<CreateProductDto>
{
    public CreateProductValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty()
            .MaximumLength(200);

        RuleFor(x => x.Price)
            .GreaterThan(0)
            .When(x => x.IsActive, ApplyConditionTo.CurrentValidator);

        RuleFor(x => x.EndDate)
            .GreaterThan(x => x.StartDate)
            .WithMessage("'End date' must be after 'Start date'.");
    }
}
```

> [!tip] Data Annotations در برابر FluentValidation
> Data Annotations برای DTOهای ساده خوب‌اند و هزینه‌ای ندارند. به‌محض اینکه به **قواعد شرطی**، **validation cross-property** نیاز پیدا کردید، یا می‌خواهید کد validation **بیرون از مدل transport** باشد، به FluentValidation سوئیچ کنید. قدم بعدی: [[92 - FluentValidation]].

---

**قبلی:** [[90 - Model Binding]] · **بعدی:** [[92 - FluentValidation]]

#rest-api/validation
