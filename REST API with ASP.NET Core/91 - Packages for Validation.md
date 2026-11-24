---
title: Packages for Validation
chapter: 91
section: Validation
tags:
  - rest-api
  - aspnet-core
  - validation
created: 2026-11-14
---

> [!abstract] Chapter 91 — Validation
> The available validation libraries, and **why FluentValidation** is usually the pick.

# 91 — Packages for Validation

## The options

| Library | Notes |
| ------- | ----- |
| **FluentValidation** | Most popular validation library. Uses a **fluent API** to define rules. Easy to integrate with ASP.NET Core. |
| **Data Annotations** (built-in) | Attributes on properties; no extra package |
| **ExpressiveAnnotations** | Conditional/business-rule annotations |
| **Valit** | Lightweight functional validation |
| **Guard Clauses (`Ardalis.GuardClauses`)** | Guard clauses for argument checks |
| **`System.ComponentModel.Annotations.Validator`** | The underlying built-in validator engine |

## Why FluentValidation?

> We install **FluentValidation** in a .NET project for **clean, reusable and expressive** validation logic — for validating models (like DTOs, commands, etc.) in a **structured and testable** way.

| Reason | Explanation |
| ------ | ----------- |
| **Separation of concerns** | Rules live in dedicated validator classes, not on DTOs |
| **Readable and fluent syntax** | Rules read like a sentence |
| **Reusability** | Share validators across endpoints and handlers |
| **Integration with ASP.NET Core** | Runs automatically on model binding |
| **Support for complex rules** | Cross-property, conditional, collection rules |
| **Better testing** | A validator is a plain class you can unit test |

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

> [!tip] Data Annotations vs FluentValidation
> Data Annotations are fine for simple DTOs and cost nothing. Switch to FluentValidation as soon as you need **conditional rules**, **cross-property validation**, or want validation code **out of the transport model**. Next step: [[92 - FluentValidation]].

---

**Prev:** [[90 - Model Binding]] · **Next:** [[92 - FluentValidation]]

#rest-api/validation
