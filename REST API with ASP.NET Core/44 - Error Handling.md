---
title: Error Handling
chapter: 44
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - error-handling
created: 2026-11-14
---

> [!abstract] Chapter 44 — ASP.NET Core
> Global error handling, **before and after .NET 8**, and how it ends up as **Problem Details**.

# 44 — Error Handling

## Before .NET 8

```csharp
app.UseExceptionHandler(errorApp =>
{
    errorApp.Run(async context =>
    {
        context.Response.StatusCode = StatusCodes.Status500InternalServerError;
        context.Response.ContentType = "application/problem+json";
        await context.Response.WriteAsJsonAsync(new
        {
            type = "https://tools.ietf.org/html/rfc7231#section-6.6.1",
            title = "An unexpected error occurred.",
            status = 500
        });
    });
});
```

| Approach | Scope | Notes |
| -------- | ----- | ----- |
| `UseExceptionHandler` (lambda) | Global | Manual mapping of exceptions |
| `UseExceptionHandler("/error")` | Global | Requires an error endpoint |
| Exception **filter** | MVC only | Misses binding and middleware failures |
| `try/catch` in middleware | Global | Fine but repetitive |

## After .NET 8 → `IExceptionHandler`

```csharp
public class GlobalExceptionHandler : IExceptionHandler
{
    private readonly ILogger<GlobalExceptionHandler> _logger;
    public GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger) => _logger = logger;

    public async ValueTask<bool> TryHandleAsync(
        HttpContext httpContext,
        Exception exception,
        CancellationToken cancellationToken)
    {
        _logger.LogError(exception, "Unhandled exception");

        var status = exception switch
        {
            KeyNotFoundException => StatusCodes.Status404NotFound,
            ArgumentException    => StatusCodes.Status400BadRequest,
            _                    => StatusCodes.Status500InternalServerError
        };

        httpContext.Response.StatusCode = status;
        await httpContext.Response.WriteAsJsonAsync(new ProblemDetails
        {
            Status = status,
            Title  = "An error occurred while processing your request."
        }, cancellationToken);

        return true; // handled
    }
}
```

```csharp
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();

var app = builder.Build();
app.UseExceptionHandler(); // first in the pipeline
```

## Problem Details

> **Problem Details** (RFC 7807/9457) is the standard error payload of ASP.NET Core.

```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "detail": "See the errors property for details.",
  "instance": "/api/products",
  "traceId": "00-9f8c...-01",
  "errors": { "price": ["The price must be greater than zero."] }
}
```

> [!warning] Never leak internals
> In production, return a generic message and a `traceId`. Stack traces and SQL errors belong in the logs, not in the response body.

> [!tip] Order matters
> `UseExceptionHandler()` must be registered **before** every other middleware so it can observe failures from routing, authentication, and endpoints.

---

**Prev:** [[45 - Run, Use, Map in Middlewares]] · **Next:** [[52 - Problem Details]] · **Related:** [[50 - Result Pattern]]

#rest-api/error-handling
