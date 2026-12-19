---
title: Middleware
lang: fa
dir: rtl
chapter: 35
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - middleware
created: 2026-12-19
---

> [!abstract] فصل ۳۵ — ASP.NET Core
> **request handling pipeline** زنجیره‌ای از مؤلفه‌های middleware است — هر کدام تصمیم می‌گیرد آیا middleware بعدی را صدا بزند یا نه.

# ۳۵ — Middleware

## تعریف

> request handling pipeline از **رشته‌ای از مؤلفه‌های middleware** ساخته می‌شود. هر مؤلفه روی یک `HttpContext` عملیات انجام می‌دهد و یا middleware بعدی در pipeline را **صدا می‌زند** یا request را **پایان می‌دهد**.

طبق قرارداد، یک مؤلفهٔ middleware با صدا زدن متد extension به شکل **`Use{Feature}`** به pipeline اضافه می‌شود.

> Middleware به ما اجازه می‌دهد **منطق اضافه پیش یا پس از** اجرای یک HTTP request معرفی کنیم.

## مدل pipeline

```text
Request ──► MW1 (before) ──► MW2 (before) ──► MW3 (endpoint)
                                                  │
Response ◄── MW1 (after) ◄── MW2 (after) ◄───────┘
```

## ترتیب معمول در `Program.cs`

```csharp
app.UseExceptionHandler("/error");   // 1. catch everything after it
app.UseHsts();                       // 2. security header
app.UseHttpsRedirection();           // 3. force TLS
app.UseStaticFiles();                // 4. short-circuit static files
app.UseRouting();                    // 5. choose the endpoint
app.UseCors();                       // 6. CORS between routing and auth
app.UseAuthentication();             // 7. who are you?
app.UseAuthorization();              // 8. are you allowed?
app.MapControllers();                // 9. execute the endpoint
```

> [!warning] ترتیب تزئینی نیست
> ثبت `UseAuthorization()` پیش از `UseAuthentication()` یعنی authorization با یک کاربر **anonymous** اجرا می‌شود — هر endpoint `[Authorize]` مقدار `401` برمی‌گرداند.

## سه راه برای ساخت middleware

| راه | API | ثبت | پوشش در |
| --- | --- | ---------- | ---------- |
| **Inline / request delegate** | `app.Use(...)` | lambda inline | [[42 - Before You Start a Project]] |
| **By convention** | `app.UseMiddleware<T>()` | `RequestDelegate` در ctor | [[47 - Middleware by Convention]] |
| **Factory-based (IMiddleware)** | `app.UseMiddleware<T>()` | به‌ازای هر request از DI resolve می‌شود | [[48 - Factory Based Middleware]] |

> [!summary] خلاصه
> یک middleware یک `Func<RequestDelegate, RequestDelegate>` است: delegate **بعدی** را می‌گیرد و یک delegate **جدید** که آن را wraps می‌کند برمی‌گرداند.

---

**قبلی:** [[34 - ServiceFilter and TypeFilter]] · **بعدی:** [[27 - Dependency Injection]] · **مرتبط:** [[45 - Run, Use, Map in Middlewares]]

#rest-api/middleware
