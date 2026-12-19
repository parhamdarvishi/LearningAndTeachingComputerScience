---
title: EF Core در برابر Dapper (قسمت ۳)
lang: fa
dir: rtl
chapter: 89
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
  - dapper
created: 2026-12-19
---

> [!abstract] فصل ۸۹ — Entity Framework
> قسمت ۳: مقایسهٔ **ویژگی‌ها** — و نتیجهٔ عمل‌گرایانه.

# ۸۹ — کدام ORM برای پروژهٔ .NET شما بهتر است؟ — قسمت ۳

## ۳. ویژگی‌ها

> **EF Core** پشتیبانی از طیف وسیعی از ویژگی‌ها را شامل می‌شود:

- **queryهای LINQ**
- **Migrationها**
- **providerهای database متعدد**
- **change tracking (unit of work)**

> از طرف دیگر، **Dapper** یک **ابزار متمرکزتر** است که عمدتاً برای کار با داده طراحی شده. شامل پشتیبانی از **map کردن objectها به SQL queryها و اجرای آن‌ها**، و پشتیبانی از **SQL queryهای سفارشی و stored procedureها** است.

## ماتریس ویژگی‌ها

| ویژگی | EF Core | Dapper |
| ------- | :-----: | :----: |
| queryهای LINQ | ✅ | ❌ |
| Migrationها | ✅ | ❌ |
| providerهای متعدد (SQL Server, PostgreSQL, SQLite, …) | ✅ | ✅ (از طریق ADO providerها) |
| change tracking / unit of work | ✅ | ❌ |
| Relationship mapping (`Include`) | ✅ | ❌ (دستی) |
| SQL خام / stored procedure | ✅ | ✅ |
| عملیات bulk | ✅ (یا EF extensionها) | ✅ |
| footprint حداقلی | ❌ | ✅ |
| منحنی یادگیری | مدل-اول | SQL-اول |

## نتیجه‌گیری

> در مجموع، می‌بینید که آن‌ها **کتابخانه‌های اساساً متفاوتی** هستند.
> پس آیا حتی ارزش مقایسه دارند؟
> فکر می‌کنم **بله**، حداقل برای فهم تفاوت‌های بنیادی.

> اما این کاری است که در اپلیکیشن‌هایم می‌کنم:
> انتخاب می‌کنم با **هر دو EF Core و Dapper** کار کنم.

> برای مثال، از **EF Core در سمت نوشتن** با **rich domain model** استفاده می‌کنم، و از **Dapper در سمت خواندن** برای **mapping ساده‌تر و performance بهتر query**.

```text
        ┌──────────────────────────────────────┐
Write ─►│ EF Core  (rich domain model, UoW)    │─► Database
        └──────────────────────────────────────┘
        ┌──────────────────────────────────────┐
Read  ─►│ Dapper   (fast projections, raw SQL) │─► Database
        └──────────────────────────────────────┘
```

> *پ.ن. هر هفته یک توصیهٔ عملی دربارهٔ .NET و معماری نرم‌افزار می‌فرستم. خواندنی ۵ دقیقه‌ای (یا کمتر) است و هر شنبه صبح می‌رسد.*

> [!tip] رویکرد ترکیبی (CQRS-lite)
> این دقیقاً همان جداسازی توصیف‌شده در [[53 - CQRS Pattern]] است: یک **rich write model** با invariantها، و یک **read model لاغر** بهینه‌شده برای queryها. یک database، دو استراتژی دسترسی.

> [!info] سری کامل
> [[87 - EF Core vs Dapper (Part 1)]] · [[88 - EF Core vs Dapper (Part 2)]]

---

**قبلی:** [[88 - EF Core vs Dapper (Part 2)]] · **بعدی:** [[98 - Install EF Core]]

#rest-api/ef-core
