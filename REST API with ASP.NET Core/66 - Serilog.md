---
title: Serilog
chapter: 66
section: Observability
tags:
  - rest-api
  - aspnet-core
  - logging
  - serilog
created: 2026-11-14
---

> [!abstract] Chapter 66 — Observability
> **Serilog** — structured logs with multiple sinks and enrichers.

# 66 — Serilog

## Install

```powershell
dotnet add package Serilog.AspNetCore
```

## Configure in `Program.cs`

```csharp
using Serilog;

Log.Logger = new LoggerConfiguration()
    .ReadFrom.Configuration(builder.Configuration)
    .CreateLogger();

var builder = WebApplication.CreateBuilder(args);

builder.Host.UseSerilog();

var app = builder.Build();
app.UseSerilogRequestLogging();

app.MapControllers();
app.Run();
```

## `appsettings.json`

```json
{
  "Serilog": {
    "Using": [ "Serilog.Sinks.Console", "Serilog.Sinks.File" ],
    "MinimumLevel": {
      "Default": "Information",
      "Override": {
        "Microsoft": "Warning",
        "Microsoft.AspNetCore": "Warning",
        "Microsoft.EntityFrameworkCore": "Warning"
      }
    },
    "WriteTo": [
      { "Name": "Console" },
      {
        "Name": "File",
        "Args": {
          "path": "logs/api-.log",
          "rollingInterval": "Day",
          "retainedFileCountLimit": 14,
          "outputTemplate": "{Timestamp:yyyy-MM-dd HH:mm:ss.fff zzz} [{Level:u3}] {Message:lj} {Properties:j}{NewLine}{Exception}"
        }
      }
    ],
    "Enrich": [ "FromLogContext", "WithMachineName", "WithThreadId" ],
    "Properties": {
      "Application": "MyApi"
    }
  }
}
```

## The configuration sections

| Section | Purpose |
| ------- | ------- |
| **Using** | Specifies the type of **sinks** you want to use (e.g. Console and File) |
| **MinimumLevel** | Sets the **minimum log level** and the level of information |
| **WriteTo** | Configures **sinks** — here both console and file, with extra configuration |
| **Enrich** | Adds **additional context** to the log events |
| **Properties** | Adds **custom properties** to every log event |

## Enriching per request

```csharp
app.Use(async (context, next) =>
{
    using (LogContext.PushProperty("TraceId", context.TraceIdentifier))
    {
        await next();
    }
});
```

> [!tip] One request, one log line
> `UseSerilogRequestLogging()` collapses noisy framework logs into a single structured line per request (method, path, status, elapsed ms) — dramatically cheaper to store and easier to query.

> [!warning] Log to stdout in containers
> In Docker/Kubernetes, log to **stdout** and let the platform collect it. Writing files inside a container loses logs when the pod is replaced.

---

**Prev:** [[65 - Logging]] · **Next:** [[74 - CancellationToken]]

#rest-api/logging
