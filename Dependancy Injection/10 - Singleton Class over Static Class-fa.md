---
title: کلاس Singleton در برابر کلاس Static
lang: fa
dir: rtl
chapter: 10
section: انتخاب‌های طراحی
tags:
  - dependency-injection
  - singleton
  - static-class
  - testability
  - thread-safety
created: 2026-11-15
---

> [!abstract] فصل ۱۰ — انتخاب‌های طراحی
> یک `Logger` **static** با یک `LogFilePath` static **state سراسری** نگه می‌دارد: دو بخش application که مسیر را تغییر می‌دهند با هم تداخل می‌کنند، **تست‌کردنش سخت است**، و بدون مراقبت اضافه **thread-safe نیست**. یک **singleton service** همان تضمین «یک نمونه» را بدون state سراسری می‌دهد.

# ۱۰ — کلاس Singleton در برابر کلاس Static

## مشکلی که منبع توصیف می‌کند

> [!quote] از منبع
> *Logger **static** است و **state سراسری** (`LogFilePath`) دارد. اگر چند بخش از application `LogFilePath` را تغییر دهند، می‌توانند **با هم تداخل کنند**. **تست‌کردنش سخت است**، و بدون مراقبت اضافه **thread-safe نیست**.*

> [!example] نسخهٔ static
> ```csharp
> public static class Logger
> {
>     public static string LogFilePath = "app.log";   // ❌ global mutable state
>
>     public static void Log(string message) =>
>         File.AppendAllText(LogFilePath, $"{DateTime.Now}: {message}{Environment.NewLine}");
> }
>
> Logger.LogFilePath = @"C:\temp\a.log";
> Logger.Log("hello");            // which file? whatever ran last
> ```

## چرا static بدتر از singleton است

| مشکل | کلاس static | سرویس singleton (DI) |
| ------- | ------------ | ---------------------- |
| **Testability** | قابل جایگزینی نیست — تست به فایل‌سیستم واقعی می‌زند | `ILogger` می‌تواند fake باشد؛ تست یک mock پاس می‌دهد |
| **state قابل تغییر مشترک** | یک `LogFilePath` برای کل process | هر مصرف‌کننده *نمونهٔ پیکربندی‌شدهٔ خودش* را می‌گیرد |
| **thread safety** | مسئولیت شما، نامرئی برای callerها | container + پیاده‌سازی مالک آن‌اند |
| **lifetime** | گره‌خورده به AppDomain، هرگز آزاد نمی‌شود | `AddSingleton` — یک نمونه، **با app dispose می‌شود** |
| **وابستگی‌ها** | نمی‌تواند وابستگی constructor داشته باشد (`IConfiguration`، `IOptions`) | می‌تواند configuration، options و سرویس‌های دیگر را inject کند |
| **جایگزینی** | نیاز به ویرایش هر call site | یک خط registration |
| **coupling به پیاده‌سازی** | `Logger.Log(...)` — فراخوانی concrete | `ILogger<MyClass>` — abstraction |

> [!example] نسخهٔ singleton service
> ```csharp
> public interface IAppLogger
> {
>     void Log(string message);
> }
>
> public sealed class FileLogger : IAppLogger
> {
>     private readonly string _logFilePath;
>     private readonly object _gate = new();          // thread safety is explicit
>
>     public FileLogger(IOptions<LoggingOptions> options)   // ✅ dependencies allowed
>         => _logFilePath = options.Value.LogFilePath;
>
>     public void Log(string message)
>     {
>         lock (_gate)
>             File.AppendAllText(_logFilePath, $"{DateTime.UtcNow:O}: {message}{Environment.NewLine}");
>     }
> }
> ```
> ```csharp
> builder.Services.Configure<LoggingOptions>(builder.Configuration.GetSection("Logging"));
> builder.Services.AddSingleton<IAppLogger, FileLogger>();   // one instance, injected
> ```

> [!tip] در یک ASP.NET Core app واقعی این را نمی‌نویسید
> `ILogger<T>` خودش **یک سرویس `AddSingleton`** است که framework فراهم می‌کند، و `ILoggerFactory` همان singleton است که loggerهای مخصوص category را می‌سازد. از آن استفاده کنید — قاعدهٔ سرانگشتی اینجا ساده است: **وقتی به «یک نمونه، مشترک» نیاز دارید، یک singleton ثبت کنید؛ هرگز برای آن از `static` استفاده نکنید.**

> [!warning] «Singleton» ≠ «static»
> - **Static** = یکی به ازای هر **AppDomain**، بدون مدیریت lifetime، بدون قرارداد ساخت.
> - **Singleton (DI)** = یکی به ازای هر **container**، تنبل ساخته می‌شود، **قابل dispose**، قابل جایگزینی.
> یک DI singleton هنوز state مشترک است — پس باید **thread-safe** باشد و هر جا ممکن است **stateless** باشد (ببینید [[08 - Service Lifecycle]]).

> [!info] بعدی
> یک نمونه *به ازای هر tenant* به‌جای هر application: [[11 - Multi-Tenancy in DI]].

---

**قبلی:** [[09 - Keyed Services]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Multi-Tenancy in DI]]

#dependency-injection/design-choices
