---
title: Service Discovery Before
chapter: 15
section: Service Discovery
tags:
  - dotnet-aspire
  - service-discovery
  - configuration
  - httpclient
created: 2026-11-15
---

> [!abstract] Chapter 15 — Service Discovery
> The “**before**” picture: endpoints hard-coded in `appsettings.json`, read by hand in `AddHttpClient`, and every environment needs its own copy.

# 15 — Service Discovery Before

## 🟫 appsettings.json

> [!quote] From the deck — configuration
> ```json
> {
>   "Logging": {
>     "LogLevel": {
>       "Default": "Information",
>       "Microsoft.AspNetCore": "Warning"
>     }
>   },
>   "AllowedHosts": "*",
>   "ProductEndpoint": "http://localhost:5228",
>   "ProductEndpointHttps": "https://localhost:7130"
> }
> ```

## 🟫 Program.cs

> [!quote] From the deck — the typed client
> ```csharp
> builder.Services.AddHttpClient<ProductService>(c =>
> {
>     var url = builder.Configuration["ProductEndpoint"]
>               ?? throw new InvalidOperationException("ProductEndpoint is not set");
>
>     c.BaseAddress = new(url);
> });
> ```

## 🟫 What this costs you

| Problem | Consequence |
| ------- | ----------- |
| Address baked into config | every environment needs a different value, manually |
| Port chosen in `launchSettings.json` | a port clash breaks the app silently at runtime |
| Scheme hard-coded (`http` vs `https`) | TLS issues differ per machine |
| Missing value | `InvalidOperationException` **at first request**, not at build |
| No health awareness | a dead dependency looks like a slow one |
| No retries | one blip = one failed user request |

```text
  Web  ──"http://localhost:5228"──►  API        ← where did this URL come from?
        ^ hard-coded string                    ← who assigns the port?
                                               ← what does production use?
```

> [!warning] The hidden coupling
> The front-end now *knows* the API’s port. Any change — a new container, a different port, a second replica — has to be replicated into configuration files that are **not** compile-checked.

> [!info] Which is why the next slide replaces this with one line
> Chapter 16 shows `.WithReference(apiService)` plus `https+http://apiservice` — a **name**, not an address.

---

**Prev:** [[14 - Visual Studio Tooling for .NET Aspire]] · **Next:** [[16 - Service Discovery with .NET Aspire]]

#dotnet-aspire/service-discovery
