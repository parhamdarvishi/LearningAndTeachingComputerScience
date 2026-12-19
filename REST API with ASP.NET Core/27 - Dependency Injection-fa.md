---
title: Dependency Injection
lang: fa
dir: rtl
chapter: 27
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - dependency-injection
created: 2026-12-19
---

> [!abstract] فصل ۲۷ — ASP.NET Core
> تکنیکی برای دست‌یافتن به **Inversion of Control (IoC)** بین کلاس‌ها و وابستگی‌هایشان.

# ۲۷ — Dependency Injection

## تعریف

> Dependency injection یک **تکنیک برای دست‌یافتن به Inversion of Control (IoC)** بین کلاس‌ها و وابستگی‌هایشان است.

به‌جای اینکه یک کلاس وابستگی‌های خودش را بسازد، وابستگی‌ها **از بیرون تأمین می‌شوند** — معمولاً از طریق constructor.

```csharp
// ❌ Tight coupling — the class decides its own dependency
public class OrderService
{
    private readonly SqlOrderRepository _repo = new SqlOrderRepository("Server=...");
}

// ✅ Injected — the class only declares what it needs
public class OrderService
{
    private readonly IOrderRepository _repo;
    public OrderService(IOrderRepository repo) => _repo = repo;
}
```

## DI در ASP.NET Core

> ASP.NET Core **از ابتدا برای پشتیبانی از DI طراحی شده** است.

- اگر به قابلیت‌های بیشتری مثل **ثبت خودکار، scanning، interceptor یا decorator** نیاز دارید، می‌توانید container داخلی IoC را با یک **container شخص‌ثوم** جایگزین کنید (Autofac، Scrutor برای scanning و …).
- container داخلی با پیاده‌سازی `IServiceProvider` نشان داده می‌شود که به‌طور پیش‌فرض **constructor injection** را پشتیبانی می‌کند.
- تایپ‌ها (کلاس‌هایی) که توسط container داخلی IoC مدیریت می‌شوند **service** نامیده می‌شوند.

## انواع service در ASP.NET Core

> اساساً دو نوع service در ASP.NET Core وجود دارد:

| نوع | تعریف | نمونه‌ها |
| ---- | ---------- | -------- |
| **Framework services** | serviceهایی که بخشی از framework ASP.NET Core هستند | `IApplicationBuilder`، `IHostingEnvironment`، `ILoggerFactory` |
| **Application services** | serviceهایی که **شما** برای اپلیکیشن‌تان می‌سازید | `IOrderRepository`، `IEmailSender`، `ProductService` |

## قدم بعدی کجاست

- interfaceها و کلاس‌هایی که باید بشناسید → [[36 - Important Interfaces and Classes]]
- Lifetimeها → [[37 - Service Lifecycle]]
- تله‌های lifetime → [[38 - Injecting Services with Different Lifetimes]]

> [!tip] سه سؤال ثبت
> 1. **چه چیزی** را ثبت می‌کنم؟ (`IService → Implementation`)
> 2. **چه مدت** باید زندگی کند؟ (`Transient` / `Scoped` / `Singleton`)
> 3. **چه کسی** آن را resolve می‌کند؟ (constructor یک controller، middleware، filter، hosted service)

---

**قبلی:** [[35 - Middleware]] · **بعدی:** [[36 - Important Interfaces and Classes]]

#rest-api/dependency-injection
