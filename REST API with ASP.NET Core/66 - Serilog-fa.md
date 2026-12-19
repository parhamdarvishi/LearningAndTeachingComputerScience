---
title: Serilog
lang: fa
dir: rtl
chapter: 66
section: Observability
tags:
  - rest-api
  - aspnet-core
  - logging
  - serilog
created: 2026-12-19
---

> [!abstract] فصل ۶۶ — Observability
> **Serilog** — logهای structured با چندین sink و enricher.

# ۶۶ — Serilog

## نصب

```powershell
dotnet add package Serilog.AspNetCore
```

## پیکربندی در `Program.cs`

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

## بخش‌های پیکربندی

| بخش | هدف |
| ------- | ------- |
| **Using** | نوع **sinkهایی** را که می‌خواهید استفاده کنید مشخص می‌کند (مثل Console و File) |
| **MinimumLevel** | **حداقل سطح log** و سطح اطلاعات را تعیین می‌کند |
| **WriteTo** | **sinkها** را پیکربندی می‌کند — این‌جا هم console و هم file، با پیکربندی اضافه |
| **Enrich** | **زمینهٔ اضافی** به log eventها اضافه می‌کند |
| **Properties** | **propertyهای سفارشی** به هر log event اضافه می‌کند |

## Enrich کردن به‌ازای هر request

```csharp
app.Use(async (context, next) =>
{
    using (LogContext.PushProperty("TraceId", context.TraceIdentifier))
    {
        await next();
    }
});
```

> [!tip] یک request، یک خط log
> `UseSerilogRequestLogging()` logهای پرنویز framework را به یک خط structured به‌ازای هر request جمع می‌کند (متد، مسیر، status، elapsed ms) — ذخیره‌اش به‌طور چشمگیری ارزان‌تر و query‌اش آسان‌تر.

> [!warning] در containerها به stdout log کنید
> در Docker/Kubernetes، به **stdout** log کنید و بگذارید پلتفرم جمعش کند. نوشتن فایل داخل یک container، logها را وقتی pod جایگزین می‌شود از دست می‌دهد.

---

**قبلی:** [[65 - Logging]] · **بعدی:** [[74 - CancellationToken]]

#rest-api/logging
