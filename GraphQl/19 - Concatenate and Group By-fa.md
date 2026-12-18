---
title: Concatenate و Group By
lang: fa
dir: rtl
chapter: 19
section: قابلیت‌های Query
tags:
  - graphql
  - hotchocolate
  - grouping
  - concat
created: 2026-11-15
---

> [!abstract] فصل ۱۹ — قابلیت‌های Query
> دو چیز که GraphQL **رایگان به شما نمی‌دهد**: **string concatenation** و
> **`GROUP BY`**. هر دو به یک فیلد صریح — یا یک resolver صریح — نیاز دارند.

# ۱۹ — Concatenate و Group By

## ① Concatenate

> [!quote] از منبع (ترجمه‌شده از فارسی)
> اگر به یک **concatenation** نیاز دارید، باید آن را در **backend** به‌شکل یک **فیلد تازه** تولید کنید.

به بیان دیگر: GraphQL **هیچ عملگر `CONCAT()`** در query language ندارد. client نمی‌تواند بگوید *«`family + ', ' + address` را بده»*. این ترکیب باید **در schema** وجود داشته باشد.

### ممکن نیست

```graphql
query {
  users {
    fullName: family + " " + address   # ❌ no string operators in GraphQL
  }
}
```

### ممکن است — یک فیلد تازه

**گزینهٔ A — یک property محاسبه‌شده روی model (annotation-based):**

```csharp
public class User
{
    public string Family  { get; set; } = default!;
    public string Address { get; set; } = default!;

    public string FullName => $"{Family} — {Address}";   // becomes a GraphQL field
}
```

```graphql
query {
  users {
    fullName          # ✅ resolved from the C# property
  }
}
```

**گزینهٔ B — یک فیلد صریح با `[GraphQLName]`:**

```csharp
[GraphQLName("displayName")]
public string GetDisplayName()
    => $"{Family}, {Address}";
```

**گزینهٔ C — یک فیلد فقط وقتی client واقعاً بخواهد (سمت client):**

```graphql
query {
  users {
    family
    address
  }
}
```
…سپس در UI الحاق کنید. ارزان‌ترین گزینه وقتی UI از قبل هر دو بخش را دارد.

| رویکرد | کار کجا انجام می‌شود | خوب برای |
| -------- | ---------------------- | -------- |
| **property محاسبه‌شدهٔ C#** | server | مقداری که *ذاتی* entity است |
| **متد `[GraphQLName]`** | server | مقداری با نام پایدار و مستند |
| **سمت client** | client | قالب‌بندی صرفاً presentation |

## ② Group By

> [!quote] از منبع (نمونهٔ Group By)
> `[UseProjection] [UseFiltering] [UseSorting]` روی متدی که کاربران را بر اساس سن گروه‌بندی و به `GroupedUser` پروجکت می‌کند.

```csharp
[UseProjection]
[UseFiltering]
[UseSorting]
public IEnumerable<GroupedUser> GetUsersGroupedByAge(
    [Service] ApplicationDbContext context)
{
    var users = context.Set<User>().ToList();

    return users
        .GroupBy(u => u.Age)
        .Select(g => new GroupedUser
        {
            Age   = g.Key,
            Users = g.ToList()
        });
}
```

```graphql
query {
  usersGroupedByAge {
    age
    users {
      id
      family
    }
  }
}
```

```json
{
  "data": {
    "usersGroupedByAge": [
      { "age": 30, "users": [ { "id": "1", "family": "Darvishi" } ] },
      { "age": 41, "users": [ { "id": "2", "family": "Ahmadi" } ] }
    ]
  }
}
```

> [!info] چرا هیچ آرگومان `groupBy:` وجود ندارد
> GraphQL **هیچ `GROUP BY` درجه‌یکی ندارد**. `[UseFiltering]` / `[UseSorting]` روی یک `IQueryable` ترکیب `WHERE` / `ORDER BY` می‌سازند — اما grouping **شکل** نتیجه را عوض می‌کند، پس باید یک **فیلد صریح** با نوع برگشتی صریح باشد.

> [!warning] `.ToList()` پیش از grouping = grouping در حافظه
> نمونه **اول** `.ToList()` را صدا می‌زند، پس grouping در **C#** اجرا می‌شود و هر سطر کاربر از دیتابیس کشیده می‌شود. برای یک دیتاست واقعی، در SQL گروه‌بندی کنید:
> ```csharp
> context.Users
>        .GroupBy(u => u.Age)
>        .Select(g => new GroupedUser { Age = g.Key, Users = g.ToList() })
>        .ToListAsync(ct);
> ```
> — اما آن‌گاه `[UseSorting]` / `[UseFiltering]` را دیگر نمی‌توان به‌طور خودکار push کرد.

> [!danger] listهای تودرتو payload را منفجر می‌کنند
> برگرداندن `Users` **درون** هر گروه داده را تکراری می‌کند (هر کاربر یک‌بار ظاهر می‌شود — اما هم گروه و هم object کاربر serialize می‌شوند). برای گروه‌های بزرگ، **count** را برگردانید و اعضا را با یک فیلد صفحه‌بندی‌شده بگیرید.

> [!tip] یک فیلد هدفمند را ترجیح دهید
> `usersGroupedByAge` یک **گزارش** است، نه یک API همه‌منظوره. نامش را مثل گزارشی که هست بگذارید (`ageDistribution`، `userCountByAge`)، و فیلد عمومی `users` را تمیز نگه دارید.

> [!note] بعدی
> هر چیز دربارهٔ **type system** در یک جا: [[20 - Types in GraphQL]].

---

**قبلی:** [[18 - Query in GraphQL]] · **فهرست:** [[00 - Index]] · **بعدی:** [[20 - Types in GraphQL]]

#graphql/query-features
