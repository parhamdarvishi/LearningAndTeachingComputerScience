---
title: مزایای gRPC
lang: fa
dir: rtl
chapter: 4
section: مبانی
tags:
  - grpc
  - microservices
  - performance
created: 2026-11-14
---

> [!abstract] فصل ۰۴ — مبانی
> چرا تیم‌ها gRPC را انتخاب می‌کنند: **payload کوچک‌تر**، **قراردادهای type-safe**، **streaming دوطرفه** و **هزینهٔ شبکهٔ کمتر** — به‌علاوهٔ trade-offهایی که ارزش دانستن پیش از تصمیم‌گیری دارند.

# ۰۴ — مزایای gRPC

## مزایا

> [!success] شش دلیل از منبع
> ۱. به ساختن یک **microservices architecture سبک** برای application کمک می‌کند.
> ۲. **سرعت را بالا می‌برد** و به developerها امکان می‌دهد پیاده‌سازی‌های **مستقل از زبان (language-agnostic)** داشته باشند.
> ۳. از ساختن **ارتباط client–server کارآمد** پشتیبانی می‌کند.
> ۴. امکان پیکربندی **ارتباط دوطرفه (bi-directional)** بین client و server را فراهم می‌کند.
> ۵. می‌توانید برای **applicationهای real-time**، مثل **سرویس‌های streaming** مشابه جلسات Zoom، از آن استفاده کنید.
> ۶. از **منابع شبکه کمتری** استفاده می‌کند که به صرفه‌جویی در منابع و هزینه منجر می‌شود.

| # | مزیت | در عمل چه معنایی دارد |
| :-: | ------- | ------------------------- |
| ۱ | **Microservices سبک** | فایل `.proto` *همان* قرارداد سرویس است؛ بدون SDK، بدون boilerplate برای gateway |
| ۲ | **سرعت + language-agnostic** | payloadهای دودویی، و همان قرارداد برای C#، Go، Java، Python، Rust و … کد تولید می‌کند |
| ۳ | **ارتباط client–server کارآمد** | multiplexing در HTTP/2، flow control، فشرده‌سازی header |
| ۴ | **ارتباط دوطرفه** | هر دو طرف می‌توانند هم‌زمان روی یک اتصال stream کنند |
| ۵ | **applicationهای real-time** | live chat، telemetry، signalling صوت/تصویر، ویرایش مشارکتی |
| ۶ | **منابع شبکهٔ کمتر** | payloadهای Protobuf معمولاً چندین برابر کوچک‌تر از JSON هستند |

```text
   JSON over HTTP/1.1                 Protobuf over HTTP/2
   ───────────────────                ────────────────────
   {"id":42,"name":"Pen",             08 2A 12 03 50 65 6E
    "price":1.5}                      (binary, ~10 bytes)
   ~34 bytes of text                  smaller + no parsing of field names
```

> [!tip] ضریب اثر
> payload کوچک‌تر + parsing دودویی + یک اتصال به‌جای چندین اتصال = **CPU کمتر، bandwidth کمتر، latency پایین‌تر**. به همین دلیل gRPC در ترافیک **داخلی و پرحجم** سرویس‌ها برنده است.

> [!warning] trade-offها را بشناسید
> - **خوانا برای انسان نیست** — برای کاوش در آن به ابزار نیاز دارید ([[19 - gRPCurl]]، [[20 - gRPCui]]).
> - **در عمل HTTP/2 + TLS** — بعضی proxyها، load balancerها و مرورگرهای قدیمی نمی‌توانند با آن صحبت کنند.
> - **client بومی مرورگر ندارد** — مرورگرها به **gRPC-Web** و یک proxy در میانه نیاز دارند.
> - **coupling قرارداد** — هر تغییر در `.proto` یک تصمیم versioning است ([[23 - Contract First and API Rules]]).

---

**قبلی:** [[03 - HTTP 1.1 vs HTTP 2]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Types of RPC Frameworks]]

#grpc/microservices
