---
title: Middleware
chapter: 35
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - middleware
created: 2026-11-14
---

> [!abstract] Chapter 35 — ASP.NET Core
> The **request handling pipeline** is a chain of middleware components — each one decides whether to call the next.

# 35 — Middleware

## Definition

> The request handling pipeline is composed as a **series of middleware components**. Each component performs operations on an `HttpContext` and either **invokes the next middleware** in the pipeline or **terminates the request**.

By convention, a middleware component is added to the pipeline by invoking a **`Use{Feature}`** extension method.

> Middleware allows us to introduce **additional logic before or after** executing an HTTP request.

## The pipeline model

```text
Request ──► MW1 (before) ──► MW2 (before) ──► MW3 (endpoint)
                                                  │
Response ◄── MW1 (after) ◄── MW2 (after) ◄───────┘
```

## Typical order in `Program.cs`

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

> [!warning] Order is not cosmetic
> Registering `UseAuthorization()` before `UseAuthentication()` means authorization runs with an **anonymous** user — every `[Authorize]` endpoint returns `401`.

## Three ways to create middleware

| Way | API | Registered | Covered in |
| --- | --- | ---------- | ---------- |
| **Inline / request delegate** | `app.Use(...)` | Inline lambda | [[42 - Before You Start a Project]] |
| **By convention** | `app.UseMiddleware<T>()` | `RequestDelegate` in ctor | [[47 - Middleware by Convention]] |
| **Factory-based (IMiddleware)** | `app.UseMiddleware<T>()` | Resolved from DI per request | [[48 - Factory Based Middleware]] |

> [!summary] Summary
> A middleware is a `Func<RequestDelegate, RequestDelegate>`: it receives the **next** delegate and returns a **new** one that wraps it.

---

**Prev:** [[34 - ServiceFilter and TypeFilter]] · **Next:** [[27 - Dependency Injection]] · **Related:** [[45 - Run, Use, Map in Middlewares]]

#rest-api/middleware
