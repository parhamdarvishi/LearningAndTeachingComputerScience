---
title: Problem Details
chapter: 52
section: API Design
tags:
  - rest-api
  - aspnet-core
  - error-handling
  - problem-details
created: 2026-11-14
---

> [!abstract] Chapter 52 — API Design
> How ASP.NET Core turns status codes into a **standard error contract**.

# 52 — Problem Details

## The behaviour

> Since ASP.NET Core version **2.2**, using the `ControllerBase` built-in methods for returning HTTP status code responses — like `Ok()` or `BadRequest()` — **automatically formats the response as the Problem Details class**. This is done thanks to the **`[ApiController]`** attribute in our controllers.

## Standard fields

| Field | Meaning |
| ----- | ------- |
| `type` | A URI identifying the problem type (documentation link) |
| `title` | A short, human-readable summary |
| `status` | The HTTP status code |
| `detail` | A human-readable explanation specific to this occurrence |
| `instance` | A URI identifying this specific occurrence |
| `traceId` | The correlation id, added by ASP.NET Core |
| `errors` | Validation errors (`ValidationProblemDetails` only) |

## Example: 400 from model validation

```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": {
    "Name": ["The Name field is required."],
    "Price": ["The field Price must be between 0.01 and 100000."]
  },
  "traceId": "00-9f8c2a1f4b...-01"
}
```

## Example: 500 from an exception

```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.6.1",
  "title": "An error occurred while processing your request.",
  "status": 500,
  "traceId": "00-4d1e7a9c33...-01"
}
```

## How to produce problem details manually

```csharp
return Problem(
    statusCode: StatusCodes.Status409Conflict,
    title: "Product already exists.",
    detail: $"A product with SKU {sku} already exists.");

// or, for validation:
return ValidationProblem(new ValidationProblemDetails(ModelState)
{
    Status = StatusCodes.Status422UnprocessableEntity
});
```

## Enabling globally

```csharp
builder.Services.AddProblemDetails();

var app = builder.Build();
app.UseExceptionHandler();
app.UseStatusCodePages();
```

> [!tip] Custom problem type URIs
> Use a `type` URI under your own domain (for example `https://api.example.com/problems/insufficient-stock`) so clients can branch on a **stable identifier** rather than on the human-readable `title`.

> [!info] RFC 9457 / 7807
> Problem Details is standardized (originally RFC 7807, now RFC 9457). Clients of any language can parse it identically — a large win for a public API.

---

**Prev:** [[51 - Identity Service (Part 1)]] · **Next:** [[53 - CQRS Pattern]]

#rest-api/problem-details
