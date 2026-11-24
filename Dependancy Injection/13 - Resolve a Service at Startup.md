---
title: Resolve a Service at Startup
chapter: 13
section: Runtime Resolution
tags:
  - dependency-injection
  - scope
  - created-scope
  - startup
  - seeding
  - hosted-service
created: 2026-11-15
---

> [!abstract] Chapter 13 — Runtime Resolution
> To use a **scoped** service before the first request — seeding a database, warming a cache, running a background job — create a **scope** with `app.Services.CreateScope()` and resolve from its `ServiceProvider`. Never resolve a scoped service from the root provider.

# 13 — Resolve a Service at Startup

## The pattern

> [!example] The source's sample
> ```csharp
> var app = builder.Build();
>
> using (var serviceScope = app.Services.CreateScope())
> {
>     var services = serviceScope.ServiceProvider;
>     var myDependency = services.GetRequiredService<IOperationSingleton>();
>
>     Console.WriteLine($"singleton in create scope service: {myDependency.OperationId}");
> }
> ```

> [!important] Why the scope is mandatory
> - `app.Services` is the **root** provider. Resolving a **scoped** service there throws *"Cannot resolve scoped service … from root provider"* when `ValidateScopes` is on.
> - Even when it does not throw, a root-resolved scoped service would live **forever** — the captive dependency of [[08 - Service Lifecycle]].
> - `using` is not decoration: disposing the scope disposes everything created inside it (`DbContext`, connections).

> [!warning] A singleton resolved inside a scope is still a singleton
> In the sample the resolved service is `IOperationSingleton` — creating a scope does **not** give you a new instance of a singleton. The `OperationId` printed is the application-wide one. The scope only matters for **scoped** and **transient** services.

## Resolve a service at app startup — use cases

> [!quote] The source's use cases
> - **Seeding the database**
>   - E.g. check enums, migrations, …
> - **Warm-up tasks or background jobs**
>   - e.g. initializing caches, pinging external services.
> - **Run a hosted service manually**
>   - If you're not using `IHostedService`, but want similar behaviour.
> - **Perform one-time registration/logic**
>   - e.g. sending an event to a monitoring system, checking licenses, etc.

| Use case | What to resolve | Lifetime of the target |
| -------- | --------------- | ---------------------- |
| **Seed the database** | `AppDbContext` + a seeder service | **scoped** — needs a scope |
| **Apply migrations / check enums** | `AppDbContext` (`Database.Migrate()`) | **scoped** |
| **Warm-up caches** | the cache service | usually **singleton** (scope still recommended) |
| **Ping external services** | typed `HttpClient` via `IHttpClientFactory` | singleton factory, scoped client |
| **Run a hosted service manually** | `IHostedService` / `IHostedLifecycleService` | **singleton** — but `.StartAsync` must be awaited |
| **One-time registration / logic** | a "startup task" service | scoped |
| **Check licences / send a monitoring event** | the client | singleton |

> [!example] The safest startup shape
> ```csharp
> var app = builder.Build();
>
> await using (var scope = app.Services.CreateAsyncScope())
> {
>     var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
>     await db.Database.MigrateAsync();
>
>     var seeder = scope.ServiceProvider.GetRequiredService<IDataSeeder>();
>     await seeder.SeedAsync();
> }
>
> app.Run();
> ```

## Alternatives you should consider first

| Alternative | When it is better |
| ----------- | ----------------- |
| **`IHostedService` / `BackgroundService`** | the work is long-running or should not block startup — the host creates the scope for you |
| **`IStartupFilter` / the `Startup` class** | you need to run something *once* inside the pipeline |
| **a scoped "startup task"** registered as `IHostedService` | you want the seeding to be part of the host lifecycle, testable and cancellable |
| **`IHostApplicationLifetime` events** | you need `ApplicationStarted` / `ApplicationStopping` / `ApplicationStopped` |

> [!danger] Blocking `app.Run()`
> Everything before `app.Run()` delays the first served request. Long seeding blocks the health check and the load balancer may consider the app dead. Prefer a background service with a readiness flag (`/health/ready`) for anything slower than a few seconds.

> [!tip] Does it need a scope at all?
> Only **scoped** services need `CreateScope()`. A **singleton** can be resolved directly with `app.Services.GetRequiredService<T>()` — but creating the scope anyway keeps the code uniform and future-proof.

> [!info] Related
> Scope validation and captive dependencies: [[08 - Service Lifecycle]] · `DbContext` lifetime in practice: *[[04 - DbContext Lifetime]]* in the **[[00 - Index|Entity Framework]]** notes.

---

**Prev:** [[12 - Framework Registered Services]] · **Index:** [[00 - Index]]

#dependency-injection/startup
