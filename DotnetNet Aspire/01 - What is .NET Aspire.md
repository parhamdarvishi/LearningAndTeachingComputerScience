---
title: What is .NET Aspire
chapter: 1
section: Introduction & Platform
tags:
  - dotnet-aspire
  - introduction
  - cloud-ready
created: 2026-11-15
---

> [!abstract] Chapter 01 — Introduction & Platform
> The one-line definition, the resources that go with it, and the three pillars (**orchestration**, **integrations**, **tooling**) plus the *Why?* answer.

# 01 — What is .NET Aspire

> [!quote] Definition from the deck
> **.NET Aspire** — a cloud ready stack for building **observable, production ready, distributed applications**.

**All Learning Resources** → <https://aka.ms/letslearn/dotnet/aspire>
**Workshop Repository** → <https://github.com/dotnet-presentations/dotnet-aspire-workshop>

## 🟪 The four words that matter

| Word | What it means in practice |
| ---- | ------------------------- |
| **Cloud ready** | The same app model works on your machine and in the cloud — no rewrite when you deploy. |
| **Observable** | Logs, metrics and distributed traces are wired up from the first `dotnet new` — you do not add them later. |
| **Production ready** | Resiliency, health checks and telemetry are **on by default** instead of being a week-5 task. |
| **Distributed** | Multi-project apps, containers, databases, caches and cloud services are described in a single **C# app model**. |

## 🟪 Every App Needs …

```text
┌──────────────────────────────────────────────────────────────┐
│                        Every application                     │
├───────────────┬───────────────┬───────────────┬──────────────┤
│ Observability │ Observability │ Resiliency    │ Scalability  │
│ (logs/metrics │ (traces)      │ (retries,     │ (density)    │
│  /traces)     │               │  circuit br.) │              │
└───────────────┴───────────────┴───────────────┴──────────────┘
                                 Manageability
                      (config, certs, deployments, dashboards)
```

> [!info] The point of the slide
> None of these is hard on its own. Doing all of them **consistently, in every service, on every project** is what drains teams — and that is exactly what Aspire automates.

## 🟪 Why? — the three pillars

> [!quote] From the deck
> - **Orchestration:** .NET Aspire provides features for running and connecting multi-project applications and their dependencies for local development environments.
> - **Integrations:** .NET Aspire integrations are NuGet packages for commonly used services, such as Redis or Postgres, with standardized interfaces ensuring they connect consistently and seamlessly with your app.
> - **Tooling:** .NET Aspire comes with project templates and tooling experiences for Visual Studio, Visual Studio Code, and the .NET CLI to help you create and interact with .NET Aspire projects.

| Pillar | You write | Aspire gives you |
| ------ | --------- | ---------------- |
| Orchestration | one *AppHost* project | start/stop ordering, endpoints, env vars, dashboard |
| Integrations | `builder.AddRedis("cache")` | container pull, connection string, health check, telemetry |
| Tooling | nothing | templates, `.aspire` metadata, Visual Studio integration |

## 🟪 It’s still not easy

> [!warning] The problem Aspire solves
> The deck puts it bluntly: **“It’s Still Not Easy 🙁”**. Starting a distributed app means too many **choices** — and no **paved path** to follow. Aspire is that paved path: an opinionated default that you can still bend.

## 🟪 Works with ALL scales of applications

> [!success] Recap
> Small web app on one machine, or a dozen services with containers, events and identity — the **same** app model scales up with you. Nothing has to be thrown away when the architecture grows.

---

**Next:** [[02 - Build Anything with a Unified Platform]]

#dotnet-aspire/introduction
