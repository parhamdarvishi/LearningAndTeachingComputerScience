---
title: Hosting Integrations
chapter: 17
section: Integrations
tags:
  - dotnet-aspire
  - integrations
  - postgres
  - redis
  - containers
created: 2026-11-15
---

> [!abstract] Chapter 17 — Integrations
> **Hosting integrations** (AppHost side): one line models a service, and Aspire **pulls the container image and starts it** in Docker or Podman.

# 17 — Hosting Integrations

> [!quote] From the deck
> Automatically will pull down container image and start it in **Docker** or **Podman**!

## 🟪 Hosting Integration

> [!quote] From the deck — Hosting Integration
> ```csharp
> var builder = DistributedApplication.CreateBuilder(args);
>
> var postgres = builder.AddPostgres("postgres").WithPgAdmin();
> var db = postgres.AddDatabase("db");
>
> var cache = builder.AddRedis("cache");
>
> var apiService = builder.AddProject<Projects.ApiService>("apiservice")
>                         .WithReference(db);
>
> builder.AddProject<Projects.Web>("webfrontend")
>        .WithReference(apiService)
>        .WithReference(cache);
>
> builder.Build().Run();
> ```

## 🟪 What that creates

| Call | Result on your machine |
| ---- | ---------------------- |
| `AddPostgres("postgres")` | `postgres` container, volume, generated password |
| `.WithPgAdmin()` | an extra **pgAdmin** container, wired to the server |
| `.AddDatabase("db")` | a database **resource** (not a container) |
| `AddRedis("cache")` | `redis` container with a generated password |
| `.WithReference(db)` | connection string injected into the API |
| `.WithReference(cache)` | Redis connection injected into the web app |

```text
                      ┌──────────────── AppHost ────────────────┐
                      │                                        │
   ┌────────────┐     │   webfrontend ──WithReference──► cache │     ┌──────────┐
   │  browser   │────►│        │                              │────►│  redis   │
   └────────────┘     │        │ apiservice ──WithReference──► db     └──────────┘
                      │                              │         │
                      │                              ▼         │     ┌──────────┐
                      │                        postgres ───────┼────►│ postgres │
                      └────────────────────────────────────────┘     └──────────┘
                                                                    (+ pgAdmin)
```

> [!info] Container image, not an installer
> No SQL Server Express install, no local Redis service. Aspire runs the official image, so the developer machine matches the deployed environment much more closely.

> [!warning] First run is slow
> The first `dotnet run` downloads images (Postgres + pgAdmin + Redis). Subsequent runs reuse the cached images and volumes.

> [!tip] Local alternatives
> You are not forced into containers: integrations also support pointing at an **existing** server:
> ```csharp
> builder.AddConnectionString("db", "Server=localhost;Database=app;…");
> ```

---

**Prev:** [[16 - Service Discovery with .NET Aspire]] · **Next:** [[18 - Client Integrations]]

#dotnet-aspire/integrations
