---
title: سؤال‌های مصاحبه
lang: fa
dir: rtl
chapter: 44
section: Runtime، حافظه و مصاحبه
tags:
  - csharp
  - interview
created: 2026-11-14
---

> [!abstract] فصل ۴۴ — Runtime، حافظه و مصاحبه
> یک صفحه از **سؤال‌هایی که این مطالب پاسخ می‌دهد** — با پاسخ یک‌خطی و لینک به یادداشت کامل.

# ۴۴ — سؤال‌های مصاحبه

> [!tip] چطور از این صفحه استفاده کنیم
> سؤال را بخوان، **بلند** در دو جمله پاسخ بده، سپس فقط اگر مطمئن نبودی لینک را دنبال کن.

## زبان و OOP

> [!question] تفاوت کلاس‌های `abstract` و `interfaceها` چیست، و چه وقت از کدام استفاده می‌کنید؟
> یک کلاس abstract می‌تواند **پیاده‌سازی + اعضای abstract** فراهم کند؛ یک interface یک **قرارداد** تعریف می‌کند (با پیاده‌سازی پیش‌فرض اختیاری از C# 8). برای **رفتار مشترک** از کلاس abstract و برای **قابلیت** از interface استفاده کن.
> → [[22 - Classes and Abstract Classes#Abstract class vs interface]]

> [!question] تفاوت overloading و overriding چیست؟
> **Overloading** = نام یکسان، پارامترهای متفاوت، در **زمان compile** حل می‌شود. **Overriding** = امضای یکسان، پیاده‌سازی جدید، در **زمان اجرا** حل می‌شود.
> → [[15 - Method Overloading]] · [[35 - Packages, virtual and override]]

> [!question] تفاوت `const` و `readonly` چیست؟
> `const` یک ثابت **زمان compile** است که در callerها جاسازی می‌شود؛ `readonly` یک ثابت **زمان اجرا** است که در زمان اعلان یا در یک constructor مقدار می‌گیرد.
> → [[20 - Expression-Bodied Members and const]]

> [!question] تفاوت value type و reference type چیست؟
> value typeها (`int`، `struct`، `enum`) **مقدار** را کپی می‌کنند؛ reference typeها (`class`، `array`، `record class`) **ارجاع** را کپی می‌کنند. objectها روی heap زندگی می‌کنند.
> → [[05 - Class and Object#Objects are reference types]]

> [!question] تفاوت `record` و `class` چیست؟
> یک `record` **برابری مقداری** دارد، اعضایش را چاپ می‌کند و از `with` پشتیبانی می‌کند؛ برای **مدل‌های دادهٔ immutable** استفاده‌اش کن. `class` برای **هویت و رفتار** است.
> → [[32 - Tuples and Records]]

## Runtime و حافظه

> [!question] تفاوت `Task` و `Thread` چیست؟
> `Task` یک abstraction سطح‌بالا و مبتنی بر thread pool است با **continuationها، مقدار برگشتی و cancellation**؛ `Thread` یک thread خام OS است. `Task` را ترجیح بده.
> → [[41 - Disposable, Volatile and Async Streams#Task vs Thread]]

> [!question] `IDisposable` چیست و `using` برای چه؟
> `IDisposable` **resourceهای unmanaged** را آزاد می‌کند؛ `using` تضمین می‌کند `Dispose()` در انتهای scope فراخوانی شود.
> → [[41 - Disposable, Volatile and Async Streams#IDisposable and the using statement]]

> [!question] کلیدواژهٔ `volatile` برای چیست؟
> **خواندن و نوشتن یک field را مجبور می‌کند به حافظه برود** (قابلیت مشاهده بین threadها) — عملیات ترکیبی را atomic **نمی‌کند**.
> → [[41 - Disposable, Volatile and Async Streams#The volatile keyword]]

> [!question] streamهای ناهمگام چیستند؟
> **C# 8** `IAsyncEnumerable<T>` + `await foreach` — آیتم‌ها را **همان‌طور که تولید می‌شوند** پردازش کن به‌جای انتظار برای کل collection.
> → [[41 - Disposable, Volatile and Async Streams#Asynchronous streams]]

> [!question] نسل‌های GC چه هستند و چرا وجود دارند؟
> **Gen 0/1/2** بر اساس طول عمر object — objectهای کوتاه‌عمر را مکرر جمع کن، طولانی‌عمرها را به‌ندرت. جمع‌آوری‌های ارزان، throughput بهتر.
> → [[43 - Garbage Collector and Performance]]

## طراحی و performance

> [!question] covariance و contravariance چیستند؟
> **Covariance** (`out`) اجازه می‌دهد نوع خروجی مشتق‌تر استفاده شود؛ **contravariance** (`in`) اجازه می‌دهد نوع ورودی کم‌مشتق‌تر استفاده شود. روی **genericها، delegateها و interfaceها** اعمال می‌شوند.
> → [[40 - Lock, Covariance and Contravariance#Covariance and contravariance]]

> [!question] کپی سطحی در برابر کپی عمیق چیست؟
> کپی سطحی **object سطح بالا** را کپی می‌کند (ارجاع‌های تودرتو مشترک‌اند)؛ کپی عمیق **کل گراف** را کپی می‌کند. توجه: `with` روی record **سطحی** است.
> → [[42 - params, in and Copy Semantics#Shallow copy vs deep copy]]

> [!question] memory pooling چیست؟
> استفادهٔ مجدد از بافرها به‌جای تخصیص/آزادسازی — `ArrayPool<T>`، `ObjectPool<T>` — که **فشار GC را کم می‌کند** در کد پرتخصیص.
> → [[43 - Garbage Collector and Performance#Memory pooling]]

> [!question] چطور گلوگاه‌های performance را پیدا می‌کنید؟
> با **ابزارهای profiling** (VS Profiler، dotTrace، PerfView) که **CPU، تخصیص‌ها، GC و I/O** را اندازه می‌گیرند — پیش از بهینه‌سازی اندازه بگیر.
> → [[43 - Garbage Collector and Performance#Identifying performance bottlenecks]]

> [!question] مزایای fieldهای `readonly` برای performance چیست؟
> به کامپایلر اجازه می‌دهند تهاجمی‌تر بهینه‌سازی کند (بدون کپی دفاعی، inlining بهتر) — به‌ویژه وقتی field **مکرراً دسترسی می‌یابد**.
> → [[43 - Garbage Collector and Performance#readonly fields and performance]]

## SOLID

> [!question] SOLID را در هر کدام یک خط توضیح بده.
> **SRP** یک دلیل برای تغییر · **OCP** توسعه بده، تغییر نده · **LSP** زیرنوع باید قابل جایگزینی باشد · **ISP** interfaceهای کوچک · **DIP** به abstractionها وابسته باش.
> → [[39 - SOLID Principles]]

---

**قبلی:** [[43 - Garbage Collector and Performance]] · **بعدی:** [[45 - Static in Memory]]

#csharp/interview
