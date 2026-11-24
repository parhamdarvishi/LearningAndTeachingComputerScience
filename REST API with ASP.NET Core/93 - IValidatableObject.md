---
title: IValidatableObject
chapter: 93
section: Validation
tags:
  - rest-api
  - aspnet-core
  - validation
created: 2026-11-14
---

> [!abstract] Chapter 93 — Validation
> The **built-in** alternative to FluentValidation — enough for most MVC apps.

# 93 — IValidatableObject

## The honest opinion

> I love **FluentValidation**, but honestly the built-in **`IValidatableObject`** interface **does the job for me most of the time** when I'm building ASP.NET MVC apps.

> The **`Validate` method will fire at model binding time** — but **only if there are no existing Data Attribute validation errors first**.

## Example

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

## The important caveats

> Data Attributes are nice, but I find we nearly always need **custom code** to do things like **cross-property validation** — so I tend not to use them, since I'd rather **not mix approaches**.

> You can use **`CustomValidationAttribute`** also.

| Caveat | Consequence |
| ------ | ----------- |
| Runs only when attribute validation passes | Data Annotations + `IValidatableObject` run in the **same** round; attribute errors can hide object-level errors |
| `Validate` runs **after** binding | Cannot guard against malformed input — that is a `400` from binding |
| No async | Cannot call a database or service inside `Validate` |
| Only one method | Fine-grained, per-rule composition is limited |

## IValidatableObject vs FluentValidation

| Aspect | `IValidatableObject` | FluentValidation |
| ------ | -------------------- | ---------------- |
| Package | Built-in | External |
| Cross-property rules | ✅ | ✅ (cleaner) |
| Conditional rules | Manual `if` | `.When(...)` / `.Unless(...)` |
| Async rules | ❌ | ✅ `.MustAsync` |
| Reuse across types | ❌ Tied to one class | ✅ Composable rule sets |
| Mixing with Data Annotations | ⚠️ Confusing | ❌ Or the other one |
| Testing | Easy | Easy |

> [!tip] Pick one approach per model
> Either Data Annotations **or** FluentValidation. Mixing both means debugging two validation pipelines for one `400`.

> [!info] See also
> [[91 - Packages for Validation]] · [[92 - FluentValidation]]

---

**Prev:** [[92 - FluentValidation]] · **Next:** [[94 - AutoMapper]]

#rest-api/validation
