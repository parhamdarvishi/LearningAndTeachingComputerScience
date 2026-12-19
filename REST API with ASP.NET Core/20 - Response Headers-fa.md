---
title: Response Headerها
lang: fa
dir: rtl
chapter: 20
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
  - headers
created: 2026-12-19
---

> [!abstract] فصل ۲۰ — HTTP
> **چهار کلاس response header** وجود دارد — تصویر آینه‌ای سمت request.

# ۲۰ — Response Headerها

## چهار کلاس

| # | کلاس | هدف | نمونه‌ها |
| :-: | ----- | ------- | -------- |
| 1 | **Control Data headers** | رفتار response/caching را کنترل می‌کنند | `Cache-Control`، `Expires`، `Age`، `Retry-After` |
| 2 | **Validator header fields** | به client اجازه می‌دهند نسخهٔ cacheشده‌اش را اعتبارسنجی کند | `ETag`، `Last-Modified`، `Vary` |
| 3 | **Authentication Challenges headers** | به client می‌گویند چطور احراز هویت کند | `WWW-Authenticate`، `Proxy-Authenticate` |
| 4 | **Response Context headers** | context مربوط به response/server را توصیف می‌کنند | `Server`، `Location`، `Content-Type`، `Set-Cookie` |

## نمونهٔ عملی

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Cache-Control: private, max-age=60
ETag: "33a64df551425fcc"
Last-Modified: Fri, 14 Nov 2026 10:20:30 GMT
Vary: Accept-Encoding
Server: Kestrel

{ "id": 42, "name": "Keyboard" }
```

## جفت‌های Request ↔ Response

| Request header | Response header | هدف |
| -------------- | --------------- | ------- |
| `If-None-Match` | `ETag` | اعتبارسنجی محتوا-محور |
| `If-Modified-Since` | `Last-Modified` | اعتبارسنجی زمان-محور |
| `Accept` | `Content-Type` | content negotiation |
| *(هیچ)* | `WWW-Authenticate` | challenge پس از `401` |

> [!info] `Vary` اغلب فراموش می‌شود
> `Vary: Accept-Encoding` به cacheها می‌گوید که response بین clientهای gzip و غیر-gzip متفاوت است. بدون آن، یک proxy ممکن است بازنمایی اشتباه سرو کند.

---

**قبلی:** [[19 - Request Headers]] · **بعدی:** [[21 - ASP.NET Core Overview]]

#rest-api/http/headers
