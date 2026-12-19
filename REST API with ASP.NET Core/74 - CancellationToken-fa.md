---
title: CancellationToken
lang: fa
dir: rtl
chapter: 74
section: Performance
tags:
  - rest-api
  - aspnet-core
  - cancellation
created: 2026-12-19
---

> [!abstract] فصل ۷۴ — Performance
> جلوی سرور را بگیرید از انجام کاری که هیچ‌کس منتظرش نیست.

# ۷۴ — CancellationToken

## چرا وجود دارد

> cancellation tokenها در ASP.NET Core هدفی عملی دارند: **جلوی سرور را می‌گیرند از انجام کار غیرضروری**. این در توسعهٔ وب حیاتی است، جایی که **منابع محدودند و صبر کاربر محدودتر**. یک API خوب‌طراحی‌شده هر دو را در نظر می‌گیرد.

```text
Client closes the tab
        │
        ▼
Kestrel cancels the request token
        │
        ▼
CancellationToken fires ──► EF Core query aborted
                        ──► HttpClient call aborted
                        ──► loop exits
```

## چطور استفاده کنیم

```csharp
[HttpGet("{id:int}")]
public async Task<ActionResult<ProductDto>> GetById(int id, CancellationToken cancellationToken)
{
    var product = await _repository.GetAsync(id, cancellationToken);

    return product is null
        ? NotFound()
        : Ok(product);
}
```

```csharp
public async Task<Product?> GetAsync(int id, CancellationToken ct)
    => await _db.Products.AsNoTracking()
        .FirstOrDefaultAsync(p => p.Id == id, ct);
```

## token از کجا می‌آید

| منبع | محرک |
| ------ | ------------ |
| پارامتر action | ASP.NET Core مقدار `HttpContext.RequestAborted` را bind می‌کند |
| `HttpContext.RequestAborted` | قطع ارتباط client یا timeout request |
| `stoppingToken` (hosted serviceها) | shutdown اپلیکیشن |
| `CancellationTokenSource` دستی | منطق timeout خودتان |

## ترکیب tokenها (.NET 8)

```csharp
using var cts = CancellationTokenSource.CreateLinkedTokenSource(
    requestToken, _shutdownToken);
cts.CancelAfter(TimeSpan.FromSeconds(5));

await _client.GetAsync(url, cts.Token);
```

> [!warning] بلعیدن `OperationCanceledException` یک باگ است
> اگر client قطع شد، آن را به‌عنوان خطا log نکنید و retry نکنید. فیلترش کنید:
> ```csharp
> catch (OperationCanceledException) when (ct.IsCancellationRequested) { /* expected */ }
> ```

> [!tip] نوشتن‌ها را بی‌ملاحظه cancel نکنید
> cancel کردن *داخل* یک تراکنش نوشتن می‌تواند state ناقص باقی بگذارد. یا عملیات را atomic کنید، یا بعد از نقطهٔ بی‌بازگشت cancellation را نادیده بگیرید.

---

**قبلی:** [[66 - Serilog]] · **بعدی:** [[71 - Metrics]]

#rest-api/performance
