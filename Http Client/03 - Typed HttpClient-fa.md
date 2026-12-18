---
title: Typed HttpClient
lang: fa
dir: rtl
chapter: 3
section: مبانی
tags:
  - http-client
  - typed-client
  - addhttpclient
  - ihttpclientfactory
created: 2026-11-15
---

> [!abstract] فصل ۰۳ — مبانی
> ثبت «**With HttpClient Type**»: به‌جای یک magic string، client را **برای یک کلاس** ثبت می‌کنید — `AddHttpClient<ProductService>(…)` — و آن کلاس یک `HttpClient` از طریق constructor خودش می‌گیرد.

# ۰۳ — Typed HttpClient

## ایده

> [!quote] تعریف
> یک **typed client** یک کلاس است که یک `HttpClient` در constructor خود می‌گیرد و متدهای مخصوص domain را expose می‌کند (`GetProductsAsync`، `CreateOrderAsync`، …). `AddHttpClient<TClient>(…)`، `TClient` را به‌عنوان یک سرویس **transient** ثبت می‌کند که آرگومان `HttpClient` آن از قبل با base address درست پیکربندی شده است.

دو چیز بی‌درنگ بهتر می‌شود:

- **بدون magic string** — ثبت با یک **type** کلید خورده، پس یک تایپو یک خطای compile است.
- **بدون `IHttpClientFactory` در کد کسب‌وکاری** — مصرف‌کننده به `ProductService` وابسته است، یک abstraction واقعی که fake کردنش در تست‌ها ساده است.

## نمونهٔ منبع

> [!example] ثبت — `Program.cs`
> ```csharp
> builder.Services.AddHttpClient<ProductService>((serviceProvider, client) =>
> {
>     client.BaseAddress = new Uri("https://api.restful-api.dev");
> });
> ```

> [!example] typed client
> ```csharp
> public class ProductService
> {
>     private readonly HttpClient _http;
>
>     public ProductService(HttpClient http) => _http = http;
>
>     public async Task<List<Product>?> GetProductsAsync(CancellationToken ct)
>         => await _http.GetFromJsonAsync<List<Product>>("objects", ct);
> }
> ```

> [!example] مصرف — هیچ چیز HTTP-شکلی نشت نمی‌کند
> ```csharp
> public class ProductsController(ProductService products)
> {
>     [HttpGet]
>     public async Task<IActionResult> GetAll(CancellationToken ct)
>         => Ok(await products.GetProductsAsync(ct));
> }
> ```

> [!warning] آسیب OCR در نسخهٔ اصلی
> متن تصویر این اسلاید یک `client.BaseAddress = new Uri("https://api.restful-api.dev");` تکراری بالای ثبت و دو glyph اضافی (`ra)8`، `DH`) داشت. هر دو خط بالا حذف شده‌اند؛ overload دوپارامتری و فراخوانی `AddHttpClient<ProductService>` دقیقاً همان چیزی است که اسلاید منظور داشت.

## ظرافت overload که اسلایدها توضیح نمی‌دهند

> [!important] `AddHttpClient<TClient>` دو معنای متفاوت دارد
> | Overload | چه چیزی ثبت می‌شود | چه کسی `HttpClient` را می‌گیرد |
> | -------- | ------------------ | ------------------------- |
> | `AddHttpClient<ProductService>(cfg)` | `ProductService` به‌عنوان **typed client** (transient) | `ProductService` آن را در **constructor** می‌گیرد |
> | `AddHttpClient<IProducts, Products>(cfg)` | `IProducts → Products` به‌عنوان **abstract typed client** | `Products` (و type پایه‌اش) آن را در constructor می‌گیرند |
>
> نسخهٔ تک‌پارامتری همانی است که در اسلاید بود. اگر `ProductService` **همچنین** dependencyهای constructor دیگری دارد، آن‌ها را بعد از `HttpClient` فهرست کنید — container به‌طور عادی پرشان می‌کند:
> ```csharp
> public ProductService(HttpClient http, ILogger<ProductService> logger, IOptions<ApiOptions> options) { … }
> ```

## typed clientها می‌توانند نام هم بگیرند

> [!tip] یک پیکربندی را برای چند client بازاستفاده کنید
> ```csharp
> var restful = new Uri("https://api.restful-api.dev");
>
> builder.Services.AddHttpClient("restful", c => c.BaseAddress = restful);
>
> builder.Services.AddHttpClient<ProductService>(c => c.BaseAddress = restful);
>
> builder.Services.AddHttpClient<IOrderService, OrderService>(c => c.BaseAddress = restful);
> ```
> یک named client و یک typed client **handler pool را به اشتراک نمی‌گذارند** — هر ثبت بالا pool خودش را می‌گیرد، هرچند base address مقدار یکسانی است.

## کجا در تصویر کلی جا می‌شود

| رویکرد | socket-safe | قابل‌تست | پیکربندی در یک جا | توصیه‌شده برای |
| -------- | :---------: | :------: | :----------------: | --------------- |
| `new HttpClient()` به ازای هر call | ❌ | ❌ | ❌ | فقط scriptها · [[01 - Direct HttpClient]] |
| Named client | ✅ | ✅ | ✅ | چند caller از یک API · [[02 - Named HttpClient]] |
| **Typed client** | ✅ | ✅ | ✅ | **انتخاب پیش‌فرض برای یک integration** |
| `static` + `PooledConnectionLifetime` | ✅ | ⚠️ | ❌ | یک client جهانی واحد · [[05 - Port Exhaustion]] |

> [!tip] resiliency را این‌جا اضافه کنید، نه درون کلاس
> ثبت، جای درست برای handler pipeline است:
> ```csharp
> builder.Services
>     .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler();   // retry + timeout + circuit breaker
> ```
> آن‌گاه کلاس یک wrapper ساده و قابل‌تست دور `HttpClient` می‌ماند.

---

**قبلی:** [[02 - Named HttpClient]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Long-lived vs Short-lived HttpClient]]

#http-client/foundations
