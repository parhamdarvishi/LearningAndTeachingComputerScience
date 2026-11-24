---
title: Host
chapter: 59
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - host
created: 2026-11-14
---

> [!abstract] Chapter 59 — ASP.NET Core
> On startup, an ASP.NET Core app builds a **host** — the container for every resource the app needs.

# 59 — Host

## Definition

> On startup, an ASP.NET Core app **builds a host**. The host encapsulates **all of the app's resources**, such as:

- An **HTTP server implementation**
- **Middleware components**
- **Logging**
- **Dependency injection (DI) services**
- **Configuration**

## The three hosts

> There are three different hosts capable of running an ASP.NET Core app:

| Host | Also known as | When to use |
| ---- | ------------- | ----------- |
| **`WebApplication`** | Minimal Host | Modern apps (.NET 6+) — the default |
| **.NET Generic Host + `ConfigureWebHostDefaults`** | Generic Host with web defaults | Worker + web combined scenarios |
| **ASP.NET Core `WebHost`** | Legacy host | Older codebases (pre-3.0) only |

## Minimal host

```csharp
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
var app = builder.Build();
app.MapControllers();
app.Run();
```

## Generic host

```csharp
Host.CreateDefaultBuilder(args)
    .ConfigureWebHostDefaults(webBuilder =>
    {
        webBuilder.UseStartup<Startup>();
    })
    .Build()
    .Run();
```

## What the host owns

```text
Host
 ├─ IHostApplicationLifetime  (start / stop notifications)
 ├─ IConfiguration
 ├─ ILoggerFactory
 ├─ IServiceProvider          (the DI container)
 ├─ IServer (Kestrel / IIS / HTTP.sys)
 └─ IHostedService instances  (background services)
```

> [!info] Relationship to background services
> Every `IHostedService` — including `BackgroundService` and Quartz's scheduler — is **started and stopped by the host**. See [[67 - Background Service]].

> [!tip] Graceful shutdown
> `IHostApplicationLifetime.ApplicationStopping` fires before the host disposes services. Use it (or the `stoppingToken`) to finish in-flight work instead of being killed mid-operation.

---

**Prev:** [[85 - Anemic vs Rich Domain Model]] · **Next:** [[60 - Configuration]]

#rest-api/aspnet-core
