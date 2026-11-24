---
title: Configuration
chapter: 60
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - configuration
created: 2026-11-14
---

> [!abstract] Chapter 60 — ASP.NET Core
> The configuration framework: **name–value pairs from an ordered set of providers**.

# 60 — Configuration

## Definition

> ASP.NET Core provides a **configuration framework** that gets settings as **name-value pairs** from an **ordered set of configuration providers**. Built-in configuration providers are available for a variety of sources, such as **.json files, .xml files, environment variables and command-line arguments**. Write **custom configuration providers** to support other sources.

> By default, ASP.NET Core apps are configured to read from `appsettings.json`, environment variables, the command line, and more.

## Provider order (last wins)

```text
1. appsettings.json
2. appsettings.{Environment}.json
3. User secrets                (Development only)
4. Environment variables
5. Command-line arguments
   ▲
   └── later providers override earlier ones
```

## Reading values

```csharp
// Flat key
var cs = builder.Configuration.GetConnectionString("Default");

// Hierarchical key with ':'
var issuer = builder.Configuration["Jwt:Issuer"];

// Strongly typed (preferred)
builder.Services.Configure<JwtOptions>(builder.Configuration.GetSection("Jwt"));
```

## IOptions family

| Type | Lifetime | Reloads on change |
| ---- | -------- | ----------------- |
| `IOptions<T>` | Singleton | ❌ No |
| `IOptionsSnapshot<T>` | Scoped | ✅ Yes |
| `IOptionsMonitor<T>` | Singleton | ✅ Yes (+ `OnChange`) |

## Environment variables override

```powershell
# Windows PowerShell — ':' becomes '__'
$env:Jwt__Issuer = "https://api.example.com"
```

> [!warning] Never commit secrets
> `appsettings.json` is source-controlled. Secrets belong in **user secrets** (dev), **environment variables** or a **vault** (production). See [[57 - Identity Service (Part 3)]].

> [!tip] Fail fast on configuration
> ```csharp
> builder.Services.AddOptions<JwtOptions>()
>     .Bind(builder.Configuration.GetSection("Jwt"))
>     .ValidateDataAnnotations()
>     .ValidateOnStart();
> ```
> A misconfigured app should crash at startup, not on the first request.

---

**Prev:** [[59 - Host]] · **Next:** [[61 - Options Pattern]] · **Related:** [[62 - launchSettings.json]]

#rest-api/configuration
