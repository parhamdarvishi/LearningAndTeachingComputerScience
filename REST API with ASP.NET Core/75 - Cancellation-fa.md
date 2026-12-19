---
title: Cancellation
lang: fa
dir: rtl
chapter: 75
section: Performance
tags:
  - rest-api
  - aspnet-core
  - cancellation
created: 2026-12-19
---

> [!abstract] فصل ۷۵ — Performance
> **شکل** کد cancellation: توکن را پاس بده، بررسی‌اش کن، و تمیز متوقف شو.

# ۷۵ — Cancellation

## قرارداد لایه‌ها

هر متد async که می‌تواند زمان قابل‌اندازه‌گیری بگیرد باید یک توکن بپذیرد:

```csharp
// Controller
public async Task<IActionResult> Search(string q, CancellationToken ct)

// Service
public Task<List<ProductDto>> SearchAsync(string q, CancellationToken ct)

// Repository
public Task<List<Product>> SearchAsync(string q, CancellationToken ct)

// External call
await _http.SendAsync(request, ct);
```

| لایه | مسئولیت |
| ----- | -------------- |
| Controller | توکن را از framework دریافت می‌کند |
| Service | آن را پایین‌تر پاس می‌دهد — هرگز نادیده نمی‌گیرد |
| Repository / EF Core | query را لغو می‌کند |
| `HttpClient` | فراخوانی خروجی را لغو می‌کند |

## Cooperative cancellation

```csharp
foreach (var item in batch)
{
    ct.ThrowIfCancellationRequested();

    if (ct.IsCancellationRequested)
        break;                       // خروج graceful

    await ProcessAsync(item, ct);
}
```

| API | رفتار |
| --- | --------- |
| `ct.ThrowIfCancellationRequested()` | `OperationCanceledException` پرتاب می‌کند |
| `ct.IsCancellationRequested` | اجازهٔ خروج graceful می‌دهد |
| `ct.Register(...)` | یک callback روی cancellation اجرا می‌کند |

## یک timeout که نشت نمی‌کند

```csharp
public async Task<IActionResult> Slow(CancellationToken ct)
{
    using var cts = CancellationTokenSource.CreateLinkedTokenSource(ct);
    cts.CancelAfter(TimeSpan.FromSeconds(3));

    try
    {
        return Ok(await _service.SlowOperationAsync(cts.Token));
    }
    catch (OperationCanceledException) when (!ct.IsCancellationRequested)
    {
        return Problem(statusCode: StatusCodes.Status504GatewayTimeout,
                       title: "The upstream service timed out.");
    }
}
```

> [!info] تشخیص دهید *چه کسی* لغو کرد
> - `ct.IsCancellationRequested == true` → **client** تسلیم شد → چیزی برنگردان، به‌عنوان خطا log نکن.
> - فقط منبع لینک‌شده لغو شد → **timeout ما** → `504` برگردان و یک warning log کن.

> [!tip] همروندی ساختاریافته
> استفاده از `CreateLinkedTokenSource` (به‌جای overwrite کردن `ct`) قصد فراخواننده را حفظ می‌کند در حالی که deadline خودتان را اضافه می‌کند.

---

**قبلی:** [[74 - CancellationToken]] · **بعدی:** [[70 - API Performance]]

#rest-api/performance
