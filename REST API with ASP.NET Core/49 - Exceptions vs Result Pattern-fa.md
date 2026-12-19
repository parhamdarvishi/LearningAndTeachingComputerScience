---
title: Exception در برابر Result Pattern
lang: fa
dir: rtl
chapter: 49
section: API Design
tags:
  - rest-api
  - aspnet-core
  - error-handling
  - result-pattern
created: 2026-12-19
---

> [!abstract] فصل ۴۹ — API Design
> آیا باید **exception پرتاب کنید** یا **یک شیء خطا برگردانید**؟ این فصل هر دو طرف را بیان می‌کند.

# ۴۹ — Exception در برابر Result Pattern

## بافت

> استفاده از exceptionها برای کنترل جریان (flow control) رویکردی برای پیاده‌سازی **اصل fail-fast** است.
> Exceptionها باید استثنایی باشند — **نباید برای کنترل جریان استفاده شوند**.

در C#، ارائهٔ مدل «Exception» برای هندل کردن خطاها سؤالی دربارهٔ توسعهٔ اپلیکیشن‌هایمان مطرح می‌کند: آیا باید

- یک **شیء خطا برگردانیم**، یا
- یک **exception پرتاب کنیم**؟

…به‌عبارت دیگر: **throw در برابر return**.

## برگرداندن exceptionها — مزایا

| مزیت | توضیح |
| --------- | ----------- |
| رویکرد بومی برای هندل خطا | در زبان و runtime تعبیه شده |
| تمیز و گویا | مسیر خوشبینانه (happy path) خطی می‌ماند |
| آسان برای استفاده | نیازی به یادگیری تایپ‌های wrapper نیست |
| debug بومی پشتیبانی‌شده | break روی throw، stack trace کامل |

```csharp
public Product GetById(int id)
{
    var product = _repository.Find(id);
    if (product is null)
        throw new NotFoundException($"Product {id} was not found.");
    return product;
}
```

## Result Pattern

> **Result pattern** یک **رویکرد برنامه‌نویسی تابعی (functional)** برای هندل کردن خطاست که راه‌حلی **صریح‌تر و composable‌تر** ارائه می‌دهد. به‌جای exceptionها، از تایپی استفاده می‌کند که **موفقیت یا شکست** را کپسوله می‌کند، همراه با اطلاعات دقیق خطا.

> مثل یک شیء سبک تصورش کنید که **نتیجهٔ یک عملیات** را توصیف می‌کند، با جزئیات دربارهٔ آنچه اشتباه شد. پس به‌جای پرتاب exception، یک **شیء برمی‌گردانیم**.

```csharp
public Result<Product, ProductError> GetById(int id)
{
    var product = _repository.Find(id);
    return product is null
        ? Result.Fail(ProductError.NotFound(id))
        : Result.Ok(product);
}

// caller
var result = _service.GetById(42);
return result.Match(
    product => Ok(product),
    error   => error.ToProblem()
);
```

## پکیج‌های این الگو

| پکیج | یادداشت |
| ------- | ----- |
| **Results** | تایپ result کمینه و دست‌ساز |
| **آموزش Josef Ottosson و پیاده‌سازی نمونه** | مرجع یادگیری |
| **Ardalis.Result** | محبوب، سازگار با ASP.NET Core |
| **ErrorOr** | سبک، به‌سبک discriminated-union |
| **FluentResults** | chaining غنی و تجمیع خطا |

## مقایسه

| نگرانی | پرتاب Exception | Result Pattern |
| ------- | --------------- | -------------- |
| صراحت در امضا | ❌ پنهان | ✅ در تایپ بازگشتی |
| خوانایی مسیر خوشبینانه | ✅ بسیار تمیز | ⚠️ unwrap اضافه |
| عملکرد | ❌ گران وقتی پرتکرار | ✅ تخصیص ارزان |
| Composability (LINQ/زنجیره) | ❌ ضعیف | ✅ عالی |
| تجربهٔ debugger | ✅ عالی | ⚠️ بررسی دستی |
| آشنایی تیم | ✅ همه‌جا | ⚠️ نیازمند قرارداد |

## Exceptionها در لایهٔ domain

> می‌توانید از **هر دو** راه استفاده کنید:
> - **Error / Exception**
> - **Result Pattern**

> [!tip] قاعدهٔ عمل‌گرایانه
> برای موقعیت‌های *استثنایی* (خطای زیرساخت، باگ، state غیرقابل‌دستیابی) از **exception** استفاده کنید و برای نتایج business **قابل‌انتظار** (not found، validation، موجودی ناکافی) از **Result pattern**. برای خود الگو به [[50 - Result Pattern]] نگاه کنید.

---

**قبلی:** [[48 - Factory Based Middleware]] · **بعدی:** [[50 - Result Pattern]]

#rest-api/error-handling
