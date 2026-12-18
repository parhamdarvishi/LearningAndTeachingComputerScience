---
title: Mutation
lang: fa
dir: rtl
chapter: 16
section: Operationها در عمل
tags:
  - graphql
  - mutation
  - write-operations
created: 2026-11-15
---

> [!abstract] فصل ۱۶ — Operationها در عمل
> یک **mutation** فعل GraphQL برای **تغییر** داده است. یک `query` با
> side-effect است — و طبق spec، فیلدهای سطح بالای آن **یکی پس از دیگری** اجرا می‌شوند.

# ۱۶ — Mutation

## operation (از اسکرین‌شات منبع)

```graphql
mutation {
  addUser(input: { family: "Darvishi", address: "Tehran" }) {
    id
    family
    address
  }
}
```

```json
{
  "data": {
    "addUser": {
      "id": "7",
      "family": "Darvishi",
      "address": "Tehran"
    }
  }
}
```

> [!info] یک mutation **داده هم برمی‌گرداند**
> این بزرگ‌ترین جابه‌جایی ذهنی از REST است: یک `201 Created` خالی **نمی‌گیرید**. **همان انتخاب تعریف‌شده توسط client** را می‌گیرید — object تازه، object به‌روزرسانی‌شده، یا فیلدهایی که برای UI لازم دارید. اسکرین‌شات منبع `addUser` و به‌دنبال آن `{ users { family } }` را در همان سند نشان می‌دهد.

## تفاوت‌ها با `query`

| | `query` | `mutation` |
| --- | ------- | ---------- |
| **Side effectها** | نباید هیچ باشد | انتظار می‌رود |
| **اجرا** | فیلدهای سطح بالا می‌توانند **موازی** اجرا شوند | فیلدهای سطح بالا **سری**، به ترتیب اجرا می‌شوند |
| **Root type** | `Query` | `Mutation` |
| **ایمنی retry** | همیشه امن | **به‌طور پیش‌فرض** idempotent نیست |

> [!warning] سری ≠ atomic
> GraphQL تضمین می‌کند که **فیلدهای سطح بالای mutation به ترتیب اجرا می‌شوند**. به شما transaction **نمی‌دهد**: اگر فیلد دوم شکست بخورد، فیلد اول **قبلاً نوشته شده**. برای همه-یا-هیچ، کل ماجرا را در **یک** فیلد mutation بپیچید که یک تراکنش DB باز می‌کند.

```graphql
mutation {
  createOrder(input: { total: 42 }) { id }   # runs first  → order #7 created
  addItem(input: { orderId: 7, sku: "X" }) { id }
  # ↑ runs second — if THIS fails, order #7 still exists. Not atomic.
}
```

## چند mutation در یک سند

```graphql
mutation AddAndList {
  addUser(input: { family: "Ahmadi", address: "Shiraz" }) { id }
  users { id family }
}
```

> [!tip] زنجیره‌سازی از طریق یک alias
> چون اجرا **سری** است، یک فیلد بعدی می‌تواند اثر فیلد قبلی را ببیند. همین چیزی است که «ساختن، سپس بازخوانی» را در یک round-trip امن می‌کند.

## سمت server

```csharp
public class Mutation
{
    public async Task<User> AddUserAsync(
        AddUserInput input,
        [Service] AppDbContext db,
        CancellationToken ct)
    {
        var user = new User { Family = input.Family, Address = input.Address };
        db.Users.Add(user);
        await db.SaveChangesAsync(ct);
        return user;
    }
}
```

```csharp
builder.Services
    .AddGraphQLServer()
    .AddQueryType<Query>()
    .AddMutationType<Mutation>();     // ← register the root write type
```

> [!danger] authorization خودبه‌خود انجام نمی‌شود
> یک فیلد mutation فقط یک متد است — **هر کس که بتواند به `/graphql` برسد می‌تواند صدایش بزند**. در REST می‌توانستید `POST /users` را با یک قاعدهٔ route محافظت کنید. این‌جا باید **`[Authorize]`** (یا یک policy در سطح field) را روی خود متد mutation اضافه کنید. ببینید [[23 - Accessing a Specific Field]].

> [!note] بعدی
> فیلتر و مرتب‌سازی result set: [[17 - Filter and Sort]].

---

**قبلی:** [[15 - Variables]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - Filter and Sort]]

#graphql/mutation
