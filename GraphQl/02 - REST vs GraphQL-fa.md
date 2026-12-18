---
title: REST در برابر GraphQL
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - graphql
  - rest
  - api-design
  - comparison
created: 2026-11-15
---

> [!abstract] فصل ۰۲ — مبانی
> جدول مقایسهٔ منبع، بازسازی‌شده: **یک endpoint در برابر چند endpoint**،
> **یک network call در برابر چند call**، **پاسخ تعریف‌شده توسط client در برابر server**.

# ۰۲ — REST در برابر GraphQL

## مقایسه

| جنبه | GraphQL | REST |
| ------ | ------- | ---- |
| **Endpoint** | یک **HTTP endpoint واحد** | **چند HTTP endpoint** |
| **Network call** | **۱ network call به ازای هر query** | **۱ network call به ازای هر entity** |
| **محتوای پاسخ** | محتوای پاسخ **تعریف‌شده توسط client** | محتوای پاسخ **تعریف‌شده توسط server** |
| **Access control** | **بدون access control داخلی** | **access control در سطح HTTP** |
| **Type system** | **strictly typed — schema الزامی است** | **schema اختیاری است** |
| **Real-time** | **از دادهٔ real-time پشتیبانی می‌کند** | — *(via WebSockets / SSE)* |
| **پیچیدگی server** | **کد سمت server پیچیده‌تر** | **کد سمت server ساده‌تر** |

> [!info] خواندن جدول
> هر ردیف یک **معامله** است. GraphQL قدرت بیشتری به client می‌دهد و پیچیدگی را به server منتقل می‌کند؛ REST server را ساده نگه می‌دارد و کار composition را به client می‌سپارد.

## هر ردیف در عمل چه یعنی

### تک endpoint در برابر چند endpoint

```text
REST                                    GraphQL
────                                    ───────
GET  /users/1          ─┐               POST /graphql   ─┐
GET  /users/1/orders    ├─ 3 calls       { users { ... } }│─ 1 call
GET  /orders/9/items   ─┘               └── one body, one round-trip
```

### Over-fetching و under-fetching

| مشکل | REST | GraphQL |
| ------- | ---- | ------- |
| **Over-fetching** | `GET /users/1` سی فیلد برمی‌گرداند، شما `name` می‌خواهید | فقط `name` را بخواهید |
| **Under-fetching** | برای `orders` به call دوم نیاز دارید | `orders` را در همان query تودرتو کنید |

### Access control

> [!warning] GraphQL هیچ access control داخلی ندارد
> در REST، **URL + HTTP verb** یک checkpoint طبیعی است (`roles on /admin/*`). در GraphQL **یک URL** وجود دارد (`POST /graphql`) و **یک verb** — پس authorization باید **به ازای هر field / هر resolver** اعمال شود. ببینید [[23 - Accessing a Specific Field]].

> [!tip] Type system
> schemaهای REST (OpenAPI / Swagger) **مستندسازی اختیاری** هستند. یک schema مربوط به GraphQL **الزامی** است — server بدون آن راه نمی‌افتد، و client نمی‌تواند فیلد ناشناخته بفرستد.

> [!danger] مهاجرت از تفکر REST
> یک endpoint REST را **مکانیکاً** به یک فیلد GraphQL پورت نکنید. **گراف داده** را model کنید، سپس بگذارید clientها در آن قدم بزنند — وگرنه تعداد callهای REST را نگه می‌دارید و تنها سود واقعی GraphQL را از دست می‌دهید.

---

**قبلی:** [[01 - What is GraphQL]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - GraphQL Versions]]

#graphql/foundations
