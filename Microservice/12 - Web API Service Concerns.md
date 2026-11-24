---
title: Web API Service Concerns
chapter: 12
section: Building the Service
tags:
  - microservices
  - webapi
  - security
  - devops
  - observability
created: 2026-11-15
---

> [!abstract] Chapter 12 — Building the Service
> Every microservice in .NET is a **Web API** — and every Web API owes the same four bills: **core infrastructure**, **security**, **operations & DevOps**, and **performance & reliability**.

# 12 — Web API Service Concerns

## Core infrastructure

> [!info] Web API Service — core infrastructure features
> - **API Versioning**
> - **Logging**
> - **Metrics & Monitoring**
> - **Health Checks**
> - **Dependency Injection (DI)**

| Feature | Why every service needs it |
| ------- | -------------------------- |
| **API versioning** | Services are deployed independently, so old and new consumers coexist; a breaking change must be a *new version*, not a surprise |
| **Logging** | Structured logs, correlated across services — see [[15 - Sharding and Correlation ID]] |
| **Metrics & monitoring** | Numbers (rate, errors, duration) rather than anecdotes; feeds the dashboards and alerts |
| **Health checks** | Liveness and readiness endpoints, so orchestrators and load balancers route only to healthy instances |
| **Dependency injection** | The composition root of the service: one place where interfaces are bound to implementations |

```csharp
// Program.cs - the shape of a production Web API service
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddApiVersioning();          // 1. API versioning
builder.Services.AddHealthChecks();           // 4. health checks
builder.Services.AddProblemDetails();         // consistent error contract
builder.Services.AddOpenApi();                // 5. discoverable contract

var app = builder.Build();

app.UseExceptionHandler();                    // fail with a clear status
app.MapControllers();
app.MapHealthChecks("/health");               // liveness / readiness probe

app.Run();
```

## Security features

> [!info] Web API Service — security features
> **Authentication**
> - JWT
> - OAuth2
> - API keys
> - external identity providers
>
> **Authorization**
> - role-based
> - policy-based access control
>
> **HTTPS enforcement & CORS** — secure communication and controlled cross-origin access.
>
> **Rate limiting / throttling** — prevent abuse and protect the backend from excessive requests.
>
> **Data protection & encryption** — secure sensitive data **at rest** and **in transit**.

| Concern | Question it answers | Note |
| ------- | ------------------- | ---- |
| **Authentication** | *Who are you?* | JWT / OAuth2 tokens, API keys, external IdPs |
| **Authorization** | *What may you do?* | Roles and policies, checked per endpoint |
| **HTTPS enforcement & CORS** | *Over which channel, from which origin?* | TLS only; explicit origin allow-list |
| **Rate limiting / throttling** | *How much may you send?* | Per-client quotas — the runtime side of [[06 - Bulkhead Pattern]] |
| **Data protection & encryption** | *Who can read the data on disk and on the wire?* | Encryption at rest and in transit, key management |

> [!warning] Authentication is not authorization
> A valid token proves **who** the caller is. Nothing about your endpoints becomes safe until you check **what** that identity is allowed to do — and an unauthenticated endpoint that is "internal only" is one network change away from being public.

## Operational & DevOps

> [!info] Web API Service — operational & DevOps
> - **Configuration management** — use `appsettings.json`, environment variables, Vault, or …
> - **Dockerization** — containerize the service for consistent deployment.
> - **CI/CD integration** — automate build / test / deploy.
> - **OpenAPI / Swagger** — document APIs for discoverability and testing.

| Feature | Why it matters for a microservice |
| ------- | --------------------------------- |
| **Configuration management** | Config must come **from the environment**, because the same image runs in dev, test and production |
| **Dockerization** | Immutable image = the same artifact everywhere (no more per-host fiddling → [[09 - System Stability Factors]]) |
| **CI/CD integration** | Independent deployability only exists if the pipeline actually deploys one service independently |
| **OpenAPI / Swagger** | The contract is the documentation: consumers integrate without reading your code |

> [!tip] Configuration priority (ASP.NET Core default)
> `appsettings.json` → `appsettings.{Environment}.json` → **environment variables** → command-line arguments. Secrets belong in the last two (or a vault), never in the JSON committed to git.

## Performance & reliability

> [!info] Web API Service — performance & reliability
> - **Caching** — in-memory (`MemoryCache`), distributed (Redis), to reduce latency.
> - **Retry & circuit breaker policies** — resilience using **Polly** for external call failures.
> - **Asynchronous processing / background jobs** — Hangfire, hosted services, message queues (RabbitMQ, Kafka).

| Feature | What it buys | Watch out for |
| ------- | ------------ | ------------- |
| **Caching** | Lower latency, less load on the database | Staleness and eviction ([[10 - Steady State]]) |
| **Retry & circuit breaker (Polly)** | Survives transient faults without manual intervention | Retrying non-idempotent calls; retries without jitter; breakers without fallbacks ([[07 - Circuit Breaker]]) |
| **Async / background jobs** | Long work leaves the request path; the API stays fast | Duplicate delivery, at-least-once semantics, queue backlog |

```csharp
// Resilience pipeline: retry (with jitter), then a circuit breaker, then a timeout
builder.Services.AddResiliencePipeline("external-api", pipeline =>
{
    pipeline
        .AddRetry(new RetryStrategyOptions
        {
            MaxRetryAttempts = 3,
            BackoffType = DelayBackoffType.Exponential,
            UseJitter = true
        })
        .AddCircuitBreaker(new CircuitBreakerStrategyOptions
        {
            FailureRatio = 0.5,
            SamplingDuration = TimeSpan.FromSeconds(30),
            MinimumThroughput = 10,
            BreakDuration = TimeSpan.FromSeconds(15)
        })
        .AddTimeout(TimeSpan.FromSeconds(5));   // fail fast
});
```

> [!important] The order of the strategies matters
> **Timeout innermost, retry around it, circuit breaker outermost** — a retry inside a broken breaker just multiplies the load, and a timeout outside a retry cuts off the retries you paid for.

---

**Prev:** [[11 - Fail Fast]] · **Index:** [[00 - Index]] · **Next:** [[13 - Data Integration]]

#microservices/webapi
