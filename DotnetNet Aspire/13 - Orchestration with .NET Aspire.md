---
title: Orchestration with .NET Aspire
chapter: 13
section: Orchestration
tags:
  - dotnet-aspire
  - orchestration
  - apphost
created: 2026-11-15
---

> [!abstract] Chapter 13 — Orchestration
> The “**after**” picture: the whole startup story becomes **four lines of C#** in the AppHost — no property pages, no port lists, no start order.

# 13 — Orchestration with .NET Aspire

## 🟧 The generated Program.cs

> [!quote] From the deck — Orchestration
> ```csharp
> var builder = DistributedApplication.CreateBuilder(args);
>
> builder.AddProject<Projects.ApiService>("apiservice");
> builder.AddProject<Projects.Web>("webfrontend");
>
> builder.Build().Run();
> ```

> [!info] Line by line
> - `DistributedApplication.CreateBuilder(args)` — you are building an **app model**, not an ASP.NET app.
> - `AddProject<TProjects.ApiService>("apiservice")` — the resource name **`apiservice`** becomes the DNS name other resources use.
> - `builder.Build().Run()` — start everything, in the right order, and open the dashboard.

## 🟧 What the dashboard shows afterwards

```text
Resources                                             [ filter …
 Type     Name          State     Start time    Source                  Endpoints
 Project  apiservice    Running   2:34:57 PM    AspireApp7.ApiService…  —
 Project  webfrontend   Running   2:34:57 PM    AspireApp7.Web.csproj   https://localhost:7107
```

## 🟧 Before → After

| Concern | Before (ch. 12) | After |
| ------- | --------------- | ----- |
| Startup list | Solution property pages | `AddProject<...>` calls |
| Start order | manual | computed from `WithReference` graph |
| Ports | hard-coded in `launchSettings.json` | allocated & injected automatically |
| Logs | several consoles | one dashboard |
| Sharing with the team | `.suo` (local only) | `Program.cs` (in source control) |

> [!tip] Projects.* strongly typed names
> `Projects.ApiService` comes from the source-generated `AspireApp7.AppHost/Projects.cs`. It is **compile-time checked**: rename a project and the AppHost stops compiling instead of silently failing at runtime.

> [!success] Those four lines are the theme of the whole deck
> Everything that follows — service discovery (ch. 16), integrations (ch. 17), deployment (ch. 19) — is **more resources and more references** added to this same file.

## 🟧 DEMO

> [!example] DEMO — .NET Aspire – Orchestration
> ```bash
> dotnet run --project AspireApp7.AppHost
> ```
> Watch both projects start in the dashboard, then stop one from the dashboard and see the state change.

---

**Prev:** [[12 - Orchestration Before]] · **Next:** [[14 - Visual Studio Tooling for .NET Aspire]]

#dotnet-aspire/orchestration
