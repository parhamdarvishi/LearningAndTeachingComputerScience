---
title: Query در GraphQL
lang: fa
dir: rtl
chapter: 18
section: قابلیت‌های Query
tags:
  - graphql
  - query
  - filtering
  - sorting
created: 2026-11-15
---

> [!abstract] فصل ۱۸ — قابلیت‌های Query
> جمع‌بندی: یک سند واحد که **انتخاب**، **فیلتر**، **مرتب‌سازی** و **صفحه‌بندی** را
> ترکیب می‌کند — شکلی که تقریباً هر صفحهٔ واقعی لازم دارد.

# ۱۸ — Query در GraphQL

## یک سند واقع‌گرایانه

```graphql
query UserList(
  $where: UserFilterInput
  $order: [UserSortInput!]
  $first: Int
) {
  users(
    where: $where
    order: $order
    first: $first
  ) {
    nodes {
      id
      family
      address
    }
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
```

```json
{
  "where": { "address": { "contains": "Tehran" } },
  "order": [{ "family": "ASC" }],
  "first": 20
}
```

## هر clause چه چیزی اضافه می‌کند

| Clause | از کجا می‌آید | کار |
| ------ | ---------- | --- |
| `where: $where` | `[UseFiltering]` | محدود کردن **سطرها** |
| `order: $order` | `[UseSorting]` | ترتیب **سطرها** |
| `first: $first` | `[UsePaging]` | محدود کردن **صفحه** |
| `nodes { … }` | نوع برگشتی C# | **selection set** |
| `totalCount` | wrapper صفحه‌بندی | کل سطرهای منطبق |
| `pageInfo` | wrapper صفحه‌بندی | ناوبری cursor |

## pipeline، سرتاسری

```text
client query
     │
     ├── where      ──►  SQL  WHERE
     ├── order      ──►  SQL  ORDER BY
     ├── first/cursor ─► SQL  TOP / OFFSET-FETCH
     └── selection  ──►  SQL  SELECT   (only the requested columns)
                              │
                              ▼
                        one database round-trip
```

> [!info] تمام نکتهٔ `[UseProjection]`
> **selection set** لیست `SELECT` را تعیین می‌کند. `{ family }` بخواهید و دیتابیس **یک ستون** برمی‌گرداند — نه یازده ستون. این همان «دقیقاً چیزی که لازم داری» GraphQL است که در سطح SQL واقعی می‌شود.

## Query type در برابر Query document

| مفهوم | چیست | کجا |
| ------- | ---------- | ----- |
| **Query type** | root type در schema که فیلدها را نگه می‌دارد | server، کلاس `Query` |
| **Query document** | یک operation که client می‌فرستد | client، یک فایل `.graphql` |
| **Query field** | یک فیلد روی root type (`users`) | schema |

> [!tip] operationها و variableهایتان را نام‌گذاری کنید
> `query UserList($where: …)` بهتر از `query { … }` ناشناس است: در logها، metricها و درخت سند IDE ظاهر می‌شود. یک query ناشناس در production غیرقابل‌ردیابی است.

> [!warning] `first` بدون `after` صفحه‌بندی نیست
> گرفتن ۲۰ تای اول و هرگز دنبال نکردن `endCursor` فقط یک حد سخت است. صفحه‌بندی یعنی client **cursor را طی می‌کند** تا `hasNextPage` برابر `false` شود.

> [!danger] حملات complexity
> هر سطح تودرتو کار را چند برابر می‌کند:
> ```graphql
> query {
>   users { orders { items { product { orders { items { product { id } } } } } } }
> }
> ```
> این یک **denial-of-service از روی طراحی** است. یک **حداکثر depth** و یک **حداکثر complexity** روی server تعیین کنید — Hot Chocolate از هر دو پشتیبانی می‌کند.

> [!note] بعدی
> Grouping — تنها قابلیتی که کد اضافه لازم دارد: [[19 - Concatenate and Group By]].

---

**قبلی:** [[17 - Filter and Sort]] · **فهرست:** [[00 - Index]] · **بعدی:** [[19 - Concatenate and Group By]]

#graphql/query-features
