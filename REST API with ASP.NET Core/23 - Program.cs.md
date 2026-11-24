---
title: Program.cs
chapter: 23
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - program-cs
created: 2026-11-14
---

> [!abstract] Chapter 23 — ASP.NET Core
> `Program.cs` is the **entry point**: it builds the host, registers services and composes the request pipeline.

# 23 — Program.cs

## Minimal hosting model (.NET 6+)

```csharp
var builder = WebApplication.CreateBuilder(args);

// 1. Services (DI registrations)
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// 2. Middleware pipeline (order matters!)
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
```

## Two phases

| Phase | Object | What you do |
| ----- | ------ | ----------- |
| **Registration** | `WebApplicationBuilder` | Add services, configuration, logging |
| **Pipeline** | `WebApplication` | Declare middleware order and endpoints |

> [!warning] Order is behaviour
> Middleware runs **in the order it is added**. `UseAuthentication()` must come before `UseAuthorization()`, and any exception-handling middleware must be registered **first** to catch everything after it.

## Content root and web root

| Name | Default | Configurable via |
| ---- | ------- | ---------------- |
| **Content root** | Project directory | `WebApplicationOptions.ContentRootPath`, `SetBasePath()` |
| **Web root** | `wwwroot` | `WebApplicationOptions.WebRootPath`, `UseWebRoot()` |

> [!info] Environment and configuration
> `builder.Configuration` is already wired up to `appsettings.json`, `appsettings.{Environment}.json`, **environment variables**, and **command-line arguments**. See [[60 - Configuration]] and [[63 - Environments]].

---

**Prev:** [[22 - ASP.NET Core Contents]] · **Next:** [[24 - Turning a Class into a Controller]]

#rest-api/aspnet-core
