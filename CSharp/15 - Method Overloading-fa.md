---
title: Method Overloading
lang: fa
dir: rtl
chapter: 15
section: کلاس‌ها و اعضا
tags:
  - csharp
  - overloading
  - polymorphism
created: 2026-11-14
---

> [!abstract] فصل ۱۵ — کلاس‌ها و اعضا
> چند متد با **نام یکسان** و **پارامترهای متفاوت** — و چرا کامپایلر عاشقش است.

# ۱۵ — Method Overloading

> [!info] تعریف (ترجمه از منبع فارسی)
> وقتی چند **متد هم‌نام با پارامترهای متفاوت** در یک کلاس قرار بگیرند، می‌گوییم آن متدها **overload شده‌اند**.

```csharp
public class Calculator
{
    public int    Add(int a, int b)          => a + b;
    public double Add(double a, double b)    => a + b;
    public int    Add(int a, int b, int c)   => a + b + c;
}
```

## چرا از متدهای overload استفاده می‌کنیم

- **یک مفهوم، چند شکل ورودی.** overloadها یک متد را **در شکل‌های مختلف** ارائه می‌دهند تا استفاده از آن برای caller **آسان‌تر** شود.
- **بدون شلوغی نام.** بدون overload به `AddInts`، `AddDoubles`، `AddThree` نیاز داشتی — *همان* عملیات زیر سه نام بی‌ربط.
- **خوانایی.** caller `Add(...)` را می‌بیند و IDE overload قابل‌اعمال را نشان می‌دهد.

> [!quote] از منبع
> **Method overloading راه رایج پیاده‌سازی polymorphism است.** چرا به آن نیاز داریم؟ برای انجام **همان نوع عمل به روش‌های مختلف** — یعنی برای **ورودی‌های مختلف**.

> [!warning] قواعد overload resolution
> - **نوع و سطح دسترسی متدها لازم نیست یکسان باشند** تا overload حساب شوند.
> - اعلام دو overload که **فقط** در نوع برگشتی متفاوت‌اند **مجاز نیست** — پارامترها باید متفاوت باشند.
> - overload resolution **در زمان compile** انجام می‌شود (این **static polymorphism** است، ببینید [[11 - Inheritance and Polymorphism#The two kinds of polymorphism in C|static vs dynamic polymorphism]]).

## Overloading در برابر overriding

| | **Overloading** | **Overriding** |
| --- | --------------- | -------------- |
| کجا | همان کلاس (یا مجموعهٔ ارث‌برده) | کلاس مشتق |
| چه چیزی عوض می‌شود | **فهرست پارامتر** | **پیاده‌سازی** |
| کلیدواژه | ندارد | `override` (+ `virtual`/`abstract` روی پایه) |
| حل می‌شود | زمان compile | زمان اجرا |
| نوع | static polymorphism | dynamic polymorphism |

> [!example] `Console.WriteLine` پر overloadترین متدی است که استفاده می‌کنی
> `WriteLine()`، `WriteLine(string)`، `WriteLine(int)`، `WriteLine(object)`، `WriteLine(string, params object[])`، … همه در یک کلاس.

---

**قبلی:** [[14 - Access Modifiers]] · **بعدی:** [[16 - Static]]

#csharp/overloading
