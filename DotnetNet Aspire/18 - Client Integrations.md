---
title: Client Integrations
chapter: 18
section: Integrations
tags:
  - dotnet-aspire
  - integrations
  - redis
  - output-cache
  - telemetry
created: 2026-11-15
---

> [!abstract] Chapter 18 — Integrations
> **Client integrations** (consumer side): one line registers the client **with retries, health checks, logging and telemetry** — already configured.

# 18 — Client Integrations

> [!quote] From the deck
> Configures service with **retries**, **corresponding health checks**, **logging**, and **telemetry**!!!!

## 🟪 Client Integration

> [!quote] From the deck — Client Integration
> ```csharp
> var builder = WebApplication.CreateBuilder(args);
>
> builder.AddServiceDefaults();
> builder.AddRedisOutputCache("cache");
>
> builder.Services.AddRazorComponents()
>        .AddInteractiveServerComponents();
>
> var app = builder.Build();
>
> app.UseOutputCache();
>
> app.MapRazorComponents<App>()
>    .AddInteractiveServerRenderMode();
>
> app.MapDefaultEndpoints();
>
> app.Run();
> ```

## 🟪 The two lines that matter

| Line | Effect |
| ---- | ------ |
| `builder.AddServiceDefaults();` | observability + resiliency + health checks (ch. 06–09) |
| `builder.AddRedisOutputCache("cache");` | Redis-backed output cache client, `cache` = the **resource name** from the AppHost |
| `app.UseOutputCache();` | enables the middleware that uses that store |
| `app.MapDefaultEndpoints();` | maps `/health` and `/alive` |

> [!info] The resource name is the contract
> `AddRedisOutputCache("cache")` connects because the AppHost declared a resource called **`cache`**. Rename it in the AppHost and the client lookup fails — the name *is* the connection.

## 🟪 `AddServiceDefaults()` — what you get

```text
builder.AddServiceDefaults()
 ├── OpenTelemetry  (logs · metrics · traces → OTLP)      ch. 07
 ├── Resilience     (retry · timeout · circuit breaker)   ch. 08
 └── Health checks  (/health · /alive)                    ch. 09
```

| Benefit | Why it matters for a client |
| ------- | --------------------------- |
| instrumentation | Redis calls appear in traces next to HTTP spans |
| resilience | transient connection blips are retried |
| health checks | `/health` can report the cache dependency |
| logging | correlated with the rest of the app model |

> [!tip] The pattern behind every client integration
> ```csharp
> builder.AddServiceDefaults();          // platform defaults
> builder.AddRedisOutputCache("cache");  // service-specific client
> …
> app.MapDefaultEndpoints();             // health endpoints
> ```
> Swap `RedisOutputCache` for `AddNpgsqlDataSource`, `AddAzureBlobClient`, `AddRabbitMQClient`… the shape never changes.

> [!warning] Hosting + client come in pairs
> The AppHost needs `Aspire.Hosting.Redis`, the web app needs `Aspire.StackExchange.Redis.OutputCaching`. A missing half shows up as “no container started” or “connection string not found”.

## 🟪 DEMO

> [!example] DEMO — .NET Aspire – Integrations
> Run the AppHost, open **Resources**, confirm `cache` is a **Container** that reports *Running*, then hit the front-end twice and watch the second request served from the cache in **Traces**.

---

**Prev:** [[17 - Hosting Integrations]] · **Next:** [[19 - Flexible Integrations and Deployment]]

#dotnet-aspire/integrations
