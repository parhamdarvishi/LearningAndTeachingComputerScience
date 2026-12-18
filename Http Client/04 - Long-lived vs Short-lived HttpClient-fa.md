---
title: HttpClient بلندعمر در برابر کوتاه‌عمر
lang: fa
dir: rtl
chapter: 4
section: Lifetime و DNS
tags:
  - http-client
  - lifetime
  - socket-exhaustion
  - connection-pooling
  - dns
created: 2026-11-15
---

> [!abstract] فصل ۰۴ — Lifetime و DNS
> **بلندعمر** در برابر **کوتاه‌عمر** توصیف می‌کند که یک نمونهٔ `HttpClient` چقدر زندگی می‌کند و چطور مدیریت می‌شود. این انتخاب روی **کارایی**، **استفادهٔ منابع** و **قابلیت اطمینان** هر call خروجی اثر می‌گذارد — و یک معاملهٔ واقعی است، نه مسئلهٔ سلیقه.

# ۰۴ — HttpClient بلندعمر در برابر کوتاه‌عمر

> [!quote] از منبع
> *«به عمر نمونهٔ HttpClient و اینکه در برنامه‌تان چطور مدیریت می‌شود اشاره دارد. این تمایز مهم است چون روی کارایی، استفادهٔ منابع و قابلیت اطمینان callهای HTTP شما اثر می‌گذارد.»*

## کنار هم

| | 🔴 کوتاه‌عمر | 🟢 بلندعمر |
| --- | --- | --- |
| **تعریف** | یک **نمونهٔ `HttpClient` تازه به ازای هر request / هر operation**، بی‌درنگ پس از آن dispose می‌شود | یک نمونه (یا یک handler pool‌شده) که در **بسیاری** از requestها، برای کل عمر برنامه **بازاستفاده** می‌شود |
| **کد معمول** | `using var client = new HttpClient();` | `static readonly HttpClient`، یک singleton، یا `IHttpClientFactory` |
| **برنده در** | isolation — بدون state تغییرپذیر مشترک | connectionها، پورت‌ها، TLS handshakeها، throughput |
| **بازنده در** | socketها، پورت‌ها، هزینهٔ TLS، churn حافظه | تغییرات DNS (IP کهنه)، state تغییرپذیر مشترک (`DefaultRequestHeaders`) |

## HttpClient کوتاه‌عمر

> [!danger] تعریف و مسئله
> **تعریف:** به ازای هر request یا operation یک `HttpClient` تازه بسازید، و بی‌درنگ پس از آن dispose کنید.
>
> **مسئله:** این می‌تواند به **socket exhaustion** منجر شود، چون **هر نمونهٔ `HttpClient` اتصال‌های HTTP زیرین تازه‌ای می‌سازد** که ممکن است به‌خاطر وضعیت‌های TCP **`TIME_WAIT`** بی‌درنگ بسته نشوند.
>
> **نتیجه:** کارایی تنزل‌یافته و خطاهای runtime زیر بار بالا — socketها خیلی پیش از CPU تمام می‌شوند.

> [!info] چرا `using` نجاتتان نمی‌دهد
> dispose کردن یک `HttpClient` اتصال‌های *منطقی* را می‌بندد، اما سیستم‌عامل socket را مدتی در `TIME_WAIT` نگه می‌دارد — پورت هنوز **قابل بازاستفاده نیست**. ساختن صدها client در ثانیه روی یک server شلوغ بنابراین صدها پورت در ثانیه می‌سوزاند. جزئیات در [[05 - Port Exhaustion]].

## HttpClient بلندعمر

> [!success] تعریف و مزایا
> **تعریف:** همان نمونهٔ `HttpClient` را برای چندین request در طول عمر برنامه (یا یک دورهٔ طولانی) بازاستفاده کنید.
>
> **مزایا:**
> - از **socket exhaustion** جلوگیری می‌کند؛
> - **اتصال‌های TCP زیرین را بازاستفاده می‌کند** (connection pooling)؛
> - **کارایی برای چندین request را بهبود می‌دهد** — یک TLS handshake تازه گران است، یک اتصال keep-alive pool‌شده تقریباً مجانی.

> [!warning] مسائل بالقوه
> - **تغییرات DNS گرفته نمی‌شوند** مگر آنکه client به‌طور دوره‌ای بازساخته شود — اتصال pool‌شده همچنان به IP قدیمی اشاره می‌کند.
> - برخی تنظیمات روی `HttpClient` (headerها، timeout) به **مدیریت دقیق** نیاز دارند، چون `DefaultRequestHeaders` و `BaseAddress` به **state تغییرپذیر جهانی** تبدیل می‌شوند: callهای هم‌روند که آن‌ها را تغییر می‌دهند race می‌کنند.

> [!info] تصویر چرخهٔ حیات
> ```text
>   SHORT-LIVED                          LONG-LIVED (or pooled)
>   ────────────                          ──────────────────────
>   request 1 → new HttpClient → socket       HttpClient (once)
>   request 2 → new HttpClient → socket            │
>   request 3 → new HttpClient → socket            ├─ socket ─┐
>                  ✘ ports in TIME_WAIT            ├─ socket ─┼─ reused pool
>                  ✘ new TLS handshake             └─ socket ─┘
>                                                  ✔ few connections, many requests
>                                                  ✔ TLS handshake once per connection
> ```

## `IHttpClientFactory` کجا می‌نشیند

> [!important] factory *هر دو* است
> clientهایی که `IHttpClientFactory` برمی‌گرداند **کوتاه‌عمر** هستند (بساز، استفاده کن، dispose کن — هیچ هزینه‌ای ندارد)، در حالی که **handlerها و connection poolهایشان بلندعمر** هستند (پیش‌فرض ۲ دقیقه). سود pooling یک client بلندعمر را با isolation یک client کوتاه‌عمر می‌گیرید.

| قطعه | Lifetime | چرا |
| ----- | -------- | --- |
| `HttpClient` از `CreateClient` | **کوتاه** — به ازای هر operation | wrapper ارزان، بدون state تغییرپذیر مشترک |
| `HttpMessageHandler` | **بلند** — `HandlerLifetime`، پیش‌فرض ۲ دقیقه | صاحب socket pool، هنگام چرخش DNS را تازه می‌کند |
| خود `IHttpClientFactory` | **singleton** | cache handlerها را نگه می‌دارد |

> [!example] بلندعمر *و* DNS-آگاه بدون factory
> ```csharp
> public static class ApiClient
> {
>     private static readonly HttpClient Shared = new(new SocketsHttpHandler
>     {
>         PooledConnectionLifetime = TimeSpan.FromMinutes(5),   // ← refreshes DNS
>         PooledConnectionIdleTimeout = TimeSpan.FromMinutes(2)
>     })
>     {
>         BaseAddress = new Uri("https://api.restful-api.dev"),
>         Timeout = TimeSpan.FromSeconds(30)
>     };
>
>     public static Task<List<Product>?> GetProductsAsync(CancellationToken ct)
>         => Shared.GetFromJsonAsync<List<Product>>("objects", ct);
> }
> ```
> `PooledConnectionLifetime` همان چیزی است که یک client بلندعمر را از *«سریع اما DNS-کور»* به *«سریع و درست»* تبدیل می‌کند: pool بعد از آن بازه تخلیه و بازسازی می‌شود.

> [!tip] قاعدهٔ سرانگشتی
> - **Server / app بلند-running** → یک handler بلندعمر و pool‌شده (factory یا `static` + `PooledConnectionLifetime`). هرگز `new HttpClient()` به ازای هر call.
> - **process کوتاه‌عمر** (CLI، function با یک call) → یک `using var client` اشکالی ندارد؛ چیزی برای تمام شدن نیست.

---

**قبلی:** [[03 - Typed HttpClient]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Port Exhaustion]]

#http-client/lifetime
