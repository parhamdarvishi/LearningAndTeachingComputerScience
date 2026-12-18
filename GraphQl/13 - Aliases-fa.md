---
title: Aliasها
lang: fa
dir: rtl
chapter: 13
section: Operationها در عمل
tags:
  - graphql
  - aliases
  - query
created: 2026-11-15
---

> [!abstract] فصل ۱۳ — Operationها در عمل
> یک **alias** یک فیلد را **فقط در پاسخ** تغییرنام می‌دهد. به شما اجازه می‌دهد
> **همان فیلد را دو بار با آرگومان‌های متفاوت** در یک query واحد درخواست کنید.

# ۱۳ — Aliasها

## مسئله

نمی‌توانید این را بنویسید:

```graphql
query {
  user(id: 1) { family }
  user(id: 2) { family }   # ❌ duplicate response key
}
```

هر دو نتیجه روی **همان کلید JSON** یعنی `user` می‌افتادند — و کلیدهای JSON باید یکتا باشند. GraphQL عملیات را رد می‌کند.

## راه‌حل — یک alias

```graphql
query {
  firstUser:  user(id: 1) { family address }
  secondUser: user(id: 2) { family address }
}
```

```json
{
  "data": {
    "firstUser":  { "family": "Darvishi", "address": "Tehran" },
    "secondUser": { "family": "Ahmadi",   "address": "Shiraz" }
  }
}
```

اسکرین‌شات منبع دقیقاً همین است: دو درخواست `users` که با aliasهای **`myUsers`** و **`myUsers2`** از هم متمایزند، هر کدام با همان انتخاب **`family`** / **`address`**.

## Syntax

```graphql
aliasName: fieldName(arguments) { selectionSet }
```

| بخش | قاعده |
| ---- | ---- |
| **alias** | هر نام معتبر GraphQL — **باید یکتا** باشد در selection set |
| **field** | فیلد واقعی schema — در server بدون تغییر |
| **arguments** | آرگومان‌های عادی، به ازای هر alias به‌طور مستقل ارزیابی می‌شوند |

## چه وقت از aliasها استفاده کنیم

| کاربرد | مثال |
| -------- | ------- |
| **همان فیلد، آرگومان‌های متفاوت** | `cheap: products(maxPrice: 10)` و `pricey: products(minPrice: 100)` |
| **کد خوانای سمت client** | `currentUser: me { ... }` |
| **پرهیز از تصادم کلید** | ترکیب فیلدهای تودرتویی که نام مشترک دارند |
| **ادغام نتایج ناهمگون** | `fruit: search(term: "apple")` و `shop: search(term: "grocer")` |

> [!tip] Aliasها فقط یک rename *سمت client* هستند
> server همچنان `user`، `products`، `search` را اجرا می‌کند. هیچ چیزی دربارهٔ schema یا resolverها عوض نمی‌شود — که همچنین یعنی **aliasها هیچ میان‌بری برای caching به شما نمی‌دهند**: aliasهای متفاوت، کلیدهای پاسخ متفاوت‌اند.

> [!warning] Aliasها حذف تکراری نمی‌کنند
> ```graphql
> a: users { id }
> b: users { id }
> ```
> resolver مربوط به `users` را **یک‌بار** اجرا می‌کند (GraphQL انتخاب‌های یکسانِ field+argument را ادغام می‌کند) اما **دو** کلید صادر می‌کند. از aliasها برای «بیشتر بده» به سبک pagination استفاده نکنید — آن به آرگومان‌های صریح نیاز دارد.

> [!danger] Aliasها می‌توانند یک بررسی مجوز را پنهان کنند
> چون resolver *همان* است، یک alias نمی‌تواند authorization را دور بزند — اما **می‌تواند** یک رویکرد یک‌اندازه‌ای را پنهان کند: یک `[UseProjection]` یا filter که روی فیلد `users` اعمال می‌شود روی هر alias آن هم اعمال می‌شود. رفتار به ازای هر alias باید از **آرگومان‌ها** بیاید، نه از نام.

> [!note] بعدی
> قابل‌استفادهٔ مجدد کردن queryها با ورودی‌های typed: [[15 - Variables]].

---

**قبلی:** [[12 - Sample Get Data]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - Fragmentation]]

#graphql/operations
