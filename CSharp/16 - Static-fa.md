---
title: Static
lang: fa
dir: rtl
chapter: 16
section: کلاس‌ها و اعضا
tags:
  - csharp
  - static
created: 2026-11-14
---

> [!abstract] فصل ۱۶ — کلاس‌ها و اعضا
> `static` چه معنایی دارد، و شش جایی که می‌توانید آن را بنویسید.

# ۱۶ — Static

> [!info] معنا به context بستگی دارد
> یادداشت فارسی منبع می‌گوید **«static» معنای خود را از محیطی که در آن استفاده می‌شود می‌گیرد** — روی یک کلاس یعنی «بدون instance»، روی یک عضو یعنی «مشترک بین همهٔ instanceها».

> [!quote] تعریف
> استفاده از **`static`** عموماً به ساختن عناصری مربوط می‌شود که **بین همهٔ نمونه‌های یک کلاس مشترک‌اند**، یا **بدون ساختن نمونه‌ای از کلاس قابل دسترسی‌اند**. برای ساختن **utility classها**، نگه‌داشتن **دادهٔ global**، یا تعریف **constantها** به کار می‌رود.

## کجا می‌توان از `static` استفاده کرد

| شکل | معنا |
| ---- | ------- |
| **Static class** | نمی‌توان sample کرد، نمی‌توان از آن ارث برد؛ فقط اعضای static دارد. |
| **Static member** (field) | یک مقدار مشترک بین همهٔ instanceها. |
| **Static constructor** | **یک بار**، پیش از استفاده از نوع اجرا می‌شود. |
| **Static method** | روی نوع صدا زده می‌شود، نه روی object. |
| **Static property** | property در سطح نوع. |
| **Static variable / constant** | حافظه در سطح نوع یا ثابت زمان compile. |

```csharp
public static class MathHelper                 // static class
{
    public static double Pi = 3.14159;         // static field (mutable — be careful)
    public const  double E  = 2.71828;         // constant

    static MathHelper() { }                    // static constructor

    public static double CircleArea(double r)  // static method
        => Pi * r * r;

    public static int Calls { get; private set; }   // static property
}
```

## Instance در برابر static — مدل ذهنی

| | عضو instance | عضو static |
| --- | --------------- | ------------- |
| متعلق به | **هر object** | خود **نوع** |
| دسترسی | `obj.Member` | `Type.Member` |
| کجا زندگی می‌کند | object روی heap | حافظهٔ static نوع |
| تعداد کپی | یکی برای هر object | دقیقاً **یکی** |
| می‌تواند به اعضای instance دست بزند؟ | ✅ | ❌ (بدون `this`) |

> [!warning] اشتباهات رایج
> - یک **field static state مشترک است**: دو object که در آن می‌نویسند همدیگر را بازنویسی می‌کنند — منبع مکرر باگ (و مسائل thread-safety، ببینید [[40 - Lock, Covariance and Contravariance#Lock|lock]]).
> - یک متد static **نمی‌تواند** از `this` یا اعضای instance استفاده کند.
> - یک **کلاس static** نمی‌تواند sample یا ارث‌برده شود — صرفاً برای utilityها وجود دارد.

> [!info] فصل‌های مرتبط
> [[18 - Static Constructors]] · [[45 - Static in Memory]] · [[23 - Partial, Sealed and Static Classes]]

---

**قبلی:** [[15 - Method Overloading]] · **بعدی:** [[17 - Constructors]]

#csharp/static
