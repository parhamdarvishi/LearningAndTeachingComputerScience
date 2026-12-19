---
title: Error Handling
lang: fa
dir: rtl
chapter: 44
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - error-handling
created: 2026-12-19
---

> [!abstract] فصل ۴۴ — ASP.NET Core
> error handling سراسری، **پیش و پس از .NET 8**، و اینکه چطور به **Problem Details** می‌رسد.

# ۴۴ — Error Handling

## پیش از .NET 8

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

| رویکرد | محدوده | یادداشت |
| -------- | ----- | ----- |
| `UseExceptionHandler` (lambda) | Global | map کردن دستی exceptionها |
| `UseExceptionHandler("/error")` | Global | نیازمند یک endpoint خطا |
| Exception **filter** | فقط MVC | خطاهای binding و middleware را از دست می‌دهد |
| `try/catch` در middleware | Global | خوب اما تکراری |

## پس از .NET 8 → `IExceptionHandler`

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

> **Problem Details** (RFC 7807/9457) payload استاندارد خطای ASP.NET Core است.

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

> [!warning] هرگز جزئیات داخلی را افشا نکنید
> در production یک پیام عمومی و یک `traceId` برگردانید. stack trace و خطاهای SQL جای‌شان در logهاست، نه در response body.

> [!tip] ترتیب مهم است
> `UseExceptionHandler()` باید **پیش از** هر middleware دیگری ثبت شود تا بتواند خطاهای routing، authentication و endpointها را ببیند.

---

**قبلی:** [[45 - Run, Use, Map in Middlewares]] · **بعدی:** [[52 - Problem Details]] · **مرتبط:** [[50 - Result Pattern]]

#rest-api/error-handling
