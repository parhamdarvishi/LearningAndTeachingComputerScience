---
title: Propertyها، Indexerها و Accessorها
lang: fa
dir: rtl
chapter: 19
section: کلاس‌ها و اعضا
tags:
  - csharp
  - property
  - indexer
  - accessor
created: 2026-11-14
---

> [!abstract] فصل ۱۹ — کلاس‌ها و اعضا
> چهار نوع property، accessorهای `get` / `set`، و syntax **indexer**.

# ۱۹ — Propertyها، Indexerها و Accessorها

## چهار نوع property

| نوع | اعلان |
| ---- | ----------- |
| **Read-Write property** | `public string Name { get; set; }` |
| **Read-Only property** | `public int Id { get; }` یا `=> expression;` |
| **Static property** | `public static int Count { get; private set; }` |
| **Indexer property** | `public T this[int index] { get { ... } set { ... } }` |

> [!info] Indexerها به یک آرایه (یا هر collection) نیاز دارند
> یک indexer *باید* چیزی برای index کردن داشته باشد — یادداشت منبع می‌گوید **«باید آرایه داشته باشی»** — backing store معمولاً یک آرایه یا یک `List<T>` است.

## Syntax — accessorها

```csharp
// Define the property accessors
public <Type> <PropertyName>
{
    get
    {
        return <variable>;
    }
    set
    {
        if (IsValid(value))
            <variable> = value;
    }
}
```

> [!example] یک property اعتبارسنجی‌شده
> ```csharp
> private int _age;
>
> public int Age
> {
>     get { return _age; }
>     set
>     {
>         if (value is >= 0 and <= 150)
>             _age = value;
>     }
> }
> ```
> `value` پارامتر ضمنی `set` است — مقداری که caller انتساب داده.

## فرم‌های کوتاه‌شده

```csharp
public string Name { get; set; }                  // auto-property
public string Code { get; init; } = "";           // init-only
public int Id { get; private set; }               // public read, private write
public string FullName => $"{FirstName} {LastName}";   // expression-bodied, read-only
```

## property فقط‌خواندنی در برابر field

| | `public int Id { get; }` | `public readonly int Id;` |
| --- | ------------------------ | ------------------------- |
| قرارداد عمومی | ✅ property (متدها) | ❌ field |
| قابل انتساب در constructor | ✅ | ✅ |
| با interfaceها کار می‌کند | ✅ | ❌ |
| سازگاری دودویی اگر به property واقعی تغییر کند | ✅ | ❌ |

> [!tip] همیشه property expose کن، نه field عمومی
> یک property *گزینهٔ* افزودن اعتبارسنجی، lazy loading یا logging بعداً را **بدون شکستن callerها** حفظ می‌کند. بخش بعدی را هم ببینید.

## مزیت استفاده از getter و setter

> [!question] چرا فقط از یک field عمومی استفاده نکنیم؟
> - getterها و setterها **encapsulation** رفتار را فراهم می‌کنند. *(ببینید [[09 - Encapsulation]])*
> - getterها و setterها یک **نقطهٔ debug** برای وقتی property در زمان اجرا تغییر می‌کند فراهم می‌کنند — می‌توانید داخل `set` breakpoint بگذارید.
> - getterها و setterها **سطوح دسترسی متفاوت** را مجاز می‌کنند — مثلاً `public get` با `private set`.

```csharp
public int CustomerId { get; private set; }   // everyone reads, only the class writes
```

> [!info] مرتبط
> - مرور اعضای کلاس: [[12 - Class Members and Properties]]
> - اعضای expression-bodied: [[20 - Expression-Bodied Members and const]]
> - اعضای `required` / `init`: [[13 - Interfaces and Required Members]]

---

**قبلی:** [[18 - Static Constructors]] · **بعدی:** [[20 - Expression-Bodied Members and const]]

#csharp/property
