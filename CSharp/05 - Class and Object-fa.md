---
title: کلاس و Object
lang: fa
dir: rtl
chapter: 5
section: تحلیل شی‌گرا
tags:
  - csharp
  - oop
  - class
  - object
created: 2026-11-14
---

> [!abstract] فصل ۰۵ — تحلیل شی‌گرا
> قلب OOP: یک **کلاس** قالب است، یک **object** یک نمونه (instance) است — و objectها **نوع مرجع (reference type)** هستند.

# ۰۵ — کلاس و Object

> [!quote] تعریف یک‌جمله‌ای
> یک **کلاس** قالبی برای objectهاست، و یک **object** یک **نمونه (instance)** از یک کلاس است.

یک object یک **نمونه** از یک کلاس است — به بیان دیگر، یک object یک **پیاده‌سازی** از یک کلاس است.

> [!info] واژگانی که همین معنا را دارند
> `Object` = `instance` = `sample` — سه واژه که دقیقاً یک معنا دارند. نگذارید گیجتان کنند: آن‌ها یک مفهوم را نام می‌برند.

## تصویر blueprint

```text
        Person  (class = template)
   ┌──────────────────────────────┐
   │ attributes:  Name, Age,      │
   │              Gender,         │
   │              Occupation      │
   │ functionality: Walk(), Eat(),│
   │              Sleep(), Work() │
   └──────────────────────────────┘
              ▲  ▲  ▲
     ┌────────┘  │  └────────┐
   Jack          Kate        Carl      (objects = instances)
```

| مفهوم | معنا |
| ------- | ------- |
| **Class** | تعریف: کدام **داده** (attributeها) و کدام **رفتار** (متدها) وجود دارد. |
| **Object** | یک مقدار عینی که از آن تعریف ساخته شده و در حافظه زندگی می‌کند. |
| **Instance** | همان object — «یک نمونه از `Person`». |

## از کلاس به object در C#

```csharp
public class Customer
{
    public int CustomerId { get; set; }
    public string EmailAddress { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }

    public bool Validate()
    {
        return !string.IsNullOrWhiteSpace(FirstName)
            && !string.IsNullOrWhiteSpace(LastName);
    }
}

// object creation (instantiation)
var customer = new Customer();          // ← the "class" becomes an "object" here
customer.FirstName = "Frodo";

customer.Validate();
```

| گام | کد | معنا |
| ---- | ---- | ------- |
| اعلام قالب | `public class Customer { ... }` | حافظه برای *نوع* |
| نمونه‌سازی | `new Customer()` | حافظه برای *object*، روی **heap** تخصیص می‌یابد |
| نگه‌داشتن reference | `var customer = ...` | متغیر یک **آدرس** نگه می‌دارد، نه object را |
| استفاده | `customer.FirstName = "Frodo";` | reference را دنبال می‌کنی تا به object برسی |

## Objectها reference type هستند

> [!danger] تلهٔ کلاسیک مصاحبه
> ```csharp
> int i1;
> var c1 = new Customer();
> c1.FirstName = "Bilbo";
>
> int i2 = i1;
> var c2 = c1;              // ← copies the REFERENCE, not the object
>
> i2 = 2;                   // value copy: i1 is untouched
> c2.FirstName = "Frodo";   // same object as c1!
>
> // What is i1?    → 0      (default int, unchanged)
> // What is c1.FirstName?  → "Frodo"  (both names point to one object)
> ```
> - **Value typeها** (`int`، `double`، `bool`، `struct`، `enum`) **مقدار** را کپی می‌کنند.
> - **Reference typeها** (`class`، `array`، `string`، `record class`) **reference** را کپی می‌کنند — دو متغیر، یک object.

> [!tip] مدل ذهنی
> یک value type یک **جعبه با مقدار داخل آن** است. یک reference type یک **یادداشت با آدرس روی آن** است — یادداشت را کپی کن و هر دو یادداشت به همان خانه می‌رسند.

## کلاس در برابر object — مقایسهٔ سریع

| | Class | Object |
| --- | ----- | ------ |
| ماهیت | تعریف / قالب | مقدار عینی |
| چه وقت وجود دارد | زمان compile (به‌عنوان یک نوع) | زمان اجرا (`new`) |
| حافظه | metadata نوع | Heap |
| تعداد | یک | بسیار |
| مثال | `Customer` | متغیر `customer` |

بعدی: چطور objectها به هم مربوط می‌شوند → [[06 - Object Relationships]].

---

**قبلی:** [[04 - How to Develop OOP Applications]] · **بعدی:** [[06 - Object Relationships]]

#csharp/oop/class
