---
title: چرخهٔ عمر Service
lang: fa
dir: rtl
chapter: 37
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - dependency-injection
created: 2026-12-19
---

> [!abstract] فصل ۳۷ — ASP.NET Core
> سه lifetime — **Transient**، **Scoped**، **Singleton** — و چطور انتخاب کنیم.

# ۳۷ — چرخهٔ عمر Service

## Transient

> serviceهای با lifetime **Transient** **هر بار که درخواست شوند ساخته می‌شوند**. این lifetime برای serviceهای **سبک و stateless** بهترین است.

```csharp
builder.Services.AddTransient<IEmailSender, SmtpEmailSender>();
```

## Scoped

> serviceهای با lifetime **Scoped** **یک‌بار به‌ازای هر request ساخته می‌شوند**.

```csharp
builder.Services.AddScoped<IOrderRepository, SqlOrderRepository>();
```

## Singleton

> serviceهای با lifetime **Singleton** **اولین بار که درخواست شوند** ساخته می‌شوند (یا وقتی `ConfigureServices` اجرا می‌شود اگر آن‌جا نمونه‌ای بدهید)، و بعد هر درخواست بعدی از **همان نمونه** استفاده می‌کند.

```csharp
builder.Services.AddSingleton<IClock, SystemClock>();
```

## مقایسهٔ دیداری

```text
Request 1                Request 2                Request 3
─────────                ─────────                ─────────
T T T  (3 instances)     T T T                     T T T
S      (1 per request)   S                         S
G ────────────────────── same instance ───────────────────── G
```

## جدول تصمیم

| وقتی از آن استفاده کنید | Lifetime |
| ----------- | -------- |
| helper ارزان و stateless (validatorها، mapperها، formatterها) | **Transient** |
| نیاز به state به‌ازای request — DbContext، unit of work، کاربر فعلی | **Scoped** |
| stateless اما گران برای ساخت — configuration cache، `HttpClient` factory، optionها، memory cache | **Singleton** |
| thread-unsafe یا stateful | **هرگز Singleton** |

> [!warning] `DbContext` اسکوپ‌شده است
> یک EF Core `DbContext` به‌طور پیش‌فرض به‌صورت **Scoped** ثبت می‌شود. هرگز آن را در یک singleton نگه ندارید؛ داخل background serviceها با `IServiceScopeFactory` صریحاً یک scope بسازید.

---

**قبلی:** [[36 - Important Interfaces and Classes]] · **بعدی:** [[38 - Injecting Services with Different Lifetimes]]

#rest-api/dependency-injection
