---
title: Orchestration پیش از Aspire
lang: fa
dir: rtl
chapter: 12
section: Orchestration
tags:
  - dotnet-aspire
  - orchestration
  - visual-studio
  - launch-settings
created: 2026-11-15
---

> [!abstract] فصل ۱۲ — Orchestration
> تصویر «**before**»: چند پروژهٔ startup، `launchSettings.json`، پورت‌های دستی و ترتیب شروع دستی.

# ۱۲ — Orchestration پیش از Aspire

## 🟧 قبلاً چطور انجام می‌شد

> [!quote] از اسلاید
> **Solution → WebfrontEnd → Property Pages → Startup Project → Multiple startup projects**
> به‌همراه `launchSettings.json` دست‌ویرایش‌شده روی هر پروژه.

```json
// launchSettings.json (one file per project)
{
  "profiles": {
    "MyWebApi": {
      "commandName": "Project",
      "launchBrowser": false,
      "applicationUrl": "https://localhost:7130;http://localhost:5228"
    },
    "WebfrontEnd": {
      "commandName": "Project",
      "launchBrowser": true,
      "applicationUrl": "https://localhost:7107"
    }
  }
}
```

## 🟧 چک‌لیست دستی

| گام | کجا | درد |
| ---- | ----- | ---- |
| انتخاب *Multiple startup projects* | property pageهای Solution | با تیم به اشتراک گذاشته نمی‌شود (`.suo`) |
| انتخاب **ترتیب شروع** با دست | مغز شما / یک صفحهٔ wiki | ترتیب غلط → connection refused |
| درست‌کردن پورت‌ها | هر `launchSettings.json` | برخورد پورت بین پروژه‌ها |
| کپی connection stringها | `appsettings.json` | واگرایی بین ماشین‌ها |
| شروع containerها | Docker Desktop، جداگانه | به‌راحتی فراموش می‌شود |
| تماشای logها | چند پنجرهٔ console | بدون correlation بین آن‌ها |

```text
 B E F O R E                       ┌─ Start order is implicit and manual ─┐
 ─────────                         │ 1. postgres?  2. api?  3. web?      │
   VS  ──► MyWebApi   (port 7130)  └─────────────────────────────────────┘
   VS  ──► WebfrontEnd(port 7107)        ^ you have to remember it
   VS  ──► container? (by hand)
   VS  ──► logs in 3 windows
```

> [!warning] کار می‌کند — تا وقتی که نکند
> هیچ چیز این‌جا *غلط* نیست. این صرفاً **state به ازای هر توسعه‌دهنده** است: ذخیره‌شده در فایل‌های پروژه، در ذهن شما و در یک README. آن را در پنج سرویس و دو دیتابیس ضرب کنید و onboard کردن یک هم‌تیمی تازه یک روز طول می‌کشد.

> [!info] اسلاید عمداً این را قبل از اسلاید Aspire گذاشته
> فصل ۱۳ این کل چک‌لیست را با یک فایل C# در AppHost جایگزین می‌کند، که دقیقاً همان عکس «after» در جفت اسلاید است.

---

**قبلی:** [[11 - Integrating the Developer Dashboard]] · **بعدی:** [[13 - Orchestration with .NET Aspire]]

#dotnet-aspire/orchestration
