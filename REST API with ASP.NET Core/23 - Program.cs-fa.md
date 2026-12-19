---
title: Program.cs
lang: fa
dir: rtl
chapter: 23
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - program-cs
created: 2026-12-19
---

> [!abstract] فصل ۲۳ — ASP.NET Core
> `Program.cs` همان **entry point** است: host را می‌سازد، serviceها را ثبت می‌کند و request pipeline را compose می‌کند.

# ۲۳ — Program.cs

## مدل hosting کمینه (.NET 6+)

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

## دو فاز

| فاز | شیء | چه می‌کنید |
| ----- | ------ | ----------- |
| **Registration** | `WebApplicationBuilder` | افزودن serviceها، configuration، logging |
| **Pipeline** | `WebApplication` | اعلام ترتیب middleware و endpointها |

> [!warning] ترتیب همان رفتار است
> middleware **به همان ترتیبی که اضافه می‌شود** اجرا می‌شود. `UseAuthentication()` باید پیش از `UseAuthorization()` بیاید، و هر middleware مربوط به exception-handling باید **اول** ثبت شود تا همه‌چیز بعد از خودش را بپوشاند.

## content root و web root

| نام | پیش‌فرض | قابل‌پیکربندی از طریق |
| ---- | ------- | ---------------- |
| **Content root** | پوشهٔ پروژه | `WebApplicationOptions.ContentRootPath`، `SetBasePath()` |
| **Web root** | `wwwroot` | `WebApplicationOptions.WebRootPath`، `UseWebRoot()` |

> [!info] Environment و configuration
> `builder.Configuration` از قبل به `appsettings.json`، `appsettings.{Environment}.json`، **environment variableها** و **command-line argumentها** متصل است. به [[60 - Configuration]] و [[63 - Environments]] نگاه کنید.

---

**قبلی:** [[22 - ASP.NET Core Contents]] · **بعدی:** [[24 - Turning a Class into a Controller]]

#rest-api/aspnet-core
