---
title: Terminology
chapter: 4
section: Getting Started
tags:
  - dotnet-aspire
  - getting-started
  - app-model
  - terminology
created: 2026-11-15
---

> [!abstract] Chapter 04 — Getting Started
> The five words the whole deck depends on: **app model**, **app host**, **resource**, **integration**, **reference**.

# 04 — Terminology

> [!quote] From the deck
> Before continuing, consider some common terminology used in .NET Aspire.

## 🟦 1. App model

> A collection of **resources** that make up your distributed application (`DistributedApplication`), defined within the `Aspire.Hosting.ApplicationModel` namespace. For a more formal definition, see *Define the app model*.

```csharp
// the app model is literally the builder graph you write in Program.cs
var builder = DistributedApplication.CreateBuilder(args);
```

## 🟦 2. App host / Orchestrator project

> The .NET project that orchestrates the app model, named with the **`*AppHost`** suffix (by convention).

```text
MyWeatherHub/
├── MyWeatherHub.AppHost/        ← orchestrates everything
├── MyWeatherHub.ApiService/     ← a resource
├── MyWeatherHub.Web/            ← a resource
└── MyWeatherHub.ServiceDefaults/← shared defaults
```

## 🟦 3. Resource

> A resource is a dependent part of an application, such as a **.NET project, container, executable, database, cache, or cloud service**. It represents any part of the application that can be managed or referenced.

| Resource kind | Added with |
| ------------- | ---------- |
| .NET project | `AddProject<TProjects.X>("name")` |
| container | `AddContainer("name", "image:tag")` |
| executable | `AddExecutable(...)` / `AddNpmApp(...)` |
| database | `AddDatabase("db")` on a server resource |
| cache | `AddRedis("cache")` |
| cloud service | Azure integrations (`AddAzureStorage`, …) |

## 🟦 4. Integration

> An integration is a **NuGet package** for either the **app host** that **models a resource**, or a package that **configures a client** for use in a consuming app.

> [!info] Two halves of the same pair
> `Aspire.Hosting.Redis` (hosting side, used in the AppHost) + `Aspire.StackExchange.Redis` (client side, used in the API). One adds the container, the other adds the client, health check and telemetry.

## 🟦 5. Reference

> A reference defines a **connection between resources**, expressed as a dependency using the **`WithReference`** API.

```csharp
var apiService = builder.AddProject<Projects.ApiService>("apiservice");

builder.AddProject<Projects.Web>("webfrontend")
       .WithReference(apiService);   // ← reference / dependency
```

> [!tip] Mental model
> - **AppHost** = the wiring diagram.
> - **Resource** = a box on the diagram.
> - **WithReference** = an arrow between boxes.
> - **Integration** = the NuGet package that knows how to draw that kind of box.

> [!success] Recap
> If you can say *“the AppHost references a Postgres resource through the hosting integration”*, you already know 80 % of the vocabulary used in chapters 12–19.

---

**Prev:** [[03 - Quick Start]] · **Next:** [[05 - Initial App Walkthrough (Demo)]]

#dotnet-aspire/terminology
