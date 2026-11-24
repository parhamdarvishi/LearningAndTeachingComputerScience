---
title: ASP.NET Core Contents
chapter: 22
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - aspnet-core
created: 2026-11-14
---

> [!abstract] Chapter 22 — ASP.NET Core
> A map of the building blocks of an ASP.NET Core application — use it as a checklist of topics.

# 22 — ASP.NET Core Contents

## The building blocks

| # | Component | Covered in |
| :-: | --------- | ---------- |
| 1 | `Program.cs` | [[23 - Program.cs]] |
| 2 | Dependency injection (services) | [[27 - Dependency Injection]] |
| 3 | Middleware | [[35 - Middleware]] |
| 4 | Host | [[59 - Host]] |
| 5 | Servers | [[21 - ASP.NET Core Overview]] |
| 6 | Configuration | [[60 - Configuration]] |
| 7 | Environments | [[63 - Environments]] |
| 8 | Logging | [[65 - Logging]] |
| 9 | Routing | [[41 - Attribute Routing]] |
| 10 | Error handling | [[44 - Error Handling]] |
| 11 | Make HTTP requests | [[64 - Making HTTP Requests]] |
| 12 | Content root | [[23 - Program.cs]] |
| 13 | Web root | [[23 - Program.cs]] |
| 14 | Additional resources | Official docs |

## How they fit together

```text
Program.cs
 ├─ Configuration ───────────────► appsettings.json / env vars / CLI
 ├─ Logging ─────────────────────► Console, Serilog, OpenTelemetry
 ├─ Services (DI container) ─────► IServiceCollection ──► IServiceProvider
 ├─ Host ────────────────────────► WebApplication / Generic Host
 └─ Request pipeline (middleware)
      ├─ Routing
      ├─ Authentication / Authorization
      ├─ Endpoints → Controllers → Services → Data
      └─ Error handling (wraps everything)
```

> [!tip] Content root vs Web root
> - **Content root** — the base path of the application (`appsettings.json`, `wwwroot`, views).
> - **Web root** — the subfolder that serves static files, by default `wwwroot`.

---

**Prev:** [[21 - ASP.NET Core Overview]] · **Next:** [[23 - Program.cs]]

#rest-api/aspnet-core
