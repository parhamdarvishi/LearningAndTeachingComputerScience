---
title: API Versioning
chapter: 95
section: API Design
tags:
  - rest-api
  - aspnet-core
  - versioning
created: 2026-11-14
---

> [!abstract] Chapter 95 — API Design
> Why APIs need versions, and the three ways to expose the version **in the URL or headers**.

# 95 — API Versioning

## Install the packages

```powershell
dotnet add package Asp.Versioning.Mvc
dotnet add package Asp.Versioning.Mvc.ApiExplorer
```

## Where to put the version

> **Expose in URL:**

| Strategy | Example |
| -------- | ------- |
| **URL versioning** | `https://localhost:5001/api/v1/workouts` |
| **Header versioning** | `https://localhost:5001/api/workouts -H 'X-Api-Version: 1'` |
| **Query parameter versioning** | `https://localhost:5001/api/workouts?api-version=1` |

> **Log version in external resource**

## Configuration

```csharp
builder.Services
    .AddApiVersioning(options =>
    {
        options.DefaultApiVersion = new ApiVersion(1, 0);
        options.AssumeDefaultVersionWhenUnspecified = true;
        options.ReportApiVersions = true;
        options.ApiVersionReader = ApiVersionReader.Combine(
            new UrlSegmentApiVersionReader(),
            new HeaderApiVersionReader("X-Api-Version"),
            new QueryStringApiVersionReader("api-version"));
    })
    .AddApiExplorer(options =>
    {
        options.GroupNameFormat = "'v'VVV";
        options.SubstituteApiVersionInUrl = true;
    });
```

```csharp
[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/[controller]")]
public class WorkoutsController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok();
}
```

## When a version bump is required

> **Api Versioning**

| Breaking change | Require a new version? |
| --------------- | :---------------------: |
| **Removing or renaming APIs or API parameters** | ✅ Yes |
| **Changing the behavior of existing APIs** | ✅ Yes |
| **Changing the API response contract** | ✅ Yes |
| **Changing the API error codes** | ✅ Yes |
| Adding a new optional field | ❌ No |
| Adding a new endpoint | ❌ No |

> Reference: [`https://dev.to/roelvs/comprehensive-guide-to-api-versioning-in-net-8-1i9j`](https://dev.to/roelvs/comprehensive-guide-to-api-versioning-in-net-8-1i9j)

## Which strategy?

| Strategy | Pros | Cons |
| -------- | ---- | ---- |
| **URL segment** (`/v1/`) | Visible, cacheable, easy to route | URL churn |
| **Header** (`X-Api-Version`) | Clean URLs | Invisible; harder to test in a browser |
| **Query string** | Easy to try manually | Pollutes caching keys |

> [!tip] URL versioning is the pragmatic default
> It is explicit, works through every proxy and cache, and needs no client configuration. Add header support as a **compatible** alternative for clients that cannot change URLs.

> [!warning] Do not version silently
> Changing behaviour without bumping the version is the single most common way to break integrations. Treat the version as part of the **contract** (see [[01 - What is an API]]).

---

**Prev:** [[94 - AutoMapper]] · **Next:** [[96 - Health Checks]]

#rest-api/versioning
