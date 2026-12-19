---
title: مروری بر HTTP
lang: fa
dir: rtl
chapter: 11
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
created: 2026-12-19
---

> [!abstract] فصل ۱۱ — HTTP
> HTTP از کجا آمده، چه چیزی را fetch می‌کند، و **مدل پیام client–server**.

# ۱۱ — مروری بر HTTP

## چه چیزی را fetch می‌کند

> HTTP پروتکلی برای **fetch کردن resourceها** مثل سندهای HTML است.

این پروتکل بنیان هر تبادل داده روی وب است و یک **پروتکل client–server** است: requestها توسط گیرنده، معمولاً مرورگر وب، آغاز می‌شوند. یک سند کامل معمولاً از resourceهایی مثل محتوای متنی، دستورالعمل layout، تصاویر، ویدیوها و اسکریپت‌ها ساخته می‌شود.

```text
index.html ──► + styles.css
             + app.js
             + logo.png
             + font.woff2
        = one rendered "page" = many HTTP requests
```

## مدل پیام

clientها و serverها با تبادل **پیام‌های مجزا** ارتباط برقرار می‌کنند (برخلاف یک stream داده).

| پیام | فرستنده | نام |
| ------- | ------- | ---- |
| پیامی که client می‌فرستد | Client | **Request** |
| پیامی که server در پاسخ می‌فرستد | Server | **Response** |

## تکامل

> HTTP که در اوایل دههٔ ۱۹۹۰ طراحی شد، یک **پروتکل قابل‌توسعه** است که در طول زمان تکامل یافته.

به‌خاطر extensible بودنش، تنها برای fetch کردن سندهای hypertext استفاده نمی‌شود، بلکه برای fetch کردن تصاویر و ویدیوها یا **post کردن محتوا به سرورها** (مثل نتایج فرم‌های HTML) هم به کار می‌رود. HTTP می‌تواند **بخش‌هایی از سندها** را هم fetch کند تا صفحه‌های وب را به‌صورت on-demand به‌روز کند.

> [!tip] «بخش‌هایی از سندها» در عمل
> - **Range requestها** (`Range: bytes=0-1023`) برای دانلود قابل‌ادامه و جست‌وجو در ویدیو
> - **AJAX / `fetch`** برای به‌روزرسانی یک بخش از صفحه بدون بارگذاری کامل

---

**قبلی:** [[10 - Characteristics of HTTP]] · **بعدی:** [[12 - HTTP Transport Layer - TCP and TLS]]

#rest-api/http
