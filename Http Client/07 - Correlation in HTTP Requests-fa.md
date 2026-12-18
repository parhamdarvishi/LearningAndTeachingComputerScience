---
title: Correlation در HTTP Requestها
lang: fa
dir: rtl
chapter: 7
section: Correlation
tags:
  - http-client
  - correlation-id
  - distributed-tracing
  - observability
created: 2026-11-15
---

> [!abstract] فصل ۰۷ — Correlation
> **Correlation** یعنی چسباندن یک **شناسهٔ یکتا** (یک *correlation ID*) به یک HTTP request و حمل کردن آن از طریق هر call، سرویس و خط log بعدی، تا یک workflow بتواند سرتاسری ردیابی شود.

# ۰۷ — Correlation در HTTP Requestها

## تعریف

> [!quote] از منبع
> **Correlation** یعنی تداعی یک شناسهٔ یکتا (به نام **correlation ID**) با یک HTTP request و سپس رد کردن آن شناسه از طریق callها، سرویس‌ها یا لایه‌های بعدی. این به شما اجازه می‌دهد کل workflow یا زنجیرهٔ callهای مرتبط با آن request اولیهٔ واحد را ردیابی کنید.

> [!important] چرا مهم است
> - **Distributed tracing** — وقتی یک request از چند microservice یا لایه می‌گذرد، correlation IDها به ردیابی مسیر کامل آن request کمک می‌کنند.
> - **Logging و diagnostics** — می‌توانید همهٔ logهای مرتبط با یک request را با فیلتر کردن بر اساس correlation ID پیدا کنید.
> - **Debugging** — debug کردن شکست‌ها و مسائل کارایی آسان‌تر است چون می‌بینید requestها چطور به هم مرتبط‌اند.

## شناسه کجا زندگی می‌کند

| جهت | مکانیزم | header نمونه |
| --------- | --------- | -------------- |
| **In** (client → API شما) | یک request header | `X-Correlation-ID`، یا `traceparent` (W3C Trace Context) |
| **Through** کد شما | `HttpContext.Items`، یک سرویس scoped، یا یک **scope** از `ILogger` | — |
| **Out** (API شما → downstream) | `HttpRequestMessage.Headers` روی هر call خروجی | همان `X-Correlation-ID` |
| **Back** (API شما → client) | یک response header | `X-Correlation-ID` تا caller بتواند در ticket پشتیبانی نقلش کند |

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

## خواندن، scoping و forward کردن

> [!example] الگو در یک pipeline مربوط به ASP.NET Core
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

> [!example] forward کردن آن در یک call خروجی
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


> [!tip] یک‌بار انجامش بده، در یک `DelegatingHandler`
> ساختن header به ازای هر request راحت فراموش می‌شود. یک `DelegatingHandler` که روی client ثبت شده، **هر** request خروجی را مهر می‌زند:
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

> [!warning] آن را به ازای هر پیام مهر بزنید، هرگز روی state مشترک
> handlerها pool و بازاستفاده می‌شوند، و `DefaultRequestHeaders` یک client بین همهٔ callerها مشترک است. شناسه را روی **`HttpRequestMessage` منفرد** بگذارید (مثل بالا) — نه در فیلد handler و نه در `DefaultRequestHeaders`.

## Correlation ID در برابر trace ID

| | Correlation ID | Trace ID (`traceparent`) |
| --- | -------------- | ------------------------ |
| **استاندارد** | فقط یک قرارداد (`X-Correlation-ID`) | **W3C Trace Context** — تعبیه‌شده در `Activity` در .NET |
| **منتشر‌شده توسط** | کد شما (middleware / handler) | `HttpClient` **به‌طور خودکار** |
| **دامنه** | یک عملیات منطقی کسب‌وکاری | یک trace، با **span** به ازای هر hop |
| **بهترین استفاده با** | logها، ticketهای پشتیبانی، APIهای شخص ثالث | OpenTelemetry، APM، UI distributed-tracing |

> [!info] در .NET معمولاً **لازم نیست** خودتان این را سیم‌کشی کنید
> .NET **distributed tracing** داخلی دارد: `Activity.Current` یک trace id حمل می‌کند، `HttpClient` روی requestهای خروجی `traceparent` / `tracestate` تزریق می‌کند، و ASP.NET Core آن‌ها را روی requestهای ورودی می‌خواند. افزودن **OpenTelemetry** آن traceها را به Jaeger / Tempo / App Insights صادر می‌کند. یک `X-Correlation-ID` سفارشی برای **انسان‌ها** مفید می‌ماند — می‌توانید آن را از URL بخوانید یا در یک ticket بچسبانید، که با یک trace id ۳۲ رقم hex دردناک است.

> [!success] راه‌اندازی عمل‌گرایانه
> `traceparent` (خودکار) برای ماشین‌ها **+** `X-Correlation-ID` (یک middleware) برای انسان‌ها، و correlation id درون هر log scope. تقریباً هیچ هزینه‌ای ندارد و در اولین حادثه سودش را می‌دهد.

---

**قبلی:** [[06 - Which Approach to Use]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Resiliency in API Calls]]

#http-client/correlation
