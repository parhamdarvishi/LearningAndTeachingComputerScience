---
title: تفاوت URI و URL
lang: fa
dir: rtl
chapter: 17
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - uri
  - url
created: 2026-12-19
---

> [!abstract] فصل ۱۷ — HTTP
> توضیحی دیداری و مثال‌محور از **هویت (URI)** در برابر **مکان + روش دسترسی (URL)**.

# ۱۷ — تفاوت URI و URL

## URI — Uniform Resource Identifier

- **هویت یک resource** را شناسایی می‌کند
- فقط می‌گوید *«این resource کیست»* — **نمی‌گوید** *«چطور به آن دسترسی داشته باشیم»*
- قیاس: **شمارهٔ ملی** یک شخص
- مثال:

```text
urn:isbn:0-486-27557-4
```

> این یک کتاب را شناسایی می‌کند، اما نمی‌گوید از کجا تهیه‌اش کنیم.

## URL — Uniform Resource Locator

- **مکان و روش دسترسی** یک resource را مشخص می‌کند
- می‌گوید *«این resource کجاست و با کدام پروتکل به آن دسترسی دارید»*
- قیاس: **آدرس خانه + وسیلهٔ حمل** (ماشین، اتوبوس، …)
- مثال:

```text
http://example.com/book.pdf
```

> این می‌گوید: *«به این آدرس برو، از طریق پروتکل HTTP، و فایل را fetch کن.»*

## جدول مقایسه

| جنبه | URI | URL |
| ------ | --- | --- |
| مخفف | Uniform Resource **Identifier** | Uniform Resource **Locator** |
| به چه پاسخ می‌دهد | **چه کسی / چه چیزی** resource است | **کجا** است و **چطور** به آن برسیم |
| نیاز به scheme/protocol | نه | بله |
| مثال | `urn:isbn:0-486-27557-4` | `http://example.com/book.pdf` |
| رابطه | superset | زیرمجموعهٔ URI |

> [!tip] خلاصه در یک جمله
> **همهٔ URLها URI هستند، اما یک URI که فقط یک resource را نام‌گذاری می‌کند (URN) URL نیست.**

---

**قبلی:** [[16 - URI, URL, and More]] · **بعدی:** [[18 - HTTP Status Code Classes]]

#rest-api/uri
