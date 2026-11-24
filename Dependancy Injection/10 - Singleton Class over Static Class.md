---
title: Singleton Class over Static Class
chapter: 10
section: Design Choices
tags:
  - dependency-injection
  - singleton
  - static-class
  - testability
  - thread-safety
created: 2026-11-15
---

> [!abstract] Chapter 10 — Design Choices
> A static `Logger` with a static `LogFilePath` holds **global state**: two parts of the application changing the path interfere with each other, it is **hard to test**, and it is **not thread-safe** without extra care. A **singleton service** gives the same "one instance" guarantee without the global state.

# 10 — Singleton Class over Static Class

## The problem the source describes

> [!quote] From the source
> *Logger is **static** and has **global state** (`LogFilePath`). If multiple parts of the application change `LogFilePath`, they can **interfere with each other**. It's **hard to test**, and **not thread-safe** without extra care.*

> [!example] The static version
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

## Why static is worse than a singleton

| Problem | Static class | Singleton service (DI) |
| ------- | ------------ | ---------------------- |
| **Testability** | cannot be substituted — a test hits the real file system | `ILogger` can be a fake; the test passes a mock |
| **Shared mutable state** | one `LogFilePath` for the whole process | each consumer gets *its own configured* instance |
| **Thread safety** | your responsibility, invisible to callers | the container + the implementation own it |
| **Lifetime** | tied to the AppDomain, never released | `AddSingleton` — one instance, **disposed** with the app |
| **Dependencies** | cannot have constructor dependencies (`IConfiguration`, `IOptions`) | can inject configuration, options, other services |
| **Replacement** | requires editing every call site | one registration line |
| **Coupling to the implementation** | `Logger.Log(...)` — concrete call | `ILogger<MyClass>` — abstraction |

> [!example] The singleton-service version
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

> [!tip] In a real ASP.NET Core app you do not write this
> `ILogger<T>` **is** an `AddSingleton` service provided by the framework, and `ILoggerFactory` is the singleton that creates the category-specific loggers. Use it — the rule of thumb here is simply: **when you need "one instance, shared", register a singleton; never use `static` for it.**

> [!warning] "Singleton" ≠ "static"
> - **Static** = one per **AppDomain**, no lifetime management, no construction contract.
> - **Singleton (DI)** = one per **container**, created lazily, **disposable**, replaceable.
> A DI singleton is still shared state — so it must be **thread-safe** and should be **stateless** whenever possible (see [[08 - Service Lifecycle]]).

> [!info] Next
> One instance *per tenant* instead of per application: [[11 - Multi-Tenancy in DI]].

---

**Prev:** [[09 - Keyed Services]] · **Index:** [[00 - Index]] · **Next:** [[11 - Multi-Tenancy in DI]]

#dependency-injection/design-choices
