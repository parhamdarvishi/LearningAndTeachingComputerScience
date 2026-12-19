---
title: API Performance
lang: fa
dir: rtl
chapter: 70
section: Performance
tags:
  - rest-api
  - aspnet-core
  - performance
created: 2026-12-19
---

> [!abstract] فصل ۷۰ — Performance
> **چک‌لیست** تکنیک‌هایی که یک API را سریع می‌کنند — مرتب‌شده از ارزان‌ترین تا مداخله‌گرانه‌ترین.

# ۷۰ — API Performance

## تکنیک‌ها

| # | تکنیک | تأثیر | یادداشت |
| :-: | --------- | ------ | ----- |
| 1 | **پردازش async** | 🔼 بالا | `async/await` سرتاسر؛ هرگز `.Result` / `.Wait()` |
| 2 | **Caching** | 🔼🔼 بسیار بالا | memory cache، distributed cache، response cache |
| 3 | **Load balancing** | 🔼🔼 بسیار بالا | horizontal scale پشت reverse proxy |
| 4 | **Pagination** (برای APIهای query-محور) | 🔼 بالا | اندازهٔ پاسخ را محدود می‌کند |
| 5 | **Connection pooling** | 🔼 بالا | استفادهٔ مجدد از اتصال‌های database |
| 6 | **محدودکردن payload** (مثل GraphQL) | 🔼 متوسط | فقط آنچه client نیاز دارد برگردان |
| 7 | **Rate limiting** | 🔼 متوسط | محافظت در برابر سوءاستفاده و thundering herd |
| 8 | **Compress کردن payload** | 🔼 متوسط | gzip / Brotli / `ResponseCompression` |

## Pagination — دو سبک

> **Pagination (برای APIهای query-محور)** — `Skip` / `Take`، یا `PageNumber` / `PageSize`

```csharp
[HttpGet]
public async Task<IActionResult> GetAll(
    [FromQuery] int pageNumber = 1,
    [FromQuery] int pageSize = 20,
    CancellationToken ct = default)
{
    pageSize = Math.Clamp(pageSize, 1, 100);      // ⚠️ همیشه سقف بگذارید

    var items = await _repository.Query()
        .Skip((pageNumber - 1) * pageSize)
        .Take(pageSize)
        .Select(p => new ProductDto { Id = p.Id, Name = p.Name })
        .ToListAsync(ct);

    return Ok(items);
}
```

| سبک | مزیت‌ها | معایب |
| ----- | ---- | ---- |
| **Offset** (`Skip`/`Take`) | ساده، اجازهٔ پرش به صفحهٔ N | در صفحه‌های عمیق کندتر؛ با insertها skip/duplicate |
| **Keyset** (`Where Id > lastId`) | سریع در هر عمق، پایدار | بدون random access؛ نیاز به sort key |

## Compression

```csharp
builder.Services.AddResponseCompression(options =>
{
    options.EnableForHttps = true;
    options.Providers.Add<BrotliCompressionProvider>();
    options.Providers.Add<GzipCompressionProvider>();
});

app.UseResponseCompression();
```

## Rate limiting (.NET 7+)

```csharp
builder.Services.AddRateLimiter(options =>
{
    options.AddFixedWindowLimiter("fixed", o =>
    {
        o.PermitLimit = 100;
        o.Window = TimeSpan.FromMinutes(1);
        o.QueueLimit = 0;
    });
});

app.UseRateLimiter();
```

> [!warning] `pageSize` بی‌سقف، یک denial-of-service در انتظار است
> `?pageSize=1000000` با کمال میل یک میلیون ردیف را بار می‌کند. همیشه `Math.Clamp` کنید و در برابر یک سقف اعتبارسنجی کنید.

> [!tip] پیش از بهینه‌سازی اندازه بگیرید
> از `dotnet-counters`، BenchmarkDotNet یا traceهای OpenTelemetry برای یافتن گلوگاه واقعی استفاده کنید. بیشتر APIهای کند به‌خاطر **queryهای N+1** و **I/O هم‌گام پرحرف (chatty)** کندند، نه compression.

---

**قبلی:** [[69 - Quartz.NET]] · **بعدی:** [[71 - Metrics]]

#rest-api/performance
