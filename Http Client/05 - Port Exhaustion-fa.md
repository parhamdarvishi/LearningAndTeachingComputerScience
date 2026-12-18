---
title: Port Exhaustion
lang: fa
dir: rtl
chapter: 5
section: Lifetime و DNS
tags:
  - http-client
  - port-exhaustion
  - time-wait
  - ephemeral-ports
  - sockets
created: 2026-11-15
---

> [!abstract] فصل ۰۵ — Lifetime و DNS
> **چه چیزی باعث port exhaustion می‌شود:** یک برنامه که **در بازهٔ کوتاهی اتصال‌های TCP خروجی بیش از حد می‌سازد** — معمولاً با ساختن نمونه‌های کوتاه‌عمرِ زیاد از `HttpClient` — به ازای هر اتصال یک **ephemeral port** محلی می‌سوزاند، و پورت‌ها در **`TIME_WAIT`** مدتی طولانی پس از dispose شدن client غیرقابل‌استفاده می‌مانند.

# ۰۵ — Port Exhaustion

> [!quote] از منبع
> *«اگر برنامه‌تان در بازهٔ کوتاهی اتصال‌های TCP خروجی بیش از حد می‌سازد (مثلاً با ساختن نمونه‌های کوتاه‌عمرِ زیاد از HttpClient)، هر اتصال یک ephemeral port محلی مصرف می‌کند.»*
> *«حتی پس از بسته شدن اتصال، پورت ممکن است مدتی کوتاه غیرقابل‌استفاده بماند (در وضعیت TIME_WAIT) تا اطمینان حاصل شود همهٔ packetهای تأخیری رسیدگی می‌شوند.»*
> *«اگر برنامه همهٔ ephemeral portهای موجود را تمام کند، نمی‌تواند اتصال‌های TCP تازه باز کند تا وقتی چند پورت آزاد شوند.»*

## سازوکار، گام‌به‌گام

```text
   short-lived clients, 1 s of traffic
   ───────────────────────────────────
   new HttpClient() ──► TCP connect ──► local port 50001 ──► api.example.com:443
   using …          ──► close        ──► 50001 = TIME_WAIT  (still reserved!)
   new HttpClient() ──► TCP connect ──► local port 50002 ──► local  50002 = TIME_WAIT
   new HttpClient() ──► TCP connect ──► local port 50003 ──► local  50003 = TIME_WAIT
   …                                ──► local port 5000N ──► ⛔ no free port
```

| مفهوم | معنا |
| ------- | ------- |
| **Ephemeral port** *(dynamic port)* | یک پورت محلی کوتاه‌عمر که OS برای اتصال‌های خروجی می‌دهد. بازه محدود است — در Windows با `netsh int ipv4 show dynamicport tcp` قابل‌پیکربندی است |
| **`TIME_WAIT`** | وضعیتی که یک socket بسته در آن می‌ماند تا packetهای دیررس یا تکراری با یک اتصال تازه اشتباه نشوند. معمولاً ~۲× maximum segment lifetime |
| **4-tuple** | یک اتصال `(srcIP, srcPort, dstIP, dstPort)` است. برای **همان** مقصد به ازای هر اتصال هم‌روند/bاقی‌مانده به یک **پورت مبدأ متمایز** نیاز دارید |

> [!danger] چرا به serverها می‌خورد و نه لپ‌تاپ‌ها
> یک لپ‌تاپ چند call در دقیقه می‌زند. یک server که هزاران request در ثانیه مدیریت می‌کند — هر کدام یک client می‌سازد — هزاران پورت در ثانیه می‌خواهد در حالی که پورت‌های قدیمی هنوز در `TIME_WAIT` هستند. انفجار exceptionها معمولاً به این شکل ظاهر می‌شود:
> `System.Net.Sockets.SocketException: Only one usage of each socket address (protocol/network address/port) is normally permitted` یا `An attempt was made to access a socket in a way forbidden by its access permissions`.

## راه‌حل: یک pool، چندین request

```text
   pooled handler (factory or static + PooledConnectionLifetime)
   ─────────────────────────────────────────────────────────────
   1 pool ──► connection A (port 50001) ──┬─ request 1
                                          ├─ request 2      (keep-alive reuse)
                                          └─ request 3
              connection B (port 50002) ──  request 4        (only when A is busy)
```

| رویکرد | اتصال‌ها به ازای ۱٬۰۰۰ request | پورت‌ها در `TIME_WAIT` |
| -------- | ------------------------------ | -------------------- |
| `new HttpClient()` به ازای هر call | تا 1 000 | تا 1 000 |
| client مشترک / pool‌شده | چندتا (محدود به هم‌روندی) | چندتا |

## قاعده‌های عملی

> [!important] بکنید
> - از `IHttpClientFactory` یا یک `HttpClient` `static` واحد با `PooledConnectionLifetime` استفاده کنید — ببینید [[04 - Long-lived vs Short-lived HttpClient]].
> - `Timeout` را به‌قدر کافی کوتاه نگه دارید که یک call معلق یک اتصال را برای همیشه pin نکند.
> - `CancellationToken` را پاس بدهید تا requestهای رهاشده اتصالشان را آزاد کنند.

> [!warning] نکنید
> - آن را با ساختن یک client به ازای هر request در یک بلوک `using` «درست» نکنید — این **همان** علت است.
> - `TIME_WAIT` را با دست‌کاری knobهای OS در production غیرفعال نکنید؛ به‌جایش lifetime client را درست کنید.
> - `MaxConnectionsPerServer` را به عددی بسیار بزرگ تنظیم نکنید: هم‌روندی را بالا می‌برد، اما وقتی callها رها می‌شوند فشار پورت سمت client را برنمی‌دارد.

> [!info] برگهٔ تقلب: نشانه → علت
> | نشانه | علت محتمل |
> | ------- | ------------ |
> | `SocketException` زیر بار، در dev خوب | clientهای کوتاه‌عمر · port exhaustion |
> | تأخیر به یک سرویس سالم بعد از تغییر DNS منحرف می‌شود | client بلندعمر **بدون** `PooledConnectionLifetime` |
> | `HttpClient` dispose شد → callهای بعدی شکست می‌خورند | client در فیلد ذخیره و توسط DI dispose شده |
> | `InvalidOperationException` تصادفی روی headerها | تغییر `DefaultRequestHeaders` روی client مشترک |

---

**قبلی:** [[04 - Long-lived vs Short-lived HttpClient]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Which Approach to Use]]

#http-client/lifetime
