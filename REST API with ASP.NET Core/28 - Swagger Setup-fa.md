---
title: راه‌اندازی Swagger
lang: fa
dir: rtl
chapter: 28
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - swagger
  - openapi
created: 2026-12-19
---

> [!abstract] فصل ۲۸ — Controllerها
> راه‌اندازی **Swagger / OpenAPI** تا API خودش را مستند کند.

# ۲۸ — Swagger

## پیش‌نیاز

> باید داشته باشید: `builder.Services.AddControllers();`

## ۱. نصب پکیج‌ها

```powershell
dotnet add package Swashbuckle.AspNetCore.SwaggerUI
dotnet add package Swashbuckle.AspNetCore.SwaggerGen
```

## ۲. افزودن به service collection

```csharp
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
```

## ۳. افزودن به middleware pipeline

```csharp
app.UseSwagger();
app.UseSwaggerUI();
```

## برش کامل `Program.cs`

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

## هر فراخوانی چه می‌کند

| فراخوانی | مسئولیت |
| ---- | -------------- |
| `AddEndpointsApiExplorer()` | endpointها و metadata آن‌ها را کشف می‌کند |
| `AddSwaggerGen()` | سند **OpenAPI** را از آن metadata تولید می‌کند |
| `UseSwagger()` | سند JSON را سرو می‌کند (`/swagger/v1/swagger.json`) |
| `UseSwaggerUI()` | UI تعاملی را سرو می‌کند (`/swagger`) |

> [!warning] Swagger را در production بدون محافظت در معرض نگذارید
> سند OpenAPI تمام سطح API شما را توصیف می‌کند. `UseSwaggerUI()` را پشت `IsDevelopment()` قرار دهید یا با authentication محافظت کنید.

---

**قبلی:** [[25 - ControllerBase and Its Value]] · **بعدی:** [[39 - ApiController Attribute]]

#rest-api/swagger
