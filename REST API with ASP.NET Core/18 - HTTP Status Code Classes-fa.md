---
title: کلاس‌های HTTP Status Code
lang: fa
dir: rtl
chapter: 18
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
  - status-codes
created: 2026-12-19
---

> [!abstract] فصل ۱۸ — HTTP
> در یک REST API، status code بخشی از **contract** است. پنج کلاس را پیش از کدهای تکی یاد بگیرید.

# ۱۸ — کلاس‌های HTTP Status Code

| کلاس | معنا | نشانهٔ رنگی |
| :---: | ------- | :--------- |
| **1xx** | کاملاً **اطلاعاتی** هستند | ℹ️ |
| **2xx** | سرور request را **با موفقیت** دریافت و پردازش کرد | ✅ |
| **3xx** | سرور یک **ریدایرکت** انجام داده — resource در آدرس نشان‌داده‌شده نیست، اما request به‌طور خودکار به آن‌جا هدایت می‌شود | ↪️ |
| **4xx** | request (**سمت client**) بدشکل است و/یا client (کاربر نهایی) احتمالاً خطای ورودی کرده. **خطاهایی که client می‌تواند رفع کند** | ⚠️ |
| **5xx** | request روی سرور **به‌خاطر یک خطا کامل نشده** | ❌ |

## مفیدترین کدها

| کد | نام | چه وقت برگردانیم |
| :--: | ---- | ----------------- |
| `200` | OK | موفقیت با یک body |
| `201` | Created | `POST` یک resource ساخت (هدر `Location` را بفرستید) |
| `204` | No Content | موفقیت بدون body (`PUT`/`PATCH`/`DELETE`) |
| `301` | Moved Permanently | URI برای همیشه تغییر کرد |
| `304` | Not Modified | اعتبارسنجی cache موفق بود |
| `400` | Bad Request | سینتکس بدشکل / خطای validation |
| `401` | Unauthorized | اعتبارنامهٔ گم‌شده یا نامعتبر |
| `403` | Forbidden | احراز هویت شده، اما مجاز نیست |
| `404` | Not Found | resource وجود ندارد |
| `409` | Conflict | تضاد state (تکراری، هم‌روندی) |
| `422` | Unprocessable Entity | payload از نظر معنایی نامعتبر |
| `429` | Too Many Requests | از rate limit عبور کرده |
| `500` | Internal Server Error | خطای سرور پرنشده |
| `503` | Service Unavailable | overload / dependency down |

> [!warning] مرز `4xx`/`5xx` یک تصمیم طراحی است
> یک خطای validation ناشی از ورودی کاربر **`4xx`** است — هرگز `500`. اگر client می‌تواند رفعش کند، خطای client است.

---

**قبلی:** [[17 - Difference Between URI and URL]] · **بعدی:** [[19 - Request Headers]]

#rest-api/http/status-codes
