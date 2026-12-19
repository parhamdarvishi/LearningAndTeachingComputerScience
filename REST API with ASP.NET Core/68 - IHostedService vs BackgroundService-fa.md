---
title: IHostedService در برابر BackgroundService
lang: fa
dir: rtl
chapter: 68
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - background-services
created: 2026-12-19
---

> [!abstract] فصل ۶۸ — ASP.NET Core
> این دو contract کنار هم، با پیاده‌سازی‌های کامل.

# ۶۸ — IHostedService در برابر BackgroundService

## `IHostedService`

> interface `IHostedService` **دو متد** تعریف می‌کند:

- `StartAsync(CancellationToken cancellationToken)` — وقتی **host اپلیکیشن شروع می‌شود** صدا زده می‌شود
- `StopAsync(CancellationToken cancellationToken)` — وقتی host اپلیکیشن **graceful shutdown** انجام می‌دهد صدا زده می‌شود

```csharp
public class CacheWarmupService : IHostedService
{
    private readonly IServiceScopeFactory _scopeFactory;
    private readonly ILogger<CacheWarmupService> _logger;

    public CacheWarmupService(IServiceScopeFactory scopeFactory, ILogger<CacheWarmupService> logger)
    {
        _scopeFactory = scopeFactory;
        _logger = logger;
    }

    public async Task StartAsync(CancellationToken cancellationToken)
    {
        using var scope = _scopeFactory.CreateScope();
        var cache = scope.ServiceProvider.GetRequiredService<IProductCache>();
        await cache.WarmupAsync(cancellationToken);
        _logger.LogInformation("Cache warmup completed.");
    }

    public Task StopAsync(CancellationToken cancellationToken) => Task.CompletedTask;
}
```

### کاربرد

> **کاربرد:** مناسب سناریوهای پیچیده‌تر که به **کنترل ریزدانه** روی چرخهٔ عمر service نیاز دارید.

## `BackgroundService`

> کلاس `BackgroundService` یک **کلاس پایهٔ abstract** است که پیاده‌سازی taskهای پس‌زمینه را ساده می‌کند. یک **متد واحد** برای override ارائه می‌دهد:
> `ExecuteAsync(CancellationToken stoppingToken)` — منطق task پس‌زمینه را در بر دارد و **تا shutdown اپلیکیشن اجرا می‌شود**.

```csharp
public class OutboxPublisher : BackgroundService
{
    private readonly IServiceScopeFactory _scopeFactory;
    private readonly ILogger<OutboxPublisher> _logger;

    public OutboxPublisher(IServiceScopeFactory scopeFactory, ILogger<OutboxPublisher> logger)
    {
        _scopeFactory = scopeFactory;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                using var scope = _scopeFactory.CreateScope();
                var outbox = scope.ServiceProvider.GetRequiredService<IOutbox>();
                await outbox.PublishPendingAsync(stoppingToken);
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                break;
            }

            await Task.Delay(TimeSpan.FromSeconds(30), stoppingToken);
        }
    }
}
```

### کاربرد

> **کاربرد:** ایده‌آل برای **taskهای ساده‌تر و طولانی‌مدت** که از **کد boilerplate کمتر** بهره می‌برند.

## مقایسه

| نگرانی | `IHostedService` | `BackgroundService` |
| ------- | ---------------- | ------------------- |
| رفتار startup | کاملاً سفارشی | کلاس پایه `ExecuteAsync` را صدا می‌زند |
| `StartAsync` بلاک‌کننده | ⚠️ startup host را بلاک می‌کند | ✅ در پس‌زمینه اجرا می‌شود |
| پاک‌سازی در shutdown | دستی در `StopAsync` | وقتی `ExecuteAsync` برمی‌گردد هندل می‌شود |
| Boilerplate | زیاد | کم |

> [!warning] `StartAsync` شروع را بلاک می‌کند
> یک `StartAsync` طولانی‌مدت، host را از پذیرش requestها معطل می‌کند. در .NET 6+، `BackgroundService` مقدار `ExecuteAsync` را **بدون** بلاک کردن startup اجرا می‌کند — یک دلیل دیگر برای ترجیح آن.

> [!tip] همیشه `stoppingToken` را رعایت کنید
> آن را در حلقه‌ها بررسی کنید و به هر فراخوانی async پاس دهید، تا خاتمه‌یافتن pod state نیمه‌نوشته باقی نگذارد.

---

**قبلی:** [[67 - Background Service]] · **بعدی:** [[69 - Quartz.NET]]

#rest-api/background-services
