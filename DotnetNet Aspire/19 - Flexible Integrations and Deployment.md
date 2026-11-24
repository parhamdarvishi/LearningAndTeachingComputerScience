---
title: Flexible Integrations and Deployment
chapter: 19
section: Deployment
tags:
  - dotnet-aspire
  - deployment
  - integrations
  - aspnet-core
created: 2026-11-15
---

> [!abstract] Chapter 19 — Deployment
> “**How you do it today**” versus the Aspire way: the AppHost is the single place where resources are declared — deployment targets become a matter of choice, not of rewriting.

# 19 — Flexible Integrations and Deployment

## 🟦 How you do it today

> [!quote] From the deck
> **How You Do It Today!** — AWS CDK · Azure Dev CLI · Visual Studio

| Tool | Scope | Downside |
| ---- | ----- | -------- |
| **AWS CDK** | infrastructure-as-code for AWS | separate model from the app |
| **Azure Dev CLI** (`azd`) | provisioning + deploy | another model to keep in sync |
| **Visual Studio** publish | per-project publish profiles | one profile per project |

> [!warning] The duplication problem
> Today the *same* topology is described **twice**: once in C# for local development, and again in YAML / CDK / publish profiles for deployment. The two drift apart silently, and only production notices.

## 🟦 The Aspire way

> [!quote] From the deck — AppHost
> ```csharp
> var builder = DistributedApplication.CreateBuilder(args);
>
> var cache = builder.AddRedis("cache")
>                    .WithRedisCommander();
>
> var api = builder.AddProject<Projects.MyWeatherHub_Api>("api")
>                  .WithReference(cache);
>
> var web = builder.AddProject<Projects.MyWeatherHub>("myweatherhub")
>                  .WithReference(api);
>
> builder.Build().Run();
> ```

## 🟦 One model, two consumers

```text
                ┌──────────── AppHost (C# app model) ────────────┐
                │  cache (Redis)   api (project)   web (project) │
                └───────┬───────────────────────────────┬────────┘
                        │                               │
              dotnet run (development)         aspire publish / azd
                        │                               │
                        ▼                               ▼
              local processes & containers      deployment artifacts
              + Developer Dashboard             (manifests / Bicep / …)
```

| Need | Tool |
| ---- | ---- |
| local run | `dotnet run --project …AppHost` |
| deployment artifacts | `aspire publish` / `azd up` with an Aspire-aware integration |
| inspect topology | Developer Dashboard (ch. 10) |

> [!info] `WithRedisCommander()` and friends
> Tooling extensions such as `WithRedisCommander()`, `WithPgAdmin()` or `WithDataVolume()` are part of the same fluent model — development conveniences declared **next to** the resource they belong to, not in a separate script.

> [!success] Why "flexible"
> Because the topology lives in **one** C# file, you can change target platform without touching application code: the services already receive their configuration through injected environment variables (ch. 16), so they do not care *where* they run.

> [!tip] Deployment checklist
> - `AddServiceDefaults()` in every resource (telemetry, resilience, health).
> - Named resources, referenced with `WithReference` — never hard-coded URLs.
> - Secrets from a secret store, not from `appsettings.json`.
> - Health endpoints protected and wired to your platform’s probes.

---

**Prev:** [[18 - Client Integrations]] · **Next:** [[20 - References and Why Aspire]]

#dotnet-aspire/deployment
