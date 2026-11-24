---
title: FluentValidation
chapter: 92
section: Validation
tags:
  - rest-api
  - aspnet-core
  - validation
  - fluentvalidation
created: 2026-11-14
---

> [!abstract] Chapter 92 — Validation
> Installing and wiring **FluentValidation** into an ASP.NET Core API.

# 92 — FluentValidation

## Install

> Install package **`FluentValidation.AspNetCore`**

```powershell
dotnet add package FluentValidation.AspNetCore
```

## Create a validator

> Now we can have **Validators** → `xValidator : AbstractValidator<x>`

```csharp
public class CreateProductValidator : AbstractValidator<CreateProductDto>
{
    public CreateProductValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MaximumLength(200);

        RuleFor(x => x.Price)
            .GreaterThan(0).WithMessage("Price must be greater than zero.");

        RuleFor(x => x.Sku)
            .Matches("^[A-Z]{3}-\\d{4}$").WithMessage("SKU must look like ABC-1234.");
    }
}
```

## Add the reference to `Program.cs`

```csharp
builder.Services.AddFluentValidationAutoValidation();
builder.Services.AddFluentValidationClientsideAdapters();
builder.Services.AddValidatorsFromAssemblyContaining<Program>();
```

## What happens on failure

The `[ApiController]` pipeline returns **`400`** with the standard validation payload:

```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": {
    "Name": ["Name is required."],
    "Sku":  ["SKU must look like ABC-1234."]
  }
}
```

| Registration | Effect |
| ------------ | ------ |
| `AddFluentValidationAutoValidation()` | Runs validators during model binding |
| `AddFluentValidationClientsideAdapters()` | jQuery unobtrusive adapters (MVC views) |
| `AddValidatorsFromAssemblyContaining<Program>()` | Scans and registers all validators |

> [!tip] Validators in the application layer
> Validators belong next to the **command/DTO** they protect. Running them in model binding gives the fastest `400`, and because they are plain classes they can also be called **manually** from a MediatR pipeline behaviour.

> [!warning] Async rules need async validation
> `.MustAsync(...)` requires the async validation pipeline; if it is not enabled, those rules are silently skipped. Verify with a failing test.

> [!info] See also
> [[91 - Packages for Validation]] · [[93 - IValidatableObject]]

---

**Prev:** [[91 - Packages for Validation]] · **Next:** [[93 - IValidatableObject]]

#rest-api/validation
