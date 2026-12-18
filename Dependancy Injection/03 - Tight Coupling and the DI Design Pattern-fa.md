---
title: Tight Coupling و DI Design Pattern
lang: fa
dir: rtl
chapter: 3
section: Coupling و انواع Injection
tags:
  - dependency-injection
  - tight-coupling
  - loose-coupling
  - design-pattern
  - inversion-of-control
created: 2026-11-15
---

> [!abstract] فصل ۳ — Coupling و انواع Injection
> **Dependency Injection** یک design pattern برای **کاهش tight coupling بین componentهای نرم‌افزار** است. همان patternی است که **Inversion of Control (IoC)** را پیاده‌سازی می‌کند.

# ۳ — Tight Coupling و DI Design Pattern

## تعریف

> [!quote] از منبع
> **Tight Coupling:** *Dependency Injection Design Pattern برای کاهش Tight Coupling بین Software Componentها استفاده می‌شود.*
> **Dependency Injection (DI)** *یک design pattern برای پیاده‌سازی **IoC (Inversion of Control)** است*.

## tight coupling چه هزینه‌ای دارد

> [!danger] نشانه‌های tight coupling
> - کلاس را نمی‌توان **unit-test** کرد بدون وابستگی واقعی (یک پایگاه داده، یک web service، یک فایل‌سیستم).
> - تغییر **constructor** وابستگی، هر کلاسی را که روی آن `new` می‌زند می‌شکند.
> - **lifetime** وابستگی قابل کنترل نیست — نشت (leak) یا state تکراری می‌گیرید.
> - دو module باید **با هم deploy شوند**، حتی اگر یکی از آن‌ها هرگز تغییر نکند.

> [!example] به‌شدت coupled — client وابستگی خودش را می‌سازد
> ```csharp
> public class OrderService
> {
>     public void Place(Order order)
>     {
>         var mailer = new SmtpMailer("smtp.example.com", 587);   // ❌ hard-wired
>         mailer.Send(order.CustomerEmail, "Order placed");
>     }
> }
> ```

> [!example] به‌شکل شل coupled — وابستگی inject می‌شود
> ```csharp
> public class OrderService
> {
>     private readonly IMailer _mailer;
>
>     public OrderService(IMailer mailer) => _mailer = mailer;    // ✅ abstraction only
>
>     public void Place(Order order) =>
>         _mailer.Send(order.CustomerEmail, "Order placed");
> }
> ```

| جنبه | Tight coupling | Loose coupling با DI |
| ------ | -------------- | --------------------- |
| شناخت وابستگی | کلاس concrete + constructor آن | یک interface |
| Testability | به زیرساخت واقعی نیاز دارد | fake / mock تزریق می‌شود |
| جایگزینی یک پیاده‌سازی | ویرایش هر caller | تغییر یک خط registration |
| Lifetime | ad-hoc در اختیار client | مدیریت‌شده توسط container |
| جهت | client → implementation | container → client |

> [!info] نقش abstraction
> DI به‌تنهایی چیزی را decouple نمی‌کند: `OrderService(IMailer mailer)` هنوز به کسی نیاز دارد که یک `IMailer` فراهم کند. decoupling از این حقیقت می‌آید که **تنها چیزی که کلاس می‌شناسد interface است** — نگاشت `IMailer → SmtpMailer` در composition root زندگی می‌کند، نه در کلاس business.

> [!tip] Composition root
> همه‌چیز را در **یک جا** ثبت کنید — در ASP.NET Core همان `Program.cs` است:
> ```csharp
> builder.Services.AddScoped<IMailer, SmtpMailer>();
> builder.Services.AddScoped<OrderService>();
> ```

> [!info] بعدی
> سه راهی که وابستگی می‌تواند برسد: [[04 - Types of Dependency Injection]].

---

**قبلی:** [[02 - Inversion of Control and IoC Containers]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Types of Dependency Injection]]

#dependency-injection/coupling
