---
title: Request Headerها
lang: fa
dir: rtl
chapter: 19
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
  - headers
created: 2026-12-19
---

> [!abstract] فصل ۱۹ — HTTP
> مثل HTTP status codeها، request headerها هم به **پنج کلاس** تقسیم می‌شوند.

# ۱۹ — Request Headerها

## پنج کلاس

| # | کلاس | هدف | نمونه‌ها |
| :-: | ----- | ------- | -------- |
| 1 | **Controls headers** | رفتار request را هدایت می‌کنند | `Cache-Control`، `Expect`، `Host` |
| 2 | **Conditional headers** | request را به یک validator مشروط می‌کنند | `If-Match`، `If-None-Match`، `If-Modified-Since` |
| 3 | **Content Negotiation headers** | بازنمایی را negotiate می‌کنند | `Accept`، `Accept-Language`، `Accept-Encoding` |
| 4 | **Authentication credentials headers** | هویت را اثبات می‌کنند | `Authorization`، `Cookie` |
| 5 | **Request context headers** | client/context را توصیف می‌کنند | `User-Agent`، `Referer`، `From` |

## نمونه‌های عملی

```http
GET /api/products HTTP/1.1
Host: localhost:5001
Accept: application/json
Accept-Language: en-US
Accept-Encoding: gzip, br
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
If-None-Match: "33a64df551425fcc"
Cache-Control: no-cache
User-Agent: MyClient/1.0
```

> [!tip] خواندن یک request مثل چک‌لیست
> 1. *من کیستم؟* → `Authorization`
> 2. *چه چیزی می‌خواهم برگردد؟* → `Accept*`
> 3. *نسخهٔ من هنوز معتبر است؟* → `If-None-Match`
> 4. *request چطور باید هندل شود؟* → `Cache-Control`، `Expect`

> [!info] رابطه با response
> request headerهای conditional با **validator header fieldها** در response پاسخ داده می‌شوند (`ETag`، `Last-Modified`) — به [[20 - Response Headers]] نگاه کنید.

---

**قبلی:** [[18 - HTTP Status Code Classes]] · **بعدی:** [[20 - Response Headers]]

#rest-api/http/headers
