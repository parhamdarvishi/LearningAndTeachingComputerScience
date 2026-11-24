---
title: Visual Studio Tooling for .NET Aspire
chapter: 14
section: Tooling
tags:
  - dotnet-aspire
  - tooling
  - visual-studio
  - debugging
created: 2026-11-15
---

> [!abstract] Chapter 14 — Tooling
> What the Visual Studio experience adds on top of the CLI: templates, the AppHost as a **launchable project**, the resources tree and attached debugging.

# 14 — Visual Studio Tooling for .NET Aspire

## 🟥 The AppHost as a project

```text
Solution Explorer
├── AspireApp7                         ← solution
│   ├── AspireApp7.AppHost             ← startup project
│   │   ├── Connected Services
│   │   ├── Properties
│   │   ├── appsettings.json
│   │   └── C# Program.cs
│   ├── AspireApp7.ApiService
│   └── AspireApp7.Web
```

| Feature | What it gives you |
| ------- | ----------------- |
| **Templates** | `dotnet new aspire-starter` / *Add → .NET Aspire* items |
| **Startup project** | F5 on the AppHost launches the whole graph |
| **Resources tree** | the running resources and their state, inside the IDE |
| **Endpoints** | clickable URLs per resource |
| **Logs** | aggregated logs, per resource |
| **Debugging** | breakpoints can attach to the child processes |
| **Deploy** | `aspire publish` / generated manifests for the target platform |

## 🟥 Templates you get

```bash
dotnet new aspire-starter -o MyApp        # AppHost + ApiService + Web + ServiceDefaults
dotnet new aspire-apphost -o MyApp.AppHost
dotnet new aspire-servicedefaults -o MyApp.ServiceDefaults
dotnet new aspire-empty -o MyApp          # empty AppHost
```

> [!info] Same experience, three editors
> The deck’s *Tooling* pillar promises **Visual Studio, Visual Studio Code and the .NET CLI**. The AppHost is an ordinary C# project, so the CLI path (`dotnet run --project …AppHost`) always works — the IDE only adds convenience.

## 🟥 The debugging screenshot on the slide

> [!quote] From the deck (slide: *Visual Studio Tooling for .NET Aspire*)
> A debugger session stopped on `app.MapGet("/weatherforecast", …)` inside `Program.cs`, with the Resources / Dependencies / Frameworks / Packages / Projects panes visible on the right.

> [!tip] Breakpoints inside an orchestrated app
> Because the AppHost starts child projects as processes, Visual Studio can attach to them. When a breakpoint hits, the other resources keep running — which is how you debug a *distributed* call end-to-end.

> [!warning] Rider / VS Code parity
> JetBrains Rider needs the **.NET Aspire plugin**; VS Code needs the **C# Dev Kit + .NET Aspire** extension. Without them you can still run and debug the AppHost, but you lose the integrated resources view.

---

**Prev:** [[13 - Orchestration with .NET Aspire]] · **Next:** [[15 - Service Discovery Before]]

#dotnet-aspire/tooling
