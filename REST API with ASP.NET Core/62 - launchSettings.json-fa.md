---
title: launchSettings.json
lang: fa
dir: rtl
chapter: 62
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - configuration
  - development
created: 2026-12-19
---

> [!abstract] فصل ۶۲ — ASP.NET Core
> پروفایل‌های launch برای **توسعهٔ محلی** — و چرا هرگز به production نمی‌رسند.

# ۶۲ — launchSettings.json

## مکان

```text
MyApi/
 ├─ Properties/
 │   └─ launchSettings.json
 ├─ Program.cs
 └─ MyApi.csproj
```

## مثال

```json
{
  "$schema": "https://json.schemastore.org/launchsettings.json",
  "profiles": {
    "https": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": true,
      "applicationUrl": "https://localhost:5001;http://localhost:5000",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Development"
      }
    },
    "staging": {
      "commandName": "Project",
      "applicationUrl": "https://localhost:5003",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Staging"
      }
    }
  }
}
```

## نکات کلیدی

> - می‌توانید **چندین profile** برای configurationهای مختلف اضافه کنید (مثل `dev`، `staging`).
> - **فقط در development استفاده می‌شود** — همراه اپ شما **publish نمی‌شود**.
> - می‌توانید تنظیمات این فایل را با **CLI optionها** یا **environment variableها** override کنید.

## Override از command line

```powershell
dotnet run --launch-profile staging
dotnet run --urls "https://localhost:7000"
$env:ASPNETCORE_ENVIRONMENT = "Production"; dotnet run
```

> [!warning] در production به آن تکیه نکنید
> `launchSettings.json` به خروجی publish کپی نمی‌شود. configuration در production از `appsettings.{Environment}.json`، environment variableها یا سیستم پیکربندی پلتفرم می‌آید.

> [!tip] Profile در برابر Environment
> یک **profile** راهی برای *شروع کردن* اپ به‌صورت محلی است؛ **environment** نحوهٔ *رفتار* اپ است (`Development`/`Staging`/`Production`). یک profile یک environment را ست می‌کند — به [[63 - Environments]] نگاه کنید.

---

**قبلی:** [[61 - Options Pattern]] · **بعدی:** [[63 - Environments]]

#rest-api/configuration
