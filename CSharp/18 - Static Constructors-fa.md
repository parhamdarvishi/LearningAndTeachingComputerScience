---
title: Static Constructorها
lang: fa
dir: rtl
chapter: 18
section: کلاس‌ها و اعضا
tags:
  - csharp
  - static
  - constructor
created: 2026-11-14
---

> [!abstract] فصل ۱۸ — کلاس‌ها و اعضا
> constructorی که **دقیقاً یک بار** به ازای هر نوع اجرا می‌شود — و دقیقاً **چه وقت**.

# ۱۸ — Static Constructorها

## چه وقت از static constructor استفاده کنیم

وقتی به این موارد نیاز دارید:

۱. **مقداردهی fieldهای static**.
۲. **اجرای منطق فقط یک بار به ازای هر نوع**.
۳. **تحمیل مقداردهی پیش از نخستین استفاده**.

```csharp
public class Config
{
    public static readonly DateTime StartedAt;
    public static readonly string Machine;

    static Config()                        // no modifier, no parameters
    {
        StartedAt = DateTime.UtcNow;
        Machine   = Environment.MachineName;
    }
}
```

## چه وقت اجرا می‌شود

> [!info] یک static constructor **پیش از** این‌ها اجرا می‌شود
> - **نخستین دسترسی به هر عضو static**،
> - **نخستین ساختن instance**،
> - **نخستین استفاده از نوع از طریق reflection**.

> [!warning] قواعدی که باید به یاد بسپاری
> - **پارامتر ندارد**، **access modifier ندارد**، و **نمی‌توان صریحاً صدایش زد** — فقط CLR صدایش می‌زند.
> - اگر throw کند، آن نوع برای باقیماندهٔ application domain **دائماً غیرقابل‌استفاده** می‌شود (`TypeInitializationException`).
> - یک static constructor کلاس را static **نمی‌کند**: یک کلاس معمولی هم می‌تواند یکی داشته باشد.

```csharp
public class BadType
{
    static BadType() => throw new Exception("boom");
}

// new BadType()  →  always throws TypeInitializationException, forever
```

> [!tip] وقتی می‌توانید، field initializer را ترجیح بدهید
> اگر مقداردهی یک عبارت ساده است، `static readonly T _x = Create();` همان کار را با تشریفات کمتر انجام می‌دهد. وقتی به **چند دستور هماهنگ** یا **exception handling** نیاز دارید، به سراغ static constructor بروید.

> [!info] مرتبط
> Constructorهای instance: [[17 - Constructors]]. دادهٔ static کجا زندگی می‌کند: [[45 - Static in Memory]].

---

**قبلی:** [[17 - Constructors]] · **بعدی:** [[19 - Properties, Indexers and Accessors]]

#csharp/static
