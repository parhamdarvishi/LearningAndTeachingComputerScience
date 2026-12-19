---
title: EF Core در برابر Dapper (قسمت ۱)
lang: fa
dir: rtl
chapter: 87
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
  - dapper
created: 2026-12-19
---

> [!abstract] فصل ۸۷ — Entity Framework
> **EF Core** در برابر **Dapper**، مقایسه روی سه محور. قسمت ۱: **سطح انتزاع**.

# ۸۷ — کدام ORM برای پروژهٔ .NET شما بهتر است؟ — قسمت ۱

## رقبا

> **EF Core** در برابر **Dapper**

## بیایید مقایسه کنیم روی:

- **سطح انتزاع**
- **Performance**
- **ویژگی‌ها**

## ۱. سطح انتزاع

> **EF Core** یک **ORM سطح‌بالاتر** است که بخش زیادی از ساختار database زیرین را انتزاع می‌کند، و به شما اجازه می‌دهد با داده‌تان به‌شکلی **شیءگراتر** کار کنید.

> این می‌تواند آن را **آسان‌تر برای کار** کند، به‌ویژه اگر در databaseها تازه‌کار هستید یا با یک **مدل دادهٔ پیچیده** سر و کار دارید.

```csharp
// EF Core — شما قصد را بیان می‌کنید، EF SQL را تصمیم می‌گیرد
var orders = await _db.Orders
    .Include(o => o.Items)
    .Where(o => o.CustomerId == customerId)
    .ToListAsync(ct);
```

```csharp
// Dapper — شما SQL را می‌نویسید، Dapper نتیجه را map می‌کند
const string sql = """
    SELECT o.Id, o.CreatedAt, i.ProductId, i.Quantity
    FROM Orders o
    JOIN OrderItems i ON i.OrderId = o.Id
    WHERE o.CustomerId = @customerId
    """;

var rows = await connection.QueryAsync<OrderRow>(sql, new { customerId });
```

> از طرف دیگر، **Dapper** یک **ORM سبک‌تر** است که **حداقل انتزاع** را روی database شما فراهم می‌کند.

## مقایسه

| جنبه | EF Core | Dapper |
| ------ | ------- | ------ |
| سطح انتزاع | **بالا** | **حداقلی** |
| زبان query | LINQ | SQL خام |
| کنترل SQL دست شماست | ❌ تولیدشده | ✅ نوشته‌شده توسط شما |
| منحنی یادگیری | برای مدل تندتر، برای query آسان‌تر | برای query آسان، نیازمند مهارت SQL |
| Boilerplate | کم | متوسط (رشته‌های SQL) |
| بهترین برای | مدل‌های پیچیده، CRUD، نوشتن‌ها | ساده، خواندنی-سنگین، مسیرهای hot |

> [!info] ادامه
> **قسمت ۲** پوشش می‌دهد که انتزاع پایین‌تر در عمل چه معنایی دارد و مقایسهٔ **performance**. **قسمت ۳** **ویژگی‌ها** را پوشش می‌دهد.

---

**قبلی:** [[86 - What is EF and ORM]] · **بعدی:** [[88 - EF Core vs Dapper (Part 2)]]

#rest-api/ef-core
