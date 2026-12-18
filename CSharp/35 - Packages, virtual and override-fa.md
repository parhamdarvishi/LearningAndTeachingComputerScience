---
title: Packageها، virtual و override
lang: fa
dir: rtl
chapter: 35
section: انواع داده و پارامترها
tags:
  - csharp
  - packages
  - virtual
  - override
created: 2026-11-14
---

> [!abstract] فصل ۳۵ — انواع داده و پارامترها
> افزودن یک NuGet package از ترمینال، سپس پنج کلیدواژه‌ای که **جایگزینی متد** را کنترل می‌کنند.

# ۳۵ — Packageها، virtual و override

## افزودن package با یک دستور

| گام | کار |
| ---- | ------ |
| ۱ | در پوشهٔ پروژه **به Terminal بروید** |
| ۲ | دستور را اجرا کنید |

```bash
dotnet add package xxxxxx

dotnet add package Newtonsoft.Json            /* sample: JSON library */
dotnet add package Dapper --version 2.1.35    /* sample: micro-ORM */
dotnet list package                           /* see what is installed */
```

> [!tip] `dotnet add package` سه کار می‌کند
> آن را **دانلود** می‌کند، به `.csproj` به‌عنوان یک `PackageReference` اضافه می‌کند، و **restore** می‌کند. در Visual Studio می‌توانید از *Manage NuGet Packages* هم استفاده کنید.

## Virtual در C#

> [!quote] تعریف
> کلیدواژهٔ **`virtual`** برای اصلاح اعلان یک **متد، property، indexer یا event** استفاده می‌شود و **اجازه می‌دهد در یک کلاس مشتق override شود**. مثلاً این متد توسط هر کلاسی که آن را ارث ببرد می‌تواند override شود.

> [!info] override چطور حل می‌شود
> وقتی یک متد virtual صدا زده می‌شود، **نوع زمان اجرای** object برای عضو **overrideکننده** بررسی می‌شود. عضو overrideکننده در **مشتق‌ترین** کلاس صدا زده می‌شود — که **ممکن است همان عضو اصلی باشد**، اگر هیچ کلاس مشتقی آن را override نکرده باشد.

به‌طور پیش‌فرض، متدها **غیر-virtual** هستند. **نمی‌توانید یک متد غیر-virtual را override کنید.**

```csharp
public class Animal
{
    public virtual string Speak() => "...";          // can be overridden
    public string Name() => "animal";                // CANNOT be overridden
}

public class Dog : Animal
{
    public override string Speak() => "Woof";
}
```

## انواع کاربرد — `virtual` در C#

| کلیدواژه | معنا |
| ------- | ------- |
| **`virtual`** | متد پایه **می‌تواند override شود**. |
| **`override`** | متد مشتق متد پایه را **جایگزین می‌کند**. |
| **`new`** | متد پایه را **پنهان (hide)** می‌کند *(توصیه نمی‌شود مگر ناچارید)*. |
| **`abstract`** | **باید** override شود (بدون بدنه). |
| **`sealed override`** | **از override بیشتر جلوگیری می‌کند**. |

```csharp
public class Base
{
    public virtual void A() => Console.WriteLine("Base.A");
    public virtual void B() => Console.WriteLine("Base.B");
}

public class Derived : Base
{
    public override void A() => Console.WriteLine("Derived.A");   // replaces
    public new      void B() => Console.WriteLine("Derived.B");   // hides
}

Base d = new Derived();
d.A();   // Derived.A — virtual dispatch
d.B();   // Base.B    — hidden, NOT overridden (static binding)
```

> [!danger] `new` یک تله است
> پنهان کردن یک عضو یعنی رفتار به **نوع اعلان‌شدهٔ** متغیر بستگی دارد، نه object. دو call روی همان object می‌توانند کد متفاوتی اجرا کنند. `new` را فقط وقتی استفاده کن که واقعاً مجبوری امضای ناسازگار را حفظ کنی.

> [!info] مرتبط
> static در برابر dynamic polymorphism: [[11 - Inheritance and Polymorphism]] · کلاس‌های sealed: [[23 - Partial, Sealed and Static Classes]] · اعضای abstract: [[22 - Classes and Abstract Classes]]

---

**قبلی:** [[34 - Parameter Passing]] · **بعدی:** [[36 - Types of Testing]]

#csharp/oop/inheritance
