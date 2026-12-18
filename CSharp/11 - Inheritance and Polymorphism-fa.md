---
title: Inheritance و Polymorphism
lang: fa
dir: rtl
chapter: 11
section: چهار ستون OOP
tags:
  - csharp
  - oop
  - inheritance
  - polymorphism
created: 2026-11-14
---

> [!abstract] فصل ۱۱ — چهار ستون OOP
> **Inheritance** کد را از طریق یک کلاس پایه دوباره استفاده می‌کند؛ **polymorphism** به کلاس مشتق اجازه می‌دهد رفتاری که ارث برده را تغییر دهد.

# ۱۱ — Inheritance و Polymorphism

## Inheritance

> [!quote] به نقل از مرجع
> Inheritance دربارهٔ **استفادهٔ مجدد از کد** با مشتق‌شدن یک **زیرکلاس** از یک کلاس **پایه** (super) است. همهٔ کارکرد کلاس پایه توسط کلاس مشتق **ارث برده می‌شود** و در آن در دسترس می‌شود.

> [!example] `Exception` → `SqlException`
> کلاس پایهٔ `Exception` اعضایی دارد که برای همهٔ exceptionها یکسان پیاده‌سازی شده‌اند. کلاس مشتق `SqlException` آن اعضا را **ارث می‌برد** و اعضای اضافه‌ای می‌افزاید که فقط وقتی یک exception پایگاه دادهٔ SQL رخ می‌دهد مرتبط‌اند — مثلاً یک property برای اتصال پایگاه داده.

```csharp
public class Vehicle
{
    public string Brand { get; init; }
    public virtual void Move() => Console.WriteLine("Moving...");
}

public class Car : Vehicle          // Car inherits Brand and Move
{
    public override void Move() => Console.WriteLine("Driving on four wheels");
}
```

| اصطلاح | معنا |
| ---- | ------- |
| **Base / super / parent** | کلاسی که از آن ارث برده می‌شود |
| **Derived / sub / child** | کلاسی که ارث می‌برد |
| **`:`** | اپراتور inheritance در C# (فقط یک کلاس پایه) |
| **`base`** | دسترسی به اعضای والد |

> [!info] قاعده‌های سرانگشتی C#
> یک کلاس می‌تواند از **یک** کلاس ارث ببرد (single inheritance) اما از **بسیاری** interface — ببینید [[13 - Interfaces and Required Members]].

## Polymorphism

> [!quote] تعریف
> واژهٔ **polymorph** به معنای **چند شکل (many forms)** است. Polymorphism دربارهٔ این است که به کلاس مشتق اجازه دهیم یک عمل ارث‌برده را **override کند** تا **رفتار سفارشی** ارائه دهد.

> [!example] همان call، رفتار متفاوت
> ```csharp
> Vehicle v1 = new Car();
> Vehicle v2 = new Truck();
>
> v1.Move();   // Driving on four wheels
> v2.Move();   // Hauling cargo          ← same line of code, two behaviours
> ```

## دو نوع polymorphism در C#

| نوع | کجا تصمیم می‌گیرد | مکانیزم |
| ---- | ---------- | --------- |
| **Static (زمان compile)** | زمان compile | **Method overloading**، **operator overloading** |
| **Dynamic (زمان اجرا)** | زمان اجرا | **کلاس‌های abstract / virtual + override** (نوع زمان اجرا متد را انتخاب می‌کند) |

```csharp
// static polymorphism — the compiler picks the overload
public static int Add(int a, int b) => a + b;
public static double Add(double a, double b) => a + b;

// dynamic polymorphism — the runtime picks the override
public abstract class Shape { public abstract double Area(); }
public class Square : Shape { public double Side { get; init; } public override double Area() => Side * Side; }
```

## `override` چطور حل می‌شود

> [!info] بررسی نوع در زمان اجرا
> وقتی یک متد virtual صدا زده می‌شود، **نوع زمان اجرای** object برای عضوی که override کرده بررسی می‌شود. عضو overrideکننده در **مشتق‌ترین** کلاس صدا زده می‌شود — که اگر هیچ کلاس مشتقی آن را override نکرده باشد، ممکن است همان عضو اصلی باشد. ببینید [[35 - Packages, virtual and override]].

---

**قبلی:** [[10 - Composition and Aggregation]] · **بعدی:** [[12 - Class Members and Properties]]

#csharp/oop/inheritance
