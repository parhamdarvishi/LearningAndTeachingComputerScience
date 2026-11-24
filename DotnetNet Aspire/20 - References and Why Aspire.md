---
title: References and Why Aspire
chapter: 20
section: Summary
tags:
  - dotnet-aspire
  - references
  - learning
  - demo
created: 2026-11-15
---

> [!abstract] Chapter 20 — Summary
> The closing slides: **learning resources**, the **Why?** recap, the “**Add to any app**” JavaScript / Angular demo, and the reference links from the deck.

# 20 — References and Why Aspire

## 🟩 Learning resources

> [!quote] From the deck
> **Learning Resources** — <https://aka.ms/letslearn/dotnet/aspire> · <https://aka.ms/aspire/videos>
> **Documentation** — <https://aka.ms/dotnet-aspire>
> **Engage with team on GitHub** — <https://github.com/dotnet/aspire>
> **Presenter** — `/@Account` *Name* — `/@Account` *Company Name*

| Resource | Link |
| -------- | ---- |
| All learning resources | <https://aka.ms/letslearn/dotnet/aspire> |
| Videos | <https://aka.ms/aspire/videos> |
| Documentation | <https://aka.ms/dotnet-aspire> |
| Source & issues | <https://github.com/dotnet/aspire> |
| Workshop repository | <https://github.com/dotnet-presentations/dotnet-aspire-workshop> |

## 🟩 Why? — the three pillars (recap)

> [!quote] From the deck
> - **Orchestration:** .NET Aspire provides features for running and connecting multi-project applications and their dependencies for local development environments.
> - **Integrations:** .NET Aspire integrations are NuGet packages for commonly used services, such as Redis or Postgres, with standardized interfaces ensuring they connect consistently and seamlessly with your app.
> - **Tooling:** .NET Aspire comes with project templates and tooling experiences for Visual Studio, Visual Studio Code, and the .NET CLI to help you create and interact with .NET Aspire projects.

## 🟩 Add to any app — JavaScript / Angular

> [!quote] From the deck
> ```csharp
> builder.AddNpmApp("angular", "../AspireJavaScript.Angular")
>        .WithReference(apiService)
>        .WithHttpEndpoint(env: "PORT")
>        .WithExternalHttpEndpoints()
>        .PublishAsDockerFile();
> ```

```text
Resources
 Type        Name      State    Start time   Source   Endpoints          Logs
 Executable  angular   Running  10:20:18 AM  npm      http://localhost:55573
 Executable  react     Running  10:20:18 AM  npm      http://localhost:55574
 Executable  vue       Running  10:20:18 AM  npm      http://localhost:55575
 Project     weatherapi Running 10:20:18 AM  AspireJavaScript.Mi…  —
```

| Line | Meaning |
| ---- | ------- |
| `AddNpmApp(name, path)` | a **non-.NET** resource: `npm` process |
| `WithReference(apiService)` | injects the API’s endpoint into the Node app |
| `WithHttpEndpoint(env: "PORT")` | passes the allocated port as `PORT` |
| `WithExternalHttpEndpoints()` | exposes it outside the app model |
| `PublishAsDockerFile()` | publish the front-end as a container |

## 🟩 Where each topic lives in this folder

| Topic | Note |
| ----- | ---- |
| Orchestration | [[13 - Orchestration with .NET Aspire]] |
| Integrations | [[17 - Hosting Integrations]] · [[18 - Client Integrations]] |
| Tooling | [[14 - Visual Studio Tooling for .NET Aspire]] |
| Dashboard | [[10 - Developer Dashboard]] · [[11 - Integrating the Developer Dashboard]] |
| Service discovery | [[16 - Service Discovery with .NET Aspire]] |
| Deployment | [[19 - Flexible Integrations and Deployment]] |

> [!success] The deck in one paragraph
> .NET Aspire is a **cloud ready stack** for **observable, production ready, distributed applications**. It gives you **smart defaults** (OpenTelemetry, resilience, health checks), a **developer dashboard**, **orchestration** of your whole app model in one C# file, **service discovery** by name, **integrations** that pull containers and configure clients, and **deployment** from the same model — for *any* scale of application, in .NET and beyond.

---

**Back to:** [[00 - Index]] · **Prev:** [[19 - Flexible Integrations and Deployment]]

#dotnet-aspire/summary
