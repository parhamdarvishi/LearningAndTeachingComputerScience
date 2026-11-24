---
title: Environments
chapter: 63
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - environments
created: 2026-11-14
---

> [!abstract] Chapter 63 — ASP.NET Core
> **Execution environments** change behaviour without changing code.

# 63 — Environments

## Definition

> Execution environments, such as **Development**, **Staging** and **Production**, are available in ASP.NET Core.

## The three standard environments

| Environment | Typical use |
| ----------- | ----------- |
| **Development** | Local machine — detailed errors, Swagger, scope validation |
| **Staging** | Pre-production mirror — production-like config, real data shape |
| **Production** | Live — no stack traces, caching on, HTTPS enforced |

## How the environment is selected

```text
ASPNETCORE_ENVIRONMENT  ──►  app.Environment.EnvironmentName
```

Default is **`Production`** when the variable is not set.

## Branching on the environment

```csharp
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseExceptionHandler("/error");
app.UseHsts();

if (!app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
}
```

## Environment-specific classes

```csharp
public interface IEmailSender { Task SendAsync(string to, string subject); }

public class SmtpEmailSender : IEmailSender { /* real */ }
public class LogEmailSender  : IEmailSender { /* writes to the log */ }
```

```csharp
if (builder.Environment.IsDevelopment())
    builder.Services.AddScoped<IEmailSender, LogEmailSender>();
else
    builder.Services.AddScoped<IEmailSender, SmtpEmailSender>();
```

## Environment-specific settings files

```text
appsettings.json                  ← shared defaults
appsettings.Development.json      ← overrides for Development
appsettings.Staging.json
appsettings.Production.json
```

> [!danger] Never infer the environment from a header or query string
> The environment comes from the **process** (`ASPNETCORE_ENVIRONMENT`). Trusting a client-supplied value would let anyone enable Development mode.

> [!tip] Fail loudly on a missing setting
> Combine the environment with `ValidateOnStart()` so a Production deployment with a missing connection string fails immediately rather than at the first request.

---

**Prev:** [[62 - launchSettings.json]] · **Next:** [[65 - Logging]]

#rest-api/environments
