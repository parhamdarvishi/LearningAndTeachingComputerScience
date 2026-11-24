---
title: Options Pattern
chapter: 61
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - configuration
  - options-pattern
created: 2026-11-14
---

> [!abstract] Chapter 61 — ASP.NET Core
> The **Options pattern**: strongly typed settings instead of magic strings.

# 61 — Options Pattern

## The problem

Reading configuration as strings scatters `configuration["Jwt:Issuer"]` across the codebase: no compile-time safety, no validation, no discoverability.

## The pattern

```csharp
public sealed class JwtOptions
{
    public const string SectionName = "Jwt";

    public string Issuer { get; set; } = "";
    public string Audience { get; set; } = "";
    public string Key { get; set; } = "";
    public int AccessTokenMinutes { get; set; } = 15;
}
```

```json
{
  "Jwt": {
    "Issuer": "https://localhost:5001",
    "Audience": "https://localhost:5001",
    "AccessTokenMinutes": 15
  }
}
```

```csharp
builder.Services
    .AddOptions<JwtOptions>()
    .Bind(builder.Configuration.GetSection(JwtOptions.SectionName))
    .ValidateDataAnnotations()
    .Validate(o => o.Key.Length >= 32, "Jwt:Key must be at least 32 characters.")
    .ValidateOnStart();
```

## Consuming it

```csharp
public class TokenService
{
    private readonly JwtOptions _options;
    public TokenService(IOptions<JwtOptions> options) => _options = options.Value;
}
```

| Interface | Lifetime | Reloads at runtime | Use when |
| --------- | -------- | ------------------ | -------- |
| `IOptions<T>` | Singleton | ❌ | Settings fixed at startup |
| `IOptionsSnapshot<T>` | Scoped | ✅ | Per-request settings |
| `IOptionsMonitor<T>` | Singleton | ✅ + `OnChange` | Long-lived consumers (background services) |

## Required package

> `Microsoft.Extensions.Options.ConfigurationExtensions`

This package provides the `Bind(IConfiguration)` and `Configure<T>(IConfiguration)` extensions.

> [!tip] `ValidateOnStart()` is not optional in production
> Without it, a missing `Jwt:Key` fails the first time a user logs in — with it, the app refuses to start, which is far easier to diagnose.

> [!info] Options vs. direct configuration
> - **Direct** (`IConfiguration["..."]`) — quick and dirty, good for a single value in `Program.cs`.
> - **Options** — the default for anything a service consumes. See [[60 - Configuration]].

---

**Prev:** [[60 - Configuration]] · **Next:** [[62 - launchSettings.json]]

#rest-api/configuration
