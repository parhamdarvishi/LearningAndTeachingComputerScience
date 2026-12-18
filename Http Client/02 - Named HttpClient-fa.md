---
title: Named HttpClient
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - http-client
  - ihttpclientfactory
  - named-client
  - addhttpclient
created: 2026-11-15
---

> [!abstract] فصل ۰۲ — مبانی
> اولین قدم بیرون از `new HttpClient()`: یک client را **یک‌بار** با `AddHttpClient("name", …)` ثبت کنید و در کدتان `IHttpClientFactory.CreateClient("name")` را برایش صدا بزنید.

# ۰۲ — Named HttpClient

## ایده

> [!quote] تعریف
> یک **named client** با `builder.Services.AddHttpClient("<name>", (serviceProvider, client) => { … })` ثبت می‌شود. پیکربندی (base address، headerها، timeout) **یک‌بار** در `Program.cs` نوشته می‌شود؛ هر کلاسی که به آن نیاز دارد `IHttpClientFactory` را inject می‌کند و `CreateClient("<name>")` را صدا می‌زند.

clientی که factory برمی‌گرداند **ساختش ارزان و dispose کردنش امن است** — wrapper نازکی روی یک `HttpMessageHandler` pool‌شده است که factory زنده نگهش می‌دارد و بازاستفاده می‌کند.

## نمونهٔ منبع

> [!example] ثبت — `Program.cs`
> ```csharp
> builder.Services.AddHttpClient("restful", (serviceProvider, client) =>
> {
>     client.BaseAddress = new Uri("https://api.restful-api.dev");
> });
> ```

> [!example] استفاده — controller
> ```csharp
> public class ProductsController(IHttpClientFactory factory)
> {
>     [HttpGet]
>     public async Task<IActionResult> GetAsync(CancellationToken ct)
>     {
>         var client = factory.CreateClient("restful");
>         var products = await client.GetFromJsonAsync<List<Product>>("objects", ct);
>         return Ok(products);
>     }
> }
> ```
> *(درون یک `ControllerBase` واقعی، پارامتر `factory` از constructor می‌آمد، دقیقاً همان‌طور که این primary constructor نشان می‌دهد.)*

> [!warning] آسیب OCR در نسخهٔ اصلی
> اسلاید `using var client = _factory.CreateClient("restful");` را با یک `{` اضافی و یک `3` پیش از `builder.Services…` می‌خواند، و delegate بعد از `Dr` بریده شده بود. بلوک بالا نسخهٔ **بازسازی‌شده و قابل‌کامپایل** است؛ دقت کنید که client در `using` پیچیده **نشده** — dispose کردن clientی که factory ساخته مجاز است اما بی‌فایده، چون handler زنده می‌ماند.

## ثبت واقعاً چه چیزی می‌سازد

> [!info] یک handler pool به ازای هر نام
> ```text
>   IHttpClientFactory (singleton)
>        │
>        ├── name "restful"  ──►  HttpMessageHandler (#1)  ──► socket pool
>        │                          ▲
>        │                          └── HttpClient instances (short-lived, one per CreateClient call)
>        │
>        └── name "other"    ──►  HttpMessageHandler (#2)  ──► socket pool
> ```
> - `CreateClient(name)` هر بار یک **`HttpClient` تازه** برمی‌گرداند.
> - همهٔ آن‌ها، برای یک نام، **یک handler را به اشتراک می‌گذارند** (و بنابراین یک connection pool).
> - handler هر `HandlerLifetime` (پیش‌فرض **۲ دقیقه**) چرخانده می‌شود → ببینید [[04 - Long-lived vs Short-lived HttpClient]].

## گزینه‌های پیکربندی

| چه می‌خواهید | کجا می‌رود |
| ------------- | ------------- |
| Base address | `client.BaseAddress = new Uri(…)` |
| Default headerها (`User-Agent`، `Accept`) | `client.DefaultRequestHeaders.Add(…)` |
| Timeout به ازای هر request | `client.Timeout = TimeSpan.FromSeconds(10)` |
| خواندن سرویس‌های DI (API keyها، optionها) | پارامتر delegate `serviceProvider` |
| تنظیمات سطح handler (compression، proxy) | `.ConfigurePrimaryHttpMessageHandler(…)` |
| Resiliency (retry، breaker) | `.AddStandardResilienceHandler()` → [[10 - Circuit Breaker Pattern]] |

> [!example] یک named client کامل‌تر
> ```csharp
> builder.Services
>     .AddHttpClient("restful", (sp, client) =>
>     {
>         client.BaseAddress = new Uri("https://api.restful-api.dev");
>         client.Timeout = TimeSpan.FromSeconds(10);
>         client.DefaultRequestHeaders.Accept.ParseAdd("application/json");
>         client.DefaultRequestHeaders.UserAgent.ParseAdd("MyApi/1.0");
>     })
>     .AddStandardResilienceHandler();   // retry · timeout · circuit breaker
> ```

## مزایا و معایب

| | Named client |
| --- | --- |
| ✅ | پیکربندی در **یک جا** زندگی می‌کند |
| ✅ | بدون socket exhaustion — handler pool می‌شود |
| ✅ | با تست‌ها خوب کار می‌کند (`IHttpClientFactory` راحت fake می‌شود) |
| ❌ | **نام یک magic string است** — اگر در lookup تایپو کنید، هیچ چیزی در زمان compile شکست نمی‌خورد |
| ❌ | کلاس مصرف‌کننده همچنان با `IHttpClientFactory` حرف می‌زند به‌جای یک abstraction واقعی |

> [!tip] مسئلهٔ نام‌گذاری دو راه‌حل دارد
> 1. نام را به‌شکل `public const string RestfulClientName = "restful";` کنار ثبت expose کنید.
> 2. client را **برای یک type** ثبت کنید به‌جای یک نام — `AddHttpClient<ProductService>(…)` — که string را کاملاً حذف می‌کند. این موضوع [[03 - Typed HttpClient]] است.

> [!important] همچنان `CreateClient` به ازای هر request
> یک named client **طبق طراحی short-lived** است. هر جا لازم دارید `CreateClient` را صدا بزنید (یا `IHttpClientFactory` را به‌عنوان singleton inject کنید و به ازای هر request صدایش بزنید) — هرگز `HttpClient` برگشتی را در فیلد یک singleton ذخیره نکنید.

---

**قبلی:** [[01 - Direct HttpClient]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - Typed HttpClient]]

#http-client/foundations
