---
title: launchSettings.json
chapter: 62
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - configuration
  - development
created: 2026-11-14
---

> [!abstract] Chapter 62 — ASP.NET Core
> The **local development** launch profiles — and why they never reach production.

# 62 — launchSettings.json

## Location

```text
MyApi/
 ├─ Properties/
 │   └─ launchSettings.json
 ├─ Program.cs
 └─ MyApi.csproj
```

## Example

```json
{
  "$schema": "https://json.schemastore.org/launchsettings.json",
  "profiles": {
    "https": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": true,
      "applicationUrl": "https://localhost:5001;http://localhost:5000",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Development"
      }
    },
    "staging": {
      "commandName": "Project",
      "applicationUrl": "https://localhost:5003",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Staging"
      }
    }
  }
}
```

## Key facts

> - You can add **multiple profiles** for different configurations (e.g. `dev`, `staging`).
> - It is **only used in development** — it is **not published** with your app.
> - You can **override settings** from this file using **CLI options** or **environment variables**.

## Overriding at the command line

```powershell
dotnet run --launch-profile staging
dotnet run --urls "https://localhost:7000"
$env:ASPNETCORE_ENVIRONMENT = "Production"; dotnet run
```

> [!warning] Do not depend on it in production
> `launchSettings.json` is not copied to the published output. Production configuration comes from `appsettings.{Environment}.json`, environment variables or the platform's configuration system.

> [!tip] Profile vs environment
> A **profile** is a way to *start* the app locally; an **environment** is how the app *behaves* (`Development`/`Staging`/`Production`). One profile sets one environment — see [[63 - Environments]].

---

**Prev:** [[61 - Options Pattern]] · **Next:** [[63 - Environments]]

#rest-api/configuration
