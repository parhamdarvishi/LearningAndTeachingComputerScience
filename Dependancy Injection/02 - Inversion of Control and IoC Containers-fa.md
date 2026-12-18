---
title: Inversion of Control و IoC Containerها
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - dependency-injection
  - inversion-of-control
  - dip
  - ioc-container
created: 2026-11-15
---

> [!abstract] فصل ۲ — مبانی
> **Inversion of Control** تصمیم *«چه کسی چه چیزی را می‌سازد و صدا می‌زند»* را از کلاس شما بیرون می‌برد و به یک **container** می‌سپارد. کلاس دیگر نمی‌گوید `new DependencyA()`؛ container وابستگی را به آن تحویل می‌دهد.

# ۲ — Inversion of Control و IoC Containerها

## نسخهٔ کلاسیک (غیرمعکوس)

> [!quote] تصویری که منبع می‌کشد
> `MyClass` خودش `DependencyA` را **می‌سازد** — به کلاس concrete و به عمل ساخت وابسته است.

> [!example] قبل — کلاس کنترل را در دست دارد
> ```csharp
> public class MyClass
> {
>     private readonly DependencyA _dependency;
>
>     public MyClass()
>     {
>         _dependency = new DependencyA();   // ❌ the class controls creation
>     }
> }
> ```

## نسخهٔ معکوس

> [!important] کنترل معکوس شده است
> وابستگی از بیرون به کلاس **داده می‌شود**. کلاس فقط می‌داند *چه چیزی لازم دارد*، هرگز *چطور بسازدش*.

> [!example] بعد — container کنترل را در دست دارد
> ```csharp
> public class MyClass
> {
>     private readonly IDependencyA _dependency;
>
>     public MyClass(IDependencyA dependency)   // ✅ injected from outside
>     {
>         _dependency = dependency;
>     }
> }
> ```

| | کنترل سنتی | کنترل معکوس (IoC) |
| --- | --- | --- |
| چه کسی وابستگی را می‌سازد؟ | خود کلاس (`new`) | **container / injector** |
| کلاس چه چیزی را می‌داند؟ | نوع concrete | یک **abstraction** (`IDependencyA`) |
| در تست قابل جایگزینی؟ | ❌ به کلاس واقعی نیاز دارد | ✅ یک fake / mock پاس داده می‌شود |
| lifetime کار چه کسی است؟ | هیچ‌کس — نشت می‌کند | container (`AddScoped`، …) |
| جهت فلش | کلاس → وابستگی (concrete) | container → کلاس |

## IoC و DIP یک چیز نیستند

> [!info] دو ایدهٔ متفاوت، که اغلب با هم اشتباه می‌شوند
> - **IoC (Inversion of Control)** یک *مکانیزم* است: framework کد شما را صدا می‌زند و container گراف را می‌سازد. می‌توان با DI، با یک factory، با eventها یا با یک template method به آن رسید.
> - **DIP (Dependency Inversion Principle)** یک *اصل* است: policy سطح‌بالا نباید به جزئیات سطح‌پایین وابسته باشد؛ **هر دو** باید به abstractionها وابسته باشند.
>   وابستگی `MyClass` به `IDependencyA` به‌جای `DependencyA` همان بخش DIP است؛ اینکه container آن وابستگی را *برآورده* می‌کند بخش IoC است.

> [!tip] قاعدهٔ سرانگشتی
> DI بدون abstraction به شما IoC می‌دهد اما **نه** DIP — هنوز نمی‌توانید پیاده‌سازی را جایگزین کنید. این دو معمولاً با هم استفاده می‌شوند: **abstraction در constructor + registration در container**.

> [!warning] آن را به یک Service Locator معکوس نکنید
> بیرون کشیدن وابستگی‌ها از container درون کلاس (`provider.GetService<T>()`) کنترل را معکوس می‌کند اما وابستگی‌ها را **پنهان** می‌کند. constructor injection را ترجیح دهید، که آن‌ها را در امضای عمومی نشان می‌دهد.

```text
   IoC (mechanism)                      DIP (principle)
   ─────────────────                    ───────────────────────────
   "someone else builds        +        "only abstractions cross the
    and calls my code"                  boundary: IDependencyA, not DependencyA"
                \                      /
                 └────►  DI (pattern) ◄────┘
                          constructor / setter / method
```

> [!info] بعدی
> چه چیزی *بدون* آن‌ها خراب می‌شود: [[03 - Tight Coupling and the DI Design Pattern]].

---

**قبلی:** [[01 - Dependency Injection Principles]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - Tight Coupling and the DI Design Pattern]]

#dependency-injection/foundations
