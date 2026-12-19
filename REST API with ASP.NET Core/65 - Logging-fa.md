---
title: Logging
lang: fa
dir: rtl
chapter: 65
section: Observability
tags:
  - rest-api
  - aspnet-core
  - logging
created: 2026-12-19
---

> [!abstract] فصل ۶۵ — Observability
> providerهای logging داخلی، چرا logging مهم است، و چطور خروجی log را ساختار دهیم.

# ۶۵ — Logging

## providerهای داخلی

> providerهای موجود شامل:

| Provider | یادداشت |
| -------- | ----- |
| **Console** | پیش‌فرض؛ ایده‌آل برای containerها |
| **Debug** | در پنجرهٔ خروجی debugger می‌نویسد |
| **Event Tracing on Windows** | ETW |
| **Windows Event Log** | برای Windows serviceها |
| **TraceSource** | integration قدیمی |
| **Azure App Service** | log stream پلتفرم |
| **Azure Application Insights** | pipeline کامل telemetry |

## مزیت‌های logging

> **مزیت logging**

| مزیت | چه چیزی به شما می‌دهد |
| ------- | ----------------- |
| **ردیابی فعالیت کاربر** | چه کسی چه کاری کرد، چه زمانی |
| **دادهٔ تاریخی** | روند و تاریخچهٔ audit |
| **Monitoring و تحلیل عملکرد** | latency، throughput، نرخ خطا |
| **Debugging و عیب‌یابی** | تنها artifact باقی‌مانده پس از یک incident |
| **امنیت** | تشخیص سوءاستفاده، loginهای ناموفق، anomalyها |

## سطح‌های log

```csharp
public class ProductsController : ControllerBase
{
    private readonly ILogger<ProductsController> _logger;
    public ProductsController(ILogger<ProductsController> logger) => _logger = logger;

    [HttpGet("{id:int}")]
    public IActionResult GetById(int id)
    {
        _logger.LogDebug("Received request for product {ProductId}", id);

        if (id <= 0)
        {
            _logger.LogWarning("Invalid product id {ProductId}", id);
            return BadRequest();
        }

        _logger.LogInformation("Returning product {ProductId}", id);
        return Ok(new { id });
    }
}
```

| سطح | برای چه |
| ----- | ------- |
| `Trace` | جزئیات داخلی بسیار ریز (به‌ندرت فعال) |
| `Debug` | diagnostics توسعه |
| `Information` | جریان عادی اپلیکیشن |
| `Warning` | غیرمنتظره اما هندل‌شده |
| `Error` | عملیات ناموفق |
| `Critical` | اپ نمی‌تواند ادامه دهد |

## پیکربندی

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning",
      "Microsoft.EntityFrameworkCore.Database.Command": "Warning"
    }
  }
}
```

> [!tip] از placeholderهای structured logging استفاده کنید
> `LogInformation("Product {ProductId}", id)` — **نه** string interpolation. فقط placeholderهای structured به propertyهای قابل‌query در Serilog، OpenTelemetry و Application Insights تبدیل می‌شوند.

> [!warning] هرگز secret یا PII را log نکنید
> tokenها، رمزها، connection stringها، شمارهٔ ملی و شمارهٔ کارت باید redacted شوند. برای defence in depth به [[73 - HTTPS, TLS and HSTS]] نگاه کنید.

---

**قبلی:** [[64 - Making HTTP Requests]] · **بعدی:** [[66 - Serilog]]

#rest-api/logging
