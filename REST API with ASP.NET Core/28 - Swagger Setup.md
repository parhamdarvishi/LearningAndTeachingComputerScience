---
title: Swagger Setup
chapter: 28
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - swagger
  - openapi
created: 2026-11-14
---

> [!abstract] Chapter 28 — Controllers
> Wiring up **Swagger / OpenAPI** so the API documents itself.

# 28 — Swagger

## Prerequisite

> You must have: `builder.Services.AddControllers();`

## 1. Install the packages

```powershell
dotnet add package Swashbuckle.AspNetCore.SwaggerUI
dotnet add package Swashbuckle.AspNetCore.SwaggerGen
```

## 2. Add to the service collection

```csharp
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
```

## 3. Add to the middleware pipeline

```csharp
app.UseSwagger();
app.UseSwaggerUI();
```

## Complete `Program.cs` excerpt

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.MapControllers();
app.Run();
```

## What each call does

| Call | Responsibility |
| ---- | -------------- |
| `AddEndpointsApiExplorer()` | Discovers endpoints & their metadata |
| `AddSwaggerGen()` | Generates the **OpenAPI** document from that metadata |
| `UseSwagger()` | Serves the JSON document (`/swagger/v1/swagger.json`) |
| `UseSwaggerUI()` | Serves the interactive UI (`/swagger`) |

> [!warning] Do not expose Swagger in production unprotected
> The OpenAPI document describes your entire surface area. Gate `UseSwaggerUI()` behind `IsDevelopment()` or protect it with authentication.

---

**Prev:** [[25 - ControllerBase and Its Value]] · **Next:** [[39 - ApiController Attribute]]

#rest-api/swagger
