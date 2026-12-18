---
title: Filter و Sort
lang: fa
dir: rtl
chapter: 17
section: قابلیت‌های Query
tags:
  - graphql
  - hotchocolate
  - filtering
  - sorting
created: 2026-11-15
---

> [!abstract] فصل ۱۷ — قابلیت‌های Query
> `[UseFiltering]` و `[UseSorting]` آرگومان‌های عادی را به **ورودی‌های typed `where` / `order`** تبدیل می‌کنند
> — تولید‌شده از model C# شما، ترجمه‌شده به SQL.

# ۱۷ — Filter و Sort

## attributeها (از منبع)

```csharp
[UseProjection]
[UseFiltering]
[UseSorting]
public IQueryable<User> GetUsers([Service] AppDbContext db)
    => db.Users;
```

## schema حالا چه چیزی ارائه می‌دهد

```graphql
query {
  users(
    where: { family: { eq: "Darvishi" }, address: { startsWith: "Teh" } }
    order: { family: ASC }
  ) {
    id
    family
  }
}
```

| Attribute | به فیلد اضافه می‌کند | تولید می‌کند |
| --------- | ----------------- | --------- |
| `[UseFiltering]` | آرگومان `where:` | `StringOperationFilterInput`، `IntOperationFilterInput`، … |
| `[UseSorting]` | آرگومان `order:` | `UserSortInput` به ازای هر فیلد قابل sort |
| `[UseProjection]` | — | **selection set** client را روی `IQueryable` map می‌کند |

## عملگرهایی که می‌گیرید

| type | عملگرها |
| ---- | --------- |
| **String** | `eq` `neq` `contains` `startsWith` `endsWith` `in` `nin` |
| **Number** | `eq` `neq` `gt` `gte` `lt` `lte` `in` `nin` |
| **Boolean** | `eq` `neq` |
| **Logic** | `and` `or` `not` |

```graphql
query {
  users(
    where: {
      or: [
        { family: { eq: "Darvishi" } }
        { address: { contains: "Tehran" } }
      ]
    }
    order: [{ family: ASC }, { id: DESC }]
  ) { id family address }
}
```

## چرا این کارآمد است — SQLی که تولید می‌کند

```csharp
db.Users.Where(u => u.Family == "Darvishi")
        .OrderBy(u => u.Family)
        .Select(u => new { u.Id, u.Family })   // ← thanks to [UseProjection]
```

```sql
SELECT [u].[Id], [u].[Family]
FROM [Users] AS [u]
WHERE [u].[Family] = N'Darvishi'
ORDER BY [u].[Family]
```

> [!info] فیلتر به دیتابیس push می‌شود
> `IQueryable` به Hot Chocolate اجازه می‌دهد filter، sort و projection را **پیش از** اجرای query **ترکیب** کند. هیچ چیزی در حافظه بارگذاری و در C# فیلتر نمی‌شود — مگر اینکه خودتان `.ToList()` صدا بزنید.

> [!warning] برگرداندن `IEnumerable<T>` همه چیز را نابود می‌کند
> ```csharp
> [UseFiltering] [UseSorting] [UseProjection]
> public IEnumerable<User> GetUsers(...)  => db.Users.ToList();  // ❌
> ```
> `.ToList()` **هر سطر** را در حافظه بار می‌کند؛ سپس فیلتر در C# اجرا می‌شود. **`IQueryable<User>`** برگردانید و `ToList()` را بیرون بگذارید.

> [!danger] result setهای بی‌کران
> `where` و `order` **paginate نمی‌کنند**. client می‌تواند در یک query همهٔ ۴ میلیون سطر را درخواست کند. همیشه با **`[UsePaging]`** و یک **حداکثر اندازهٔ صفحه** ترکیب کنید — ببینید [[24 - Checklist and Recap]].

> [!tip] فیلتر در برابر یک فیلد اختصاصی
> فیلترهای **پایدار و معنایی** را به‌شکل آرگومان واقعی model کنید (`userByEmail(email: …)`) و `where:` را برای **کاوش موردی** بگذارید. یک فیلد typed، cacheable و مستند است؛ `where:` به خودی خود یک query language است.

> [!note] بعدی
> تودرتو کردن آن در یک سند query — [[18 - Query in GraphQL]].

---

**قبلی:** [[16 - Mutation]] · **فهرست:** [[00 - Index]] · **بعدی:** [[18 - Query in GraphQL]]

#graphql/query-features
