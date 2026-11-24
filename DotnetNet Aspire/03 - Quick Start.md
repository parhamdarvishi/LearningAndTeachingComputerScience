---
title: Quick Start
chapter: 3
section: Getting Started
tags:
  - dotnet-aspire
  - getting-started
  - prerequisites
created: 2026-11-15
---

> [!abstract] Chapter 03 — Getting Started
> What must be installed **before** the first `dotnet run`: SDK, container runtime and an IDE — plus the official tutorial link.

# 03 — Quick Start

## 🟦 Prerequisites

> [!quote] From the deck — Prerequisites
> To work with .NET Aspire, you need the following installed locally:
> - **.NET 8.0** or **.NET 9.0**
> - An **OCI compliant container runtime**, such as: **Docker Desktop** or **Podman**. For more information, see *Container runtime*.
> - An IDE or code editor, such as: **Visual Studio 2022 version 17.9 or higher** *(optional)*, **Visual Studio Code** *(optional)*, **C# Dev Kit extension** *(optional)*, **JetBrains Rider with .NET Aspire plugin** *(optional)*.

| Requirement | Needed? | Notes |
| ----------- | :-----: | ----- |
| .NET 8.0 or .NET 9.0 SDK | ✔ required | the AppHost itself runs on it |
| OCI container runtime | ✔ required | Docker Desktop **or** Podman — Aspire pulls images for you |
| Visual Studio 2022 17.9+ | optional | best dashboard + AppHost debugging |
| Visual Studio Code + C# Dev Kit | optional | the .NET Aspire extension adds the dashboard |
| JetBrains Rider + Aspire plugin | optional | equivalent experience in Rider |

> [!warning] The one prerequisite people forget
> **A container runtime is mandatory**, even for a project that "only uses SQL Server locally". Integrations such as `AddPostgres` / `AddRedis` download and start a container image on first run. If Docker Desktop is not running, the AppHost starts but the resources stay stuck in **Starting**.

Official tutorial: <https://learn.microsoft.com/en-us/dotnet/aspire/get-started/build-your-first-aspire-app?pivots=visual-studio>

## 🟦 The two sentences that define Aspire

> [!quote] From the deck
> .NET Aspire provides **APIs for expressing resources and dependencies** within your distributed application. In addition to these APIs, there’s **tooling** that enables several compelling scenarios.
> The **orchestrator is intended for local development purposes and isn’t supported in production environments.**

> [!danger] Orchestrator ≠ production host
> The AppHost orchestrates *your development machine*. In production you deploy each resource with **your** platform of choice (Azure Container Apps, Kubernetes, App Service…). Aspire helps you *publish* — it is not a production scheduler.

## 🟦 Before you continue

Read [[04 - Terminology]] next — five words (*app model*, *AppHost*, *resource*, *integration*, *reference*) are used in every remaining chapter.

```bash
# the only command you really need to remember
dotnet new aspire-starter -o MyAspireApp
cd MyAspireApp
dotnet run --project MyAspireApp.AppHost
```

---

**Prev:** [[02 - Build Anything with a Unified Platform]] · **Next:** [[04 - Terminology]]

#dotnet-aspire/getting-started
