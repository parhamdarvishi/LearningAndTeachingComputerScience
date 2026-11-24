---
title: IHostedService vs BackgroundService
chapter: 68
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - background-services
created: 2026-11-14
---

> [!abstract] Chapter 68 — ASP.NET Core
> The two contracts side by side, with complete implementations.

# 68 — IHostedService vs BackgroundService

## `IHostedService`

> The `IHostedService` interface defines **two methods**:

- `StartAsync(CancellationToken cancellationToken)` — called when the **application host starts**
- `StopAsync(CancellationToken cancellationToken)` — called when the application host is performing a **graceful shutdown**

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

### Use case

> **UseCase:** Suitable for more complex scenarios where you need **fine-grained control** over the service lifecycle.

## `BackgroundService`

> The `BackgroundService` class is an **abstract base class** that simplifies the implementation of background tasks. It provides a **single method** to override:
> `ExecuteAsync(CancellationToken stoppingToken)` — contains the logic for the background task and **runs until the application shuts down**.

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

### Use case

> **UseCase:** Ideal for **simpler, long-running tasks** that benefit from **reduced boilerplate code**.

## Comparison

| Concern | `IHostedService` | `BackgroundService` |
| ------- | ---------------- | ------------------- |
| Startup behaviour | Fully custom | Base class calls `ExecuteAsync` |
| Blocking `StartAsync` | ⚠️ Blocks host startup | ✅ Runs in the background |
| Cleanup on shutdown | Manual in `StopAsync` | Handled when `ExecuteAsync` returns |
| Boilerplate | High | Low |

> [!warning] `StartAsync` blocks startup
> A long-running `StartAsync` delays the host from accepting requests. In .NET 6+, `BackgroundService` runs `ExecuteAsync` **without** blocking startup — one more reason to prefer it.

> [!tip] Always honour `stoppingToken`
> Check it in loops and pass it to every async call, so a pod termination does not leave half-written state.

---

**Prev:** [[67 - Background Service]] · **Next:** [[69 - Quartz.NET]]

#rest-api/background-services
