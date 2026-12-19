---
title: Environmentها
lang: fa
dir: rtl
chapter: 63
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - environments
created: 2026-12-19
---

> [!abstract] فصل ۶۳ — ASP.NET Core
> **Execution environmentها** رفتار را بدون تغییر کد عوض می‌کنند.

# ۶۳ — Environmentها

## تعریف

> environmentهای اجرا، مثل **Development**، **Staging** و **Production**، در ASP.NET Core موجودند.

## سه environment استاندارد

| Environment | کاربرد معمول |
| ----------- | ----------- |
| **Development** | ماشین محلی — خطاهای تفصیلی، Swagger، scope validation |
| **Staging** | آینهٔ پیش-production — پیکربندی شبیه production، شکل داده واقعی |
| **Production** | زنده — بدون stack trace، caching روشن، HTTPS اجباری |

## چطور environment انتخاب می‌شود

```text
ASPNETCORE_ENVIRONMENT  ──►  app.Environment.EnvironmentName
```

وقتی متغیر ست نشده باشد، پیش‌فرض **`Production`** است.

## شاخه‌بندی بر اساس environment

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

## کلاس‌های مخصوص environment

```csharp
public interface IEmailSender { Task SendAsync(string to, string subject); }

public class SmtpEmailSender : IEmailSender { /* واقعی */ }
public class LogEmailSender  : IEmailSender { /* می‌نویسد در log */ }
```

```csharp
if (builder.Environment.IsDevelopment())
    builder.Services.AddScoped<IEmailSender, LogEmailSender>();
else
    builder.Services.AddScoped<IEmailSender, SmtpEmailSender>();
```

## فایل‌های تنظیمات مخصوص environment

```text
appsettings.json                  ← پیش‌فرض‌های مشترک
appsettings.Development.json      ← overrideها برای Development
appsettings.Staging.json
appsettings.Production.json
```

> [!danger] هرگز environment را از یک header یا query string استنتاج نکنید
> environment از **process** می‌آید (`ASPNETCORE_ENVIRONMENT`). اعتماد به مقدار ارائه‌شده توسط client به هر کسی اجازه می‌دهد Development mode را روشن کند.

> [!tip] روی تنظیم غایب پرصدا fail کنید
> environment را با `ValidateOnStart()` ترکیب کنید تا یک deployment در Production با connection string غایب فوراً fail کند، نه در اولین request.

---

**قبلی:** [[62 - launchSettings.json]] · **بعدی:** [[65 - Logging]]

#rest-api/environments
