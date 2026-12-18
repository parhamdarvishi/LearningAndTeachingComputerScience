---
title: ADO.NET چیست
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - ado-net
  - sql
  - foundations
created: 2026-11-14
---

> [!abstract] فصل ۰۱ — مبانی
> **ADO.NET** لایهٔ دسترسی به دادهٔ .NET است: مجموعهٔ componentهایی که یک application را به منبع داده‌اش وصل می‌کند و داده را به آن داخل و خارج می‌کند.

# ۰۱ — ADO.NET چیست؟

## تعریف

> [!quote] از منبع
> **ADO.NET** (مخفف **ActiveX Data Objects for .NET**) مجموعه‌ای از **componentها و libraryهای دسترسی به داده** است که مایکروسافت به‌عنوان بخشی از **.NET Framework** ارائه کرده است.
>
> از آن برای **اتصال به داده و دستکاری آن** از منابع دادهٔ متنوع — **پایگاه‌های داده**، **فایل‌های XML** و **web serviceها** — در applicationهایی که روی پلتفرم .NET ساخته شده‌اند استفاده می‌شود؛ از جمله **C#**، **VB.NET** و دیگر زبان‌های .NET.

## چه چیزهایی به شما می‌دهد

| قابلیت | معنا |
| ---------- | ------- |
| **Connect** | بازکردن یک اتصال به منبع داده (SQL Server، Oracle، MySQL، SQLite …) |
| **Command** | ارسال دستورات SQL — `SELECT`، `INSERT`، `UPDATE`، `DELETE` |
| **Read** | streamکردن سطرها با یک reader فقط‌رو‌به‌جلو، یا بارگذاری آن‌ها در یک مجموعهٔ درون‌حافظه‌ای |
| **Persist** | نگه‌داشتن داده در حافظه پس از بستن اتصال و فرستادن تغییرات به سرور |
| **هر منبعی** | پایگاه‌های دادهٔ رابطه‌ای، سندهای XML و web serviceها با *همان* مدل برنامه‌نویسی مدیریت می‌شوند |

## دو راه برای کار با داده

ADO.NET راهی برای تعامل با داده به‌صورت **متصل (connected)** و **غیرمتصل (disconnected)** فراهم می‌کند:

```text
                     ┌──────────────── ADO.NET ────────────────┐
                     │                                         │
         CONNECTED    │                         DISCONNECTED    │
    ┌─────────────────┴──────┐            ┌───────────────────┴──────────┐
    │  Connection            │            │  DataSet                     │
    │  Command               │  ◄──────►  │  DataAdapter                 │
    │  DataReader            │            │                              │
    └────────────────────────┘            └──────────────────────────────┘
      live link to the server              in-memory copy, no live link
```

> [!info] یک namespace، چندین provider
> نوع‌های پایه در `System.Data` قرار دارند. هر منبع داده namespace **provider** مخصوص خودش را اضافه می‌کند — `System.Data.SqlClient` (SQL Server)، `System.Data.OleDb`، `System.Data.Odbc` — با همان نام‌ها و همان شکل (`SqlConnection`، `SqlCommand`، `SqlDataReader`، `SqlDataAdapter`).

> [!tip] ADO.NET همان *لایهٔ پایین* است
> **Dapper**، **Entity Framework Core** و **LINQ to SQL** همه روی ADO.NET ساخته شده‌اند. دانستن زنجیرهٔ `Connection → Command → Reader` توضیح می‌دهد که آن frameworkها به‌جای شما چه کاری انجام می‌دهند.

ادامه با دو مدل دسترسی: [[02 - Connected and Disconnected Data Access]].

---

**قبلی:** [[00 - Index]] · **بعدی:** [[02 - Connected and Disconnected Data Access]]

#ado-net/foundations
