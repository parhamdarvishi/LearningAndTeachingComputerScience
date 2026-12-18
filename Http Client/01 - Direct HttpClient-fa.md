---
title: Direct HttpClient
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - http-client
  - direct-httpclient
  - getfromjsonasync
  - antipattern
created: 2026-11-15
---

> [!abstract] فصل ۰۱ — مبانی
> **ساده‌ترین راه ممکن** برای صدا زدن یک API از درون یک action در ASP.NET Core: یک `new HttpClient()` بسازید، یک `BaseAddress` بگذارید، `GetFromJsonAsync<T>()` را صدا بزنید و نتیجه را برگردانید.

# ۰۱ — Direct HttpClient

## ایده

> [!quote] تعریف
> **`HttpClient` مستقیم** یعنی کد برنامه خودش client را می‌سازد — `using var client = new HttpClient();` — همان‌جا پیکربندی‌اش می‌کند، و در پایان متد dispose‌اش می‌کند.

این همان الگویی است که هر tutorialی با آن شروع می‌شود. کار می‌کند، خوانا است، و برای یک script کنسولی یا یک call یک‌باره کاملاً خوب است. در یک **server** یک مسئله است — ببینید [[05 - Port Exhaustion]].

## نمونهٔ منبع

> [!example] ProductController — فراخوانی مستقیم HTTP
> ```csharp
> [HttpGet(Name = "DirectHttpClient")]
> public async Task<IActionResult> DirectHttpClient()
> {
>     using var client = new HttpClient();
>     client.BaseAddress = new Uri("https://api.restful-api.dev");
>
>     var products = await client.GetFromJsonAsync<List<Product>>("objects");
>
>     return Ok(products);
> }
> ```

`GetFromJsonAsync<T>()` یک extension method از `System.Net.Http.Json` است: یک `GET` می‌فرستد، کد وضعیت را بررسی می‌کند، و بدنهٔ JSON را در یک call به `T` **deserialize می‌کند** (در درون `System.Text.Json`).

> [!warning] متن اسلاید به‌شکل OCR به‌هم‌ریخته رسید
> در تصویر اصلی امضای تابع به‌شکل `public evnc Task<IActionResult> DirectHttpClient()` درآمده بود. بلوک بالا نسخهٔ **بازسازی‌شده و قابل‌کامپایل** است — `async` به‌جای `evnc`، و `}` پایانی که OCR از دست داده بود.

## گام‌به‌گام

| گام | کد | چه می‌کند |
| ---- | ---- | ------------ |
| 1 | `new HttpClient()` | یک client با یک connection pool کاملاً تازه می‌سازد |
| 2 | `client.BaseAddress` | URIهای نسبی در برابر این base resolve می‌شوند |
| 3 | `GetFromJsonAsync<List<Product>>("objects")` | `GET https://api.restful-api.dev/objects` → `List<Product>` |
| 4 | `return Ok(products)` | 200 OK با لیست که به JSON serialize شده |
| 5 | `using` | client — **و socket pool آن** — را بی‌درنگ dispose می‌کند |

## شکل پاسخ API دمو

> [!example] `GET https://api.restful-api.dev/objects` (خلاصه‌شده)
> ```json
> [
>   {
>     "id": "1",
>     "name": "Google Pixel 6 Pro",
>     "data": { "color": "Cloudy White", "capacity": "128 GB" }
>   }
> ]
> ```
>
> ```csharp
> public sealed class Product
> {
>     public string Id { get; set; } = string.Empty;
>     public string Name { get; set; } = string.Empty;
>     public JsonElement? Data { get; set; }   // the API uses a free-form object
> }
> ```
>
> property مربوط به `data` برای هر محصول متفاوت است، پس `JsonElement` (یا `Dictionary<string, object?>`) type صادق است — یک DTO ثابت بی‌صدا فیلدها را دور می‌ریخت.

## در یک server چه ایرادی دارد

> [!danger] دو مسئله، یک ریشه
> - **Socket exhaustion** — هر call یک connection pool می‌سازد و دور می‌اندازد؛ پورت‌های TCP در `TIME_WAIT` می‌مانند ([[05 - Port Exhaustion]]).
> - **هیچ چیزی قابل‌پیکربندی نیست** — بدون timeout policy، بدون retry، بدون resilience، بدون logging، بدون correlation header، و بدون راهی برای fake کردن client در unit test.
>
> راه‌حل «static کردن client» نیست — این است که **بگذارید DI container صاحب client باشد**. با [[02 - Named HttpClient]] ادامه دهید.

> [!tip] چه وقت مستقیم هنوز قابل قبول است
> - یک script دورانداختنی، یک ابزار migration، یا یک console job یک‌باره.
> - درون یک **typed client** ممکن است هنوز یک‌بار `new SocketsHttpHandler()` بسازید — اما آن client را ثبت می‌کنید، به ازای هر request یک `HttpClient` نمی‌سازید.

> [!important] همیشه یک CancellationToken پاس بدهید
> نسخهٔ production این action باید `DirectHttpClient(CancellationToken ct)` باشد و `ct` را به `GetFromJsonAsync` بدهد. بدون آن، یک tab بسته‌شدهٔ مرورگر، call downstream را زنده نگه می‌دارد و یک thread را نگه می‌دارد.

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - Named HttpClient]]

#http-client/foundations
