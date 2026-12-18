---
title: اعضای کلاس و Propertyها
lang: fa
dir: rtl
chapter: 12
section: کلاس‌ها و اعضا
tags:
  - csharp
  - class-members
  - property
created: 2026-11-14
---

> [!abstract] فصل ۱۲ — کلاس‌ها و اعضا
> فهرست کامل آنچه یک کلاس می‌تواند داشته باشد: **fieldها**، **متدها** — و اعضایی که C# را بیانگر می‌کنند.

# ۱۲ — اعضای کلاس و Propertyها

## Fieldها — نگه‌داری داده

fieldها **state** یک object را نگه می‌دارند.

| نوع field | رفتار |
| ---------- | --------- |
| **Constant** | داده **هرگز تغییر نمی‌کند**. |
| **Read-only** | داده **پس از نمونه‌سازی کلاس نمی‌تواند تغییر کند**. |
| **Event** | field به یک یا چند متد ارجاع می‌دهد که می‌خواهید وقتی *چیزی رخ می‌دهد* اجرا شوند — کلیک روی یک دکمه، یا درخواست از کدی دیگر. |

## متدها — اجرای دستورها

| نوع متد | رفتار |
| ----------- | --------- |
| **Constructor** | هنگام ساختن object اجرا می‌شود؛ object را مقداردهی اولیه می‌کند. |
| **Property** | دستورهای `get` / `set` وقتی **داده را می‌گیرید یا می‌گذارید** اجرا می‌شوند. داده معمولاً در یک field ذخیره می‌شود اما می‌تواند بیرونی یا **در زمان اجرا محاسبه‌شده** باشد. Propertyها **راه ترجیحی encapsulation fieldها** هستند — مگر اینکه آدرس حافظهٔ field باید expose شود. |
| **Indexer** | دستورها وقتی با **syntax آرایه‌مانند `[]`** داده را می‌گیرید یا می‌گذارید اجرا می‌شوند. |
| **Operator** | دستورها وقتی از اپراتوری مثل `+` یا `/` روی عملوندهای نوع شما استفاده می‌کنید اجرا می‌شوند. |

```csharp
public class Basket
{
    private readonly List<string> _items = new();     // field

    public const int MaxItems = 50;                   // constant field
    public int Count => _items.Count;                 // property (calculated)

    public string this[int index] => _items[index];   // indexer

    public static Basket operator +(Basket a, Basket b) // operator
        => new Basket().AddRange(a._items).AddRange(b._items);
}
```

> [!warning] Constructor در جدول منبع
> ردیف منبع برای *Constructor* به‌اشتباه توضیح یک *Event* را تکرار کرده. معنای درست: **constructor هنگام ساختن یک نمونه اجرا می‌شود** (ببینید [[17 - Constructors]]).

## Property

> [!quote] تعریف
> یک property به‌سادگی **یک متد (یا جفتی از متدها)** است که وقتی می‌خواهید مقداری را بگیرید یا بگذارید، **مثل یک field عمل می‌کند و به نظر می‌رسد** — و این‌طور **syntax را ساده می‌کند**.

```csharp
// look and feel of a field...
customer.FirstName = "Frodo";

// ...but really a pair of methods
private string _firstName;
public string FirstName
{
    get { return _firstName; }
    set { _firstName = value?.Trim(); }
}
```

> [!tip] Auto-propertyها
> وقتی منطق اضافه‌ای نیست، کامپایلر field خصوصی را برایتان می‌نویسد:
> ```csharp
> public string FirstName { get; set; }
> public int CustomerId { get; init; }        // set only in the initializer
> public string Code { get; private set; }    // read from outside, write inside
> ```

جزئیات کامل دربارهٔ accessorها، propertyهای static و indexerها در [[19 - Properties, Indexers and Accessors]] است.

---

**قبلی:** [[11 - Inheritance and Polymorphism]] · **بعدی:** [[13 - Interfaces and Required Members]]

#csharp/members
