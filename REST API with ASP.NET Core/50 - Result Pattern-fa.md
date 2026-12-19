---
title: Result Pattern
lang: fa
dir: rtl
chapter: 50
section: API Design
tags:
  - rest-api
  - aspnet-core
  - result-pattern
created: 2026-12-19
---

> [!abstract] فصل ۵۰ — API Design
> **Result pattern** به‌تفصیل: چیست، چرا وجود دارد، و کدام پکیج‌ها آن را پیاده می‌کنند.

# ۵۰ — Result Pattern

## تعریف

> **Result pattern** یک رویکرد برنامه‌نویسی تابعی برای هندل کردن خطاست که راه‌حلی **صریح‌تر و composable‌تر** ارائه می‌دهد. به‌جای exceptionها از تایپی استفاده می‌کند که **موفقیت یا شکست** را کپسوله می‌کند، همراه با **اطلاعات دقیق خطا**.

> مثل یک شیء سبک تصورش کنید که **نتیجهٔ یک عملیات** را توصیف می‌کند، با جزئیات دربارهٔ آنچه اشتباه شد — طوری که به‌جای پرتاب exception، یک **شیء برمی‌گردانیم**.

## شکل یک result

```csharp
public readonly record struct Result<T>(bool IsSuccess, T? Value, Error? Error)
{
    public static Result<T> Ok(T value) => new(true, value, null);
    public static Result<T> Fail(Error error) => new(false, default, error);
}

public sealed record Error(string Code, string Description, ErrorType Type);

public enum ErrorType { Validation, NotFound, Conflict, Unauthorized, Failure }
```

## استفاده در یک controller

```csharp
[HttpPost]
public IActionResult Create(CreateOrderCommand command)
{
    var result = _orderService.Create(command);

    return result.IsSuccess
        ? CreatedAtAction(nameof(GetById), new { id = result.Value }, result.Value)
        : result.Error!.Type switch
        {
            ErrorType.Validation => ValidationProblem(result.Error.Description),
            ErrorType.NotFound   => NotFound(result.Error.Description),
            ErrorType.Conflict   => Conflict(result.Error.Description),
            _                    => Problem(result.Error.Description)
        };
}
```

## مزیت‌ها

| مزیت | توضیح |
| ------- | ----------- |
| **Explicit** | احتمال شکست در امضای متد دیده می‌شود |
| **Composable** | `Map`، `Bind`، `Match` گام‌ها را بدون `try/catch` compose می‌کنند |
| **ارزان** | بدون stack unwinding — برای مسیرهای validation پرترافیک مهم |
| **Testable** | به‌جای گرفتن exception روی مقدارهای برگشتی assert می‌کنید |
| **بدون کنترل جریان پنهان** | بدون پرش‌های غافلگیرکننده از عمق call stack |

## چند پکیج برای این الگو

| پکیج | سبک |
| ------- | ----- |
| **Results** | کمینه، آموزشی |
| **آموزش و پیاده‌سازی نمونهٔ Josef Ottosson** | مرجع آموزشی |
| **Ardalis.Result** | پرشده، `Result<T>` + فهرست‌های خطا |
| **ErrorOr** | discriminated union (`ErrorOr<T>`) |
| **FluentResults** | زنجیره‌ای، چند خطا به‌ازای هر result |

```csharp
// ErrorOr example
ErrorOr<Product> product = await _repository.GetAsync(id);
return product.Match(
    value => Ok(value),
    errors => Problem(errors));
```

> [!warning] Result در همه‌جا، نویز می‌شود
> *هر* متدی، از جمله repositoryها و زیرساخت را نپوشانید. الگو را در **مرز application/domain** اعمال کنید، آن‌جا که business ruleها موفقیت یا شکست را تعیین می‌کنند.

> [!info] همچنین ببینید
> - [[49 - Exceptions vs Result Pattern]] — بحث throw در برابر return
> - [[52 - Problem Details]] — اینکه خطا در نهایت چطور serialize می‌شود

---

**قبلی:** [[49 - Exceptions vs Result Pattern]] · **بعدی:** [[52 - Problem Details]]

#rest-api/result-pattern
