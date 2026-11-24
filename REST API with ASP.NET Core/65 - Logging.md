---
title: Logging
chapter: 65
section: Observability
tags:
  - rest-api
  - aspnet-core
  - logging
created: 2026-11-14
---

> [!abstract] Chapter 65 — Observability
> Built-in logging providers, why logging matters, and how to structure log output.

# 65 — Logging

## Built-in providers

> Available providers include:

| Provider | Notes |
| -------- | ----- |
| **Console** | Default; ideal for containers |
| **Debug** | Writes to the debugger output window |
| **Event Tracing on Windows** | ETW |
| **Windows Event Log** | Windows services |
| **TraceSource** | Legacy integration |
| **Azure App Service** | Platform log stream |
| **Azure Application Insights** | Full telemetry pipeline |

## Benefits of logging

> **Benefit of logging**

| Benefit | What it gives you |
| ------- | ----------------- |
| **User activity tracking** | Who did what, when |
| **Historical data** | Trend and audit history |
| **Monitoring and performance analysis** | Latency, throughput, error rate |
| **Debugging and troubleshooting** | The only artifact after an incident |
| **Security** | Detection of abuse, failed logins, anomalies |

## Log levels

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

| Level | Use for |
| ----- | ------- |
| `Trace` | Very detailed internals (rarely enabled) |
| `Debug` | Development diagnostics |
| `Information` | Normal application flow |
| `Warning` | Unexpected but handled |
| `Error` | Failed operation |
| `Critical` | The app cannot continue |

## Configuration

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

> [!tip] Use structured logging placeholders
> `LogInformation("Product {ProductId}", id)` — **not** string interpolation. Only structured placeholders become queryable properties in Serilog, OpenTelemetry and Application Insights.

> [!warning] Never log secrets or PII
> Tokens, passwords, connection strings, national IDs and card numbers must be redacted. See [[73 - HTTPS, TLS and HSTS]] for defence in depth.

---

**Prev:** [[64 - Making HTTP Requests]] · **Next:** [[66 - Serilog]]

#rest-api/logging
