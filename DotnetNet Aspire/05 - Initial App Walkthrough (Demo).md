---
title: Initial App Walkthrough (Demo)
chapter: 5
section: Getting Started
tags:
  - dotnet-aspire
  - demo
  - workshop
created: 2026-11-15
---

> [!abstract] Chapter 05 — Getting Started
> **Demo** slide: run the starter app from the workshop repository and read the dashboard with your own eyes.

# 05 — Initial App Walkthrough (Demo)

> [!example] DEMO — Initial App Walkthrough
> **Clone:** <https://github.com/dotnet-presentations/dotnet-aspire-workshop>

## 🟦 What to do in the demo

```bash
# 1. clone the workshop material
git clone https://github.com/dotnet-presentations/dotnet-aspire-workshop
cd dotnet-aspire-workshop

# 2. make sure a container runtime is up (Docker Desktop or Podman)
docker info

# 3. run the AppHost - this starts every resource
dotnet run --project MyWeatherHub/MyWeatherHub.AppHost
```

## 🟦 What to look at while it runs

| Where | What you should see |
| ----- | ------------------- |
| Console | the dashboard URL, printed as `Login to the dashboard at http://localhost:…` |
| **Resources** page | each resource: type, name, **state**, start time, endpoints |
| **Structured logs** | per-resource log stream, filterable |
| **Traces** | a distributed trace spanning web → api → database |
| **Metrics** | runtime / ASP.NET Core / HttpClient instruments |
| **Console logs** | the raw stdout of each process |

> [!tip] The 30-second sanity check
> If every resource is **Running** and a trace shows more than one span, the *Smart Defaults* are working — no configuration was written by hand.

## 🟦 Typical starter topology

```text
MyWeatherHub.AppHost          ← orchestration entry point
 ├── MyWeatherHub.Web          (Blazor / front-end)
 ├── MyWeatherHub.ApiService   (API)
 └── MyWeatherHub.ServiceDefaults (shared extensions)
```

> [!info] Why a demo now, before the theory
> The next chapters open the *ServiceDefaults* file that this demo generated. Seeing the dashboard first makes `AddServiceDefaults()` in chapter 06–09 feel concrete rather than abstract.

---

**Prev:** [[04 - Terminology]] · **Next:** [[06 - Smart Defaults Overview]]

#dotnet-aspire/demo
