---
title: RESTful API چیست
lang: fa
dir: rtl
chapter: 8
section: مبانی REST
tags:
  - rest-api
  - aspnet-core
  - rest
  - api-design
created: 2026-12-19
---

> [!abstract] فصل ۰۸ — مبانی REST
> از نظریهٔ REST تا یک **web service مشخص و قابل‌استفاده**.

# ۰۸ — RESTful API چیست!

یک **REST API** — که با نام **RESTful API** هم شناخته می‌شود — یک API (application programming interface) است که **با سبک معماری REST مطابقت دارد** و به شما امکان می‌دهد با web serviceهای RESTful ارتباط بگیرید.

## چه چیزی یک API را «RESTful» می‌کند؟

- **Resourceها اسم هستند.** `/products/42` — نه `/getProductById?id=42`.
- **فعل‌های HTTP عمل را بیان می‌کنند.**

| فعل | معنا | وضعیت معمول |
| ---- | ------- | -------------- |
| `GET` | خواندن یک resource | `200 OK`، `404 Not Found` |
| `POST` | ساخت یک resource | `201 Created` |
| `PUT` | جایگزینی یک resource | `200 OK`، `204 No Content` |
| `PATCH` | به‌روزرسانی جزئی | `200 OK`، `204 No Content` |
| `DELETE` | حذف یک resource | `204 No Content`، `404 Not Found` |

- **بازنمایی‌ها، نه objectها.** سرور یک *بازنمایی* (معمولاً JSON) برمی‌گرداند، نه entity داخلی را.
- **Statelessness.** سرور هیچ session ای برای client نگه نمی‌دارد؛ token/cookie زمینه (context) را حمل می‌کند.
- **Hypermedia (اختیاری).** پاسخ‌ها می‌توانند لینک‌هایی به resourceهای مرتبط داشته باشند (HATEOAS).

> [!example] یک تبادل RESTful
> ```http
> GET /api/products/42 HTTP/1.1
> Host: localhost:5001
> Accept: application/json
>
> HTTP/1.1 200 OK
> Content-Type: application/json
>
> { "id": 42, "name": "Keyboard", "price": 89.90 }
> ```

> [!warning] anti-patternهای رایج
> - فعل‌ها در مسیر: `/api/getProducts`
> - هر کد وضعیتی غیر از کد معنایی (برگرداندن `200` با `"error": true`)
> - sessionهای ذخیره‌شده روی سرور برای یک API که ادعا می‌شود stateless است

---

**قبلی:** [[07 - What is REST]] · **بعدی:** [[09 - HTTP Basics]]

#rest-api/rest
