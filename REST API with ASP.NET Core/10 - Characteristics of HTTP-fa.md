---
title: ویژگی‌های HTTP
lang: fa
dir: rtl
chapter: 10
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
created: 2026-12-19
---

> [!abstract] فصل ۱۰ — HTTP
> سه ویژگی که هر REST API از HTTP به ارث می‌برد: **stateless**، **connectionless**، **media-independent**.

# ۱۰ — ویژگی‌های HTTP

## ۱. Stateless

> پس از فرستادن یک request به سرور و دریافت پاسخ، **نه client و نه server هیچ اطلاعاتی** دربارهٔ request تبادل‌شده نگه نمی‌دارند.

> [!important] پیامد برای APIها
> هر request باید **خودتوصیف (self-describing)** باشد. هر چیزی که سرور لازم دارد — هویت، tenant، زبان، شمارهٔ صفحه — باید همراه request سفر کند (headerها، query string یا body).

## ۲. Connectionless

> یک اتصال HTTP بین client و server باز می‌شود. به محض آن‌که client پاسخ را دریافت کرد، **اتصال بسته می‌شود**، و ارتباط بین دو سیستم دائمی نیست.

> [!note] ظرافت keep-alive
> HTTP/1.1 **اتصال‌های پایدار** را معرفی کرد (`Connection: keep-alive`) و HTTP/2 بسیاری از requestها را روی یک اتصال TCP multiplex می‌کند — اما مدل *منطقی* همچنان این است: یک پاسخ تبادل را کامل می‌کند.

## ۳. Media independent

> سرور می‌تواند **هر media type** را انتقال دهد، تا وقتی client و server روی تبادل محتوا «توافق» کنند.

نمونه‌هایی از محتوایی که همین پروتکل حمل می‌کند:

| دسته | نمونه‌ها |
| -------- | -------- |
| متن | `text/html`، `text/plain`، `text/csv` |
| دادهٔ ساختاریافته | `application/json`، `application/xml` |
| تصویر | `image/png`، `image/jpeg`، `image/webp` |
| binary | `application/pdf`، `application/octet-stream` |

> [!tip] «توافق» کجا اتفاق می‌افتد
> هدر `Content-Type` اعلام می‌کند چه چیزی فرستاده می‌شود، و `Accept` اعلام می‌کند client چه می‌خواهد. این مکانیزم **content negotiation** نام دارد.

---

**قبلی:** [[09 - HTTP Basics]] · **بعدی:** [[11 - An Overview of HTTP]]

#rest-api/http
