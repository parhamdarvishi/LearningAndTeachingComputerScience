---
title: Interfaceها و Required Memberها
lang: fa
dir: rtl
chapter: 13
section: کلاس‌ها و اعضا
tags:
  - csharp
  - interfaces
  - required
  - init
created: 2026-11-14
---

> [!abstract] فصل ۱۳ — کلاس‌ها و اعضا
> **Interfaceها** به‌عنوان یک قرارداد، modifier **`required`** در C# 11، و accessor **`init`**.

# ۱۳ — Interfaceها و Required Memberها

## Interface

> [!quote] تعریف
> **Interfaceها بیشتر شبیه یک راهنما (guideline) برای کلاس‌هایی هستند که آن را پیاده‌سازی می‌کنند.**

### ویژگی‌های اصلی interfaceها در C#

- **Interfaceها نمی‌توانند بدنهٔ متد داشته باشند؛ فقط می‌توانند امضای متد را داشته باشند.**
- **Interfaceها می‌توانند متد، property، event و indexer داشته باشند.**
- **یک interface نمی‌تواند sample شود** — هیچ objectی از یک interface نمی‌توان ساخت.
- **یک کلاس می‌تواند چندین interface را extend کند.**

```csharp
public interface IRepository<T>
{
    T GetById(int id);
    void Add(T entity);
    void Remove(int id);
}

public class CustomerRepository : IRepository<Customer>   // can also add ; ISearchable, ...
{
    public Customer GetById(int id) => /* ... */;
    public void Add(Customer entity) => /* ... */;
    public void Remove(int id) => /* ... */;
}
```

> [!info] از C# 8 به بعد
> interfaceها می‌توانند **پیاده‌سازی‌های پیش‌فرض** اعضا و (در C# 11) اعضای **static abstract** را هم اعلام کنند — اما شکل فقط-امضای بالا همچنان کاربرد روزمره است.

## Required memberها (C# 11)

> [!info] `required` چه می‌کند
> C# 11 modifier **`required`** را معرفی می‌کند. اگر آن را روی یک property یا field استفاده کنید، **کامپایلر تضمین می‌کند** که هنگام ساختن object، آن property یا field را مقدار بدهید. نیازمند هدف‌گیری **.NET 7 یا بالاتر** است.

```csharp
public class Customer
{
    public required string FirstName { get; set; }
    public required string LastName  { get; set; }
    public required string Email     { get; set; }
}

// compiles
var c = new Customer { FirstName = "Frodo", LastName = "Baggins", Email = "f@shire.me" };

// error CS9035: required member 'Customer.Email' must be set
var bad = new Customer { FirstName = "Frodo", LastName = "Baggins" };
```

> [!warning] `required` همان `non-null` نیست
> توجه کن که هر سه property رشته‌ای **nullable** هستند. required بودن یک property یا field **یعنی نمی‌تواند `null` باشد** نیست — فقط یعنی باید **صریحاً مقدار داده شود** (حتی اگر آن مقدار صریح `null` باشد).

## Accessor `init` (C# 9)

> [!quote] تعریف
> accessor **`init`** در C# 9.0 به propertyها اجازه می‌دهد **فقط در زمان initialization شیء** مقدار بگیرند، و با جلوگیری از تغییر پس از ساخت شیء، immutability را تقویت می‌کند. راهی فشرده‌تر برای ساختن **objectهای immutable** ارائه می‌دهد.

```csharp
public class Customer
{
    public string FirstName { get; init; } = "";
    public string LastName  { get; init; } = "";
}

var c = new Customer { FirstName = "Frodo", LastName = "Baggins" };

c.FirstName = "Sam";   // ❌ compile error — init-only
```

| Modifier | چه وقت می‌توان مقدار داد |
| -------- | ------------------ |
| `set` | هر زمان (اگر قابل مشاهده باشد) |
| `private set` | فقط درون کلاس |
| `init` | فقط در زمان initialization / constructor |
| `required init` | باید در initialization مقدار داده شود، سپس ثابت می‌ماند |

> [!tip] `required` + `init`
> رایج‌ترین الگوی مدرن `required init` است — caller **باید** مقدار بدهد، و بعد immutable می‌شود. ببینید [[33 - Immutable Types]] و [[32 - Tuples and Records]].

---

**قبلی:** [[12 - Class Members and Properties]] · **بعدی:** [[14 - Access Modifiers]]

#csharp/interfaces
