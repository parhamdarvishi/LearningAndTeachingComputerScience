---
title: Genericها و Collectionهای آرایه‌ای
lang: fa
dir: rtl
chapter: 26
section: Collectionها
tags:
  - csharp
  - generics
  - array
  - arraylist
created: 2026-11-14
---

> [!abstract] فصل ۲۶ — Collectionها
> **Genericها** چیست، به‌علاوهٔ نخستین collectionها: **`Array`** و **`ArrayList`**.

# ۲۶ — Genericها و Collectionهای آرایه‌ای

## Generic

> [!quote] تعریف
> **_Generic_** یعنی **مختص به یک نوع دادهٔ خاص نیست**. کلاسی است که به کاربر اجازه می‌دهد **کلاس‌ها و متدها را با یک placeholder تعریف کند**. Genericها به **نسخهٔ 2.0** زبان C# اضافه شدند. ایدهٔ اصلی این است که به یک **نوع** (`int`، `string`، …) اجازه دهیم **پارامتر** متدها، کلاس‌ها و interfaceها باشد.

```csharp
public class Box<T>                       // T is the placeholder
{
    public T? Value { get; set; }
}

var numbers = new Box<int> { Value = 5 };
var names   = new Box<string> { Value = "Frodo" };
```

| مزیت | چرا |
| ------- | --- |
| **Type safety** | خطاها در زمان compile، نه در castهای زمان اجرا |
| **بدون boxing** | value typeها value type می‌مانند |
| **قابلیت استفادهٔ مجدد** | یک تعریف، بسیاری نوع بسته |
| **Performance** | بدون cast، بدون تخصیص به ازای هر عنصر |

## Array

> [!quote] تعریف
> یک آرایه یک **collection ثابت‌اندازه** از عناصر **هم‌نوع** است. آرایه‌ها وقتی مفیدند که به یک **collection ثابت‌اندازه** نیاز دارید و **اندازه را از قبل می‌دانید**.

```csharp
int[]  numbers = { 3, 1, 2 };
string[] names = new string[5];
```

### متدهای `Array`

| متد | توضیح |
| ------ | ----------- |
| **`CopyTo()`** | عناصر آرایه را به آرایهٔ دیگر کپی می‌کند، با شروع از index مشخص. |
| **`IndexOf()`** | index **نخستین ظهور** مقدار مشخص را برمی‌گرداند. |
| **`Reverse()`** | ترتیب عناصر را برعکس می‌کند. |
| **`Sort()`** | عناصر را مرتب می‌کند. |
| **`Clone()`** | یک **آرایهٔ جدید** با همان عناصر اصلی می‌سازد (کپی **سطحی**). |
| **`BinarySearch()`** | با الگوریتم **جستجوی دودویی** مقدار مشخص را می‌جوید (آرایه باید مرتب باشد). |

> [!tip] نکتهٔ مثبت
> یک **بلوک حافظهٔ ثابت‌اندازه و پیوسته** → **دسترسی خیلی سریع به عنصر** (`O(1)` با index) و locality فوق‌العادهٔ cache.

> [!warning] هزینه
> اندازه در زمان ساخت ثابت است؛ بزرگ‌تر کردنش یعنی تخصیص یک آرایهٔ **جدید** و کپی. دقیقاً به همین دلیل `List<T>` وجود دارد.

## ArrayList

> [!quote] تعریف
> یک **`ArrayList`** یک collection **با اندازهٔ پویا** از objectهای **هر نوعی** است. وقتی مفید است که به collectionی نیاز دارید که می‌تواند **رشد یا کوچک شود**.

> [!tip] نکتهٔ مثبت
> آرایهٔ قابل تغییر اندازه که عناصر **هر نوعی** را نگه می‌دارد.

```csharp
var list = new ArrayList();
list.Add(1);              // boxing
list.Add("text");         // mixed types — no type safety
int n = (int)list[0];     // cast required
```

| | `Array` | `ArrayList` | `List<T>` |
| --- | ------- | ----------- | --------- |
| اندازه | ثابت | **پویا** | **پویا** |
| Type safety | ✅ هم‌نوع | ❌ `object` | ✅ `T` |
| Boxing | ❌ | ✅ (value typeها) | ❌ |
| سرعت | سریع‌ترین | کند | سریع |
| انتخاب مدرن | برای دادهٔ ثابت | ❌ legacy | ✅ **ترجیح‌داده‌شده** |

> [!danger] `List<T>` را بر `ArrayList` ترجیح بده
> `ArrayList` یادگار .NET 1.x است. هر نوشتن box می‌کند، هر خواندن cast، و هیچ‌چیز type-check نمی‌شود. ببینید [[27 - Linked, Queue, Stack and Set Collections#List&lt;T&gt;]].

---

**قبلی:** [[25 - Collections Overview]] · **بعدی:** [[27 - Linked, Queue, Stack and Set Collections]]

#csharp/collections
