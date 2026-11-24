---
title: Integrating the Developer Dashboard
chapter: 11
section: Developer Dashboard
tags:
  - dotnet-aspire
  - dashboard
  - docker
  - standalone
created: 2026-11-15
---

> [!abstract] Chapter 11 — Developer Dashboard
> Two ways to get the dashboard: **inside a .NET Aspire AppHost** (automatic) or **standalone as a container image** (for non-Aspire apps).

# 11 — Integrating the Developer Dashboard

## 🟩 Option A — Aspire App Host (automatic)

> [!quote] From the deck
> **Standalone .NET Aspire App Host** — run the AppHost and the dashboard is started with it; `OTEL_EXPORTER_OTLP_ENDPOINT` is injected into every resource.

```text
AspireApp7.AppHost (F5)
 ├── AspireApp7.ApiService   ← OTEL_EXPORTER_OTLP_ENDPOINT injected
 ├── AspireApp7.Web          ← OTEL_EXPORTER_OTLP_ENDPOINT injected
 └── dashboard                ← http://localhost:<port>, login token printed to console
```

## 🟩 Option B — Standalone dashboard container

> [!quote] From the deck
> ```bash
> docker run --rm -it \
>     -p 18888:18888 \
>     -p 4317:18889 \
>     -d \
>     --name aspire-dashboard \
>     mcr.microsoft.com/dotnet/aspire-dashboard:9.0.0
> ```
> (the deck shows the same command for the `8.0.0` tag)

| Port | Purpose |
| ---- | ------- |
| `18888` | the **dashboard UI** → open <http://localhost:18888> |
| `18889` | the **OTLP/gRPC** ingest endpoint inside the container, published as `4317` |

> [!warning] Port mapping is easy to get backwards
> The container listens on **18889** for OTLP, and the deck publishes it on host port **4317** (the OTLP convention). So apps point at `http://localhost:4317`.

## 🟩 Pointing an app at the standalone dashboard

```bash
# PowerShell
$env:OTEL_EXPORTER_OTLP_ENDPOINT = "http://localhost:4317"
```

```json
// appsettings.json — equivalent configuration entry
{
  "OTEL_EXPORTER_OTLP_ENDPOINT": "http://localhost:4317"
}
```

> [!info] Why this pairs perfectly with the default code
> Chapter 07’s exporter only activates **if** `OTEL_EXPORTER_OTLP_ENDPOINT` is set. No code change is required — set the variable and the same service starts reporting to the standalone dashboard.

## 🟩 Reading the login token

```text
# the container prints something like:
#   Login to the dashboard at http://localhost:18888/login?t=<token>
docker logs aspire-dashboard
```

> [!tip] Getting the data flowing
> 1. Start the container.
> 2. Open the UI with the token URL.
> 3. Start your app with `OTEL_EXPORTER_OTLP_ENDPOINT` set.
> 4. Hit an endpoint — resources, traces and metrics appear within seconds.

---

**Prev:** [[10 - Developer Dashboard]] · **Next:** [[12 - Orchestration Before]]

#dotnet-aspire/dashboard
