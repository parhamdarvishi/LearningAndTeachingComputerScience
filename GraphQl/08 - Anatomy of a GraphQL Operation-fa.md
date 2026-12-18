---
title: آناتومی یک GraphQL Operation
lang: fa
dir: rtl
chapter: 8
section: Operationها
tags:
  - graphql
  - operations
  - query
created: 2026-11-15
---

> [!abstract] فصل ۰۸ — Operationها
> سفر با یک **operation** گراف‌کیو‌الی که از client فرستاده می‌شود شروع می‌شود — یک string که
> **selection set فیلدها**یی را که client لازم دارد تعریف می‌کند.

# ۰۸ — آناتومی یک GraphQL Operation

## تعریف

> یک **operation** در GraphQL **«یک string است که مجموعهٔ فیلدهایی را که [client] لازم دارد تعریف می‌کند»**.

وقتی این operation را می‌نویسیم، از **schema به‌عنوان راهنمای مرجع** خود استفاده می‌کنیم برای:
- **چه typeها و fieldهایی** در دسترس داریم، و
- **چطور با هم رابطه دارند**.

> [!info] schema همان autocomplete است
> یک client هرگز نام فیلدها را از خودش نمی‌سازد. هر نامی در operation باید در schema وجود داشته باشد — همین چیزی است که کل ماجرا را **قبل از فرستاده شدن درخواست قابل type-check** می‌کند.

## operation از منبع

```graphql
query GetMostPopularFruit {
  mostPopularFruit {
    name
    hasEdibleSeeds
    soldBy {
      name
    }
  }
}
```

## کالبدشکافی

```text
query GetMostPopularFruit {
│     │
│     └── operation NAME — optional, but essential in documents with >1 operation
└──────── operation TYPE — query | mutation | subscription

  mostPopularFruit {      ← root field (defined on the Query type)
    name                  ← scalar field → leaf
    hasEdibleSeeds        ← scalar field → leaf
    soldBy {              ← object field → nested selection set REQUIRED
      name                ← scalar field → leaf
    }
  }
}
```

| بخش | قاعده |
| ---- | ---- |
| **operation type** | `query`، `mutation` یا `subscription` |
| **operation name** | برای یک operation تنها اختیاری، برای سند چند-operation **الزامی** |
| **selection set** | هر فیلد **object/union/interface** **باید** `{ ... }` داشته باشد |
| **leaf fieldها** | scalarها، enumها و `ID` **بدون** آکولاد هستند |
| **aliasها** | rename اختیاری به ازای هر field — ببینید [[13 - Aliases]] |
| **variableها** | `$id: ID!` که توسط operation اعلام می‌شود — ببینید [[15 - Variables]] |

> [!warning] خطای کلاسیک
> ```graphql
> query { mostPopularFruit }        # ❌ "Field must have a selection of subfields"
> query { mostPopularFruit { name } }  # ✅
> ```
> scalarها برگ هستند؛ objectها **هرگز** برگ نیستند. اگر type یک object است، GraphQL اصرار دارد بگویید **کدام فیلدهایش** را می‌خواهید.

> [!tip] پاسخ آینهٔ operation است
> ```json
> { "data": { "mostPopularFruit": { "name": "Banana",
>                                  "hasEdibleSeeds": false,
>                                  "soldBy": { "name": "Green Grocer" } } } }
> ```
> درخت پاسخ **همان شکل** selection set است، پیچیده در `data`. همین تقارن دلیل آن است که GraphQL به لایهٔ mapping سمت client نیاز ندارد.

> [!note] بعدی
> حالا سمت server: کدام **framework مربوط به .NET** واقعاً همهٔ این‌ها را پیاده می‌کند — [[09 - Dotnet GraphQL Frameworks]].

---

**قبلی:** [[07 - Lists and Non-Null Types]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Dotnet GraphQL Frameworks]]

#graphql/operations
