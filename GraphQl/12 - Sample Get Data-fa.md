---
title: نمونهٔ Get Data
lang: fa
dir: rtl
chapter: 12
section: Operationها در عمل
tags:
  - graphql
  - hotchocolate
  - query
  - banana-cake-pop
created: 2026-11-15
---

> [!abstract] فصل ۱۲ — Operationها در عمل
> اولین درخواست در **Banana Cake Pop**: یک query، یک پاسخ — و
> **شکل JSON همان شکل selection set است**.

# ۱۲ — نمونهٔ Get Data

## operation (از اسکرین‌شات منبع)

```graphql
query {
  users {
    id
    family
    address
  }
}
```

## پاسخ

```json
{
  "data": {
    "users": [
      {
        "id": "1",
        "family": "Darvishi",
        "address": "Tehran"
      },
      {
        "id": "2",
        "family": "Ahmadi",
        "address": "Shiraz"
      }
    ]
  }
}
```

> [!example] UI مربوط به Banana Cake Pop، توصیف‌شده
> `[data]` · `[users]` · `[family]` — اسکرین‌شات منبع پنل‌های **Document**، **Variables**، **HTTP Headers** و **Response** را نشان می‌دهد، به‌همراه **زمان سپری‌شده** در milliseconds (`49 ms`). هر چه در درخت پاسخ می‌بینید آینهٔ مستقیم چیزی است که انتخاب کرده‌اید.

## سمت server که این را ممکن می‌کند

```csharp
public class Query
{
    public IEnumerable<User> GetUsers([Service] AppDbContext db)
        => db.Users.ToList();
}

public class User
{
    public int Id { get; set; }
    public string Family { get; set; } = default!;
    public string Address { get; set; } = default!;
}
```

## client چه چیزی را کنترل می‌کند — و چه چیزی را نه

| client تصمیم می‌گیرد | server تصمیم می‌گیرد |
| -------------- | -------------- |
| **کدام فیلدها** ظاهر شوند | فیلدها **چه** نامی دارند |
| **کدام ترتیب** ظاهر شوند | **نوع** آن فیلدها |
| چقدر **تودرتو** شوند | مقدارها **چطور** تولید می‌شوند |

```graphql
query { users { family } }          # → [{ "family": "Darvishi" }, …]
query { users { id address } }      # → [{ "id": "1", "address": "Tehran" }, …]
```

> [!tip] وعدهٔ «دقیقاً آنچه لازم داری» در یک صفحه
> هر دو query بالا به **همان** فیلد `users` می‌زنند. هیچ پارامتر `?fields=`، هیچ `?include=`، هیچ DTO پاسخی به ازای هر view — **selection set** همان projection است.

> [!warning] `data` در برابر `errors`
> یک پاسخ موفق همیشه کلید **`data`** دارد. اگر چیزی شکست بخورد، ممکن است **هم** `data` (ناقص، با `null`ها) و هم `errors` (یک لیست) بگیرید. همیشه `errors` را بررسی کنید — یک `200 OK` یعنی query موفق بوده **نیست**. ببینید [[24 - Checklist and Recap]].

> [!info] نکتهٔ نام‌گذاری
> قرارداد GraphQL **`camelCase`** برای فیلدهاست حتی وقتی property در C# **`PascalCase`** است. Hot Chocolate خودکار تبدیل می‌کند — `Family` در C# به `family` در schema تبدیل می‌شود.

> [!note] بعدی
> باریک کردن result set: [[13 - Aliases]].

---

**قبلی:** [[11 - Build a GraphQL Server Type]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - Aliases]]

#graphql/operations
