---
title: Fragmentation
lang: fa
dir: rtl
chapter: 14
section: Operationها در عمل
tags:
  - graphql
  - fragments
  - query
created: 2026-11-15
---

> [!abstract] فصل ۱۴ — Operationها در عمل
> یک **fragment** یک selection set قابل‌استفادهٔ مجدد است. فیلدها را یک‌بار اعلام کنید و
> در queryهای زیاد پخش کنید — server انتخابِ بسط‌یافته را می‌بیند.

# ۱۴ — Fragmentation

## تعریف

یک **fragment** یک **selection set نام‌دار و قابل‌استفادهٔ مجدد** برای یک type مشخص است:

```graphql
fragment UserFields on User {
  id
  family
  address
}
```

و با عملگر **spread** یعنی `...` استفاده می‌شود:

```graphql
query {
  users {
    ...UserFields
  }
}
```

اسکرین‌شات منبع دقیقاً همین الگو را نشان می‌دهد — فهرستی از سندها که **«Fragmentation Sample»** و **«Sample Get Users»** انتخاب `users` → `family` / `address` / `id` را به اشتراک می‌گذارند.

## آناتومی

```text
fragment UserFields on User {    ← ① name ② the TYPE it applies to
  id                             ← the selection set
  family
  address
}

query {
  users {
    ...UserFields                ← ③ spread — "paste the selection here"
  }
}
```

| بخش | معنا |
| ---- | ------- |
| `fragment **Name**` | شناسه‌ای که spread می‌کنید |
| `on **Type**` | typeی که انتخاب برای آن **معتبر است** |
| `...Name` | spread — fragment را inline جایگزین می‌کند |

## چرا fragmentها وجود دارند

| مزیت | توضیح |
| ------- | ----------- |
| **DRY** | همان فهرست فیلد در ۱۰ query → یک‌بار نوشته می‌شود |
| **یکدستی** | فیلد را در یک جا عوض کنید، هر query به‌روز می‌شود |
| **caching سمت client** | cacheهای normalized (Apollo، urql) روی `id` + fragment key می‌کنند |
| **پشتیبانی interface / union** | fragment `on Type` تنها راه انتخاب فیلدهای مخصوص یک type است |

## Fragmentها روی interfaceها و unionها

```graphql
query {
  search(term: "book") {
    ... on Book   { title  isbn }
    ... on Author { name   nationality }
  }
}
```

> [!info] این یک **inline fragment** است
> یک **inline fragment** نام ندارد: `... on Type { ... }`. راه استاندارد درخواست فیلدهایی است که فقط روی **یک** عضو یک union وجود دارند.

## قاعده‌هایی که مردم را زمین می‌زنند

> [!warning] `on Type` باید مطابقت داشته باشد
> ```graphql
> fragment FruitFields on User { name }   # ❌ "Cannot spread fragment on User within Fruit"
> ```
> type مربوط به fragment باید **همان** typeِ فیلدی باشد که در آن spread می‌کنید، یا subtype آن باشد.

> [!danger] Fragmentها هزینهٔ شبکه را کم نمی‌کنند
> یک fragment **در client بسط می‌یابد** (یا توسط server resolve می‌شود) به همان فهرست فیلد. payload روی سیم **یکسان** است با نوشتن فیلدها به‌شکل inline. Fragmentها ابزار **نگهداشت‌پذیری** هستند، نه ابزار کارایی.

> [!tip] fragmentها را بر اساس type نام بگذارید
> `UserFields`، `OrderSummary`، `ProductCard` — هرگز `Fragment1`. در یک سند بزرگ، فهرست fragmentها همان فهرست مطالب است.

> [!note] بعدی
> فرستادن مقدارها به operation به‌جای hard-code کردنشان: [[15 - Variables]].

---

**قبلی:** [[13 - Aliases]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - Variables]]

#graphql/fragments
