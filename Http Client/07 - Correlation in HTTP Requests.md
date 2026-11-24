---
title: Correlation in HTTP Requests
chapter: 7
section: Correlation
tags:
  - http-client
  - correlation-id
  - distributed-tracing
  - observability
created: 2026-11-15
---

> [!abstract] Chapter 07 — Correlation
> **Correlation** means attaching a **unique identifier** (a *correlation ID*) to an HTTP request and carrying it through every subsequent call, service and log line, so one workflow can be traced end to end.

# 07 — Correlation in HTTP Requests

## The definition

> [!quote] From the source
> **Correlation** means associating a unique identifier (called a **correlation ID**) with an HTTP request and then passing that ID along through subsequent calls, services, or layers. This allows you to trace the entire workflow or chain of calls related to that single initial request.

> [!important] Why it matters
> - **Distributed tracing** — when a request passes through multiple microservices or layers, correlation IDs help track the full path of that request.
> - **Logging & diagnostics** — you can find all logs related to one request by filtering on the correlation ID.
> - **Debugging** — easier to debug failures and performance issues because you can see how requests are related.

## Where the ID lives

| Direction | Mechanism | Example header |
| --------- | --------- | -------------- |
| **In** (client → your API) | a request header | `X-Correlation-ID`, or `traceparent` (W3C Trace Context) |
| **Through** your code | `HttpContext.Items`, a scoped service, or an `ILogger` **scope** | — |
| **Out** (your API → downstream) | `HttpRequestMessage.Headers` on every outbound call | the **same** `X-Correlation-ID` |
| **Back** (your API → client) | a response header | `X-Correlation-ID` so the caller can quote it in a support ticket |

```text
   Browser / mobile
        │  X-Correlation-ID: 8f2a…   (or none → generate)
        ▼
   [ Controller ] ──► [ OrderService ] ──► GET /stock   (X-Correlation-ID: 8f2a…)
        │                                        └──► logs tagged 8f2a…
        └──────────────── logs tagged 8f2a… ──────────▲
        │  response: X-Correlation-ID: 8f2a…
        ▼
   Browser / mobile   →  the user quotes 8f2a… in the bug report
```

## Reading, scoping and forwarding

> [!example] The pattern in an ASP.NET Core pipeline
> ```csharp
> public sealed class CorrelationIdMiddleware(RequestDelegate next)
> {
>     public const string HeaderName = "X-Correlation-ID";
>     public const string ItemKey = "CorrelationId";
>
>     public async Task InvokeAsync(HttpContext context, ILogger<CorrelationIdMiddleware> logger)
>     {
>         var correlationId = context.Request.Headers[HeaderName].FirstOrDefault();
>         if (string.IsNullOrWhiteSpace(correlationId))
>             correlationId = Guid.NewGuid().ToString("N");
>
>         context.Items[ItemKey] = correlationId;
>         context.Response.Headers[HeaderName] = correlationId;
>
>         using (logger.BeginScope(new Dictionary<string, object> { ["CorrelationId"] = correlationId }))
>         {
>             await next(context);
>         }
>     }
> }
> ```
> ```csharp
> // Program.cs
> app.UseMiddleware<CorrelationIdMiddleware>();
> ```

> [!example] Forwarding it on an outbound call
> ```csharp
> public sealed class StockClient(HttpClient http, IHttpContextAccessor accessor)
> {
>     public Task<HttpResponseMessage> GetStockAsync(CancellationToken ct)
>     {
>         var request = new HttpRequestMessage(HttpMethod.Get, "stock");
>
>         if (accessor.HttpContext?.Items["CorrelationId"] is string correlationId)
>             request.Headers.TryAddWithoutValidation("X-Correlation-ID", correlationId);
>
>         return http.SendAsync(request, ct);
>     }
> }
> ```

> [!tip] Do it once, in a `DelegatingHandler`
> Creating the header on every request is easy to forget. A `DelegatingHandler` registered on the client stamps **every** outgoing request:
> ```csharp
> public sealed class CorrelationHandler(IHttpContextAccessor accessor) : DelegatingHandler
> {
>     protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken ct)
>     {
>         if (accessor.HttpContext?.Items["CorrelationId"] is string id)
>             request.Headers.TryAddWithoutValidation("X-Correlation-ID", id);
>
>         return base.SendAsync(request, ct);
>     }
> }
>
> builder.Services.AddHttpClient<StockClient>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddHttpMessageHandler<CorrelationHandler>();
> ```

> [!warning] Stamp it per message, never on shared state
> Handlers are pooled and reused, and a client's `DefaultRequestHeaders` are shared by every caller. Put the id on the **individual `HttpRequestMessage`** (as above) — not in a field of the handler and not in `DefaultRequestHeaders`.

## Correlation ID vs trace ID

| | Correlation ID | Trace ID (`traceparent`) |
| --- | -------------- | ------------------------ |
| **Standard** | a convention only (`X-Correlation-ID`) | **W3C Trace Context** — built into .NET's `Activity` |
| **Propagated by** | your code (middleware / handler) | `HttpClient` **automatically** |
| **Scope** | one logical business operation | one trace, with **spans** per hop |
| **Best used with** | logs, support tickets, third-party APIs | OpenTelemetry, APM, distributed-tracing UI |

> [!info] In .NET you usually do **not** have to wire this yourself
> .NET has built-in **distributed tracing**: `Activity.Current` carries a trace id, `HttpClient` injects `traceparent` / `tracestate` on outbound requests, and ASP.NET Core reads them on inbound requests. Adding **OpenTelemetry** exports those traces to Jaeger / Tempo / App Insights. A custom `X-Correlation-ID` stays useful for **humans** — you can read it out of a URL or paste it into a ticket, which is painful with a 32-hex trace id.

> [!success] Pragmatic setup
> `traceparent` (automatic) for machines **+** `X-Correlation-ID` (one middleware) for humans, and the correlation id inside every log scope. It costs almost nothing and pays off on the first incident.

---

**Prev:** [[06 - Which Approach to Use]] · **Index:** [[00 - Index]] · **Next:** [[08 - Resiliency in API Calls]]

#http-client/correlation
