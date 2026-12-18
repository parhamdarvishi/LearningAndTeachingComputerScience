---
title: HTTP Client — متن اصلی
lang: fa
dir: rtl
tags:
  - http-client
  - source
created: 2026-11-15
---

HTTP Client & Resiliency

> [!note] دربارهٔ این فایل
> این فایل ترجمهٔ فارسی مطالب منبع اصلی (`HTTP Client.md`) است. متن اصلی تقریباً کاملاً انگلیسی است (با چند قطعهٔ OCR به‌هم‌ریخته از اسلایدها)؛ در این نسخه **هر جمله به فارسی روان ترجمه شده** و **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند**. بلوک‌های تصویر (picture text) و عبارت‌های انگلیسی اصلی همان‌طور که هستند آمده‌اند.

<!-- Start of picture text -->
[HttpGet(Name = "DirectHttpClient")]]|<br>public evnc Task<IActionResult> DirectHttpClient()<br>:<br>using var client = new HttpClient();<br>client.BaseAddress = new Uri("https://api.restful-api.dev");<br>var products = await client.GetFromJsonAsync<List<Product>>($"objects");<br>return Ok(products);<br>}<br><!-- End of picture text -->

**Simple Way**

<!-- Start of picture text -->
{<br>using var client = _factory.CreateClient("restful");<br>var products = await client.GetFromJsonAsync<List<Product>>($"objects");<br>return Ok(products);<br>3<br>builder.Services.AddHttpClient("restful", (serviceProvider, client) =><br>{<br>client .BaseAddress = new Uri("https://api.restful-api.dev");<br>Dr<br><!-- End of picture text -->

**With HttpClient Name**

<!-- Start of picture text -->
client.BaseAddress = new Uri("https://api.restful-api.dev");<br>ra)8<br>builder. Services. AddHttpClient<ProductService>((serviceProvider, client) =><br>{<br>client.BaseAddress = new Uri("https://api.restful-api.dev");<br>DH<br><!-- End of picture text -->

**With HttpClient Type**

## **long-lived** در برابر **short-lived**

به عمر نمونهٔ HttpClient و اینکه در برنامه‌تان چطور مدیریت می‌شود اشاره دارد. این تمایز مهم است چون روی کارایی، استفادهٔ منابع و قابلیت اطمینان callهای HTTP شما اثر می‌گذارد.

## Short-lived HttpClient

**تعریف:** ساختن یک نمونهٔ HttpClient تازه به ازای هر request یا operation، و dispose کردن آن بی‌درنگ پس از آن.

**مسئله:** این می‌تواند به **socket exhaustion** منجر شود چون هر نمونهٔ HttpClient اتصال‌های HTTP زیرین تازه‌ای می‌سازد که ممکن است به‌خاطر وضعیت‌های TCP TIME_WAIT بی‌درنگ بسته نشوند.

**نتیجه:** می‌تواند کارایی تنزل‌یافته یا خطاهای runtime زیر بار بالا ایجاد کند.

## Long-lived HttpClient

**تعریف:** بازاستفاده از همان نمونهٔ HttpClient برای چندین request در طول عمر برنامه (یا برای یک دورهٔ طولانی).

**مزایا:**

- از socket exhaustion جلوگیری می‌کند.

- اتصال‌های TCP زیرین را بازاستفاده می‌کند (connection pooling).

- کارایی برای چندین request را بهبود می‌دهد.

**مسائل بالقوه:**

- تغییرات DNS گرفته نمی‌شوند مگر آنکه client به‌طور دوره‌ای بازساخته شود.

- برخی تنظیمات روی HttpClient (مثل headerها یا timeout) ممکن است به مدیریت دقیق نیاز داشته باشند.

#### **چه چیزی باعث port exhaustion می‌شود؟**

اگر برنامه‌تان **در بازهٔ کوتاهی اتصال‌های TCP خروجی بیش از حد می‌سازد** (مثلاً با ساختن نمونه‌های کوتاه‌عمرِ زیاد از HttpClient)، هر اتصال یک ephemeral port محلی مصرف می‌کند.

حتی پس از بسته شدن اتصال، پورت ممکن است مدتی کوتاه غیرقابل‌استفاده بماند (در وضعیت TIME_WAIT) تا اطمینان حاصل شود همهٔ packetهای تأخیری رسیدگی می‌شوند.

اگر برنامه همهٔ ephemeral portهای موجود را تمام کند، نمی‌تواند اتصال‌های TCP تازه باز کند تا وقتی چند پورت آزاد شوند.

# چه وقت هر کدام را استفاده می‌کنیم

- از یک **`static`** یا نمونه با **HttpClient + PooledConnectionLifetime** به‌عنوان singleton پیکربندی‌شده استفاده کنید، چون هم port exhaustion و هم ردیابی تغییرات DNS را حل می‌کند
- اگر می‌خواهید پیکربندی را به یک جا منتقل کنید از **`IHttpClientFactory`** استفاده کنید، اما به یاد داشته باشید که clientها مقصودشان کوتاه‌عمر بودن است
- اگر قابلیت پیکربندی **`IHttpClientFactory`** را می‌خواهید از یک typed client استفاده کنید. ~~<mark>pS</mark>~~


## Correlation در HTTP Requestها چیست؟

**Correlation** یعنی تداعی یک شناسهٔ یکتا (به نام **correlation ID**) با یک HTTP request و سپس رد کردن آن شناسه از طریق callها، سرویس‌ها یا لایه‌های بعدی. این به شما اجازه می‌دهد کل workflow یا زنجیرهٔ callهای مرتبط با آن request اولیهٔ واحد را ردیابی کنید.

##### **چرا Correlation مهم است؟**

- **Distributed Tracing:** وقتی یک request از چند microservice یا لایه می‌گذرد، correlation IDها به ردیابی مسیر کامل آن request کمک می‌کنند.

- **Logging و Diagnostics:** می‌توانید همهٔ logهای مرتبط با یک request را با فیلتر کردن بر اساس correlation ID پیدا کنید.

- **Debugging:** debug کردن شکست‌ها و مسائل کارایی آسان‌تر است چون می‌بینید requestها چطور به هم مرتبط‌اند.

**Refit چیست؟** Refit یک کتابخانهٔ REST خودکار و type-safe برای .NET است. به‌شدت از کتابخانهٔ Retrofit از Square الهام گرفته؛ Refit API REST شما را به یک interface زنده تبدیل می‌کند. مرجع: <u>https://medium.com/net-core/using-refti</u> -in-net-0843bb19998 <u>7</u> ~~<mark>—</mark>~~

#### **Resiliency در API callهای .NET**

ساختن **resiliency در API callهای .NET** عموماً یعنی برنامه‌تان را نسبت به خطاهای گذرا (مثل timeoutهای شبکه، اتصال‌های قطع‌شده، throttling یا hiccupهای سرور) تحمل‌کننده‌تر کنید، در حالی که از retryهای غیرلازم یا شکست‌های آبشاری پرهیز می‌کنید.

### Retry Policy

یک **retry policy** یک عملیات شکست‌خورده (مثل یک API call) را وقتی با **خطاهای گذرا** روبه‌رو می‌شود به‌طور خودکار دوباره اجرا می‌کند، مثل:

- بدکاری‌های شبکه (timeoutها، hiccupهای DNS، اتصال‌های قطع‌شده).

- پاسخ‌های HTTP 5xx از سرور.

- HTTP 408 (Request Timeout).

به‌جای شکست بی‌درنگ، call طبق قواعدی که تعریف می‌کنید retry می‌شود.

## چند مفهوم دربارهٔ Retry

- Simple Retry

- Retry with Delay

- Exponential Backoff

- ● Retry with Jitter

## چند ملاحظه دربارهٔ فراخوانی

- **تعداد retry** : خیلی بالا نگذارید—

   - می‌تواند تأخیرهای طولانی ایجاد کند یا سرور را overload کند.

- **فاصلهٔ retry** : exponential backoff با jitter بهترین است.

- **Idempotency** : فقط **عملیات امن** (GET، بعضی PUT) را retry کنید

   - از retry کردن POST بپرهیزید مگر idempotent باشد.

- **Observability** : همیشه retryها را log کنید تا بدانید چه وقت مسائلی رخ می‌دهند.

## Circuit Breaker Pattern

**Circuit Breaker Pattern** یک استراتژی resiliency است که سیستم شما را از صدا زدن مکرر یک **API شکست‌خورده یا بی‌پاسخ** محافظت می‌کند.

## مزایا

- **Fast failure** → بدون منتظر ماندن برای requestهای محکوم‌به‌شکست.

- **System stability** → از تخلیهٔ منابع جلوگیری می‌کند.

- **Self-healing** → پس از cooldown دوباره تلاش می‌کند.

- **Fallback integration** → به‌جای خطا، دادهٔ cache‌شده/پیش‌فرض سرو می‌کند.
