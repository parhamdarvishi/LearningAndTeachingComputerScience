---
title: Access Modifierها
lang: fa
dir: rtl
chapter: 14
section: کلاس‌ها و اعضا
tags:
  - csharp
  - access-modifiers
  - encapsulation
created: 2026-11-14
---

> [!abstract] فصل ۱۴ — کلاس‌ها و اعضا
> پنج **access modifier**، هر کدام چه چیزی را باز می‌کند، و **پیش‌فرض‌هایی** که باید حفظ کنید.

# ۱۴ — Access Modifierها

> [!quote] تعریف
> **Access modifierها** کلیدواژه‌هایی در C# هستند که برای **محدود کردن دسترسی (availability)** به object، متد، کلاس و اعضایش درون برنامه یا application استفاده می‌شوند. **scope** یک عضو کلاس را کنترل می‌کنند و **امنیت** application را فراهم می‌کنند.

## پنج access modifier

| # | Modifier | قابل مشاهده برای |
| :-: | -------- | ---------- |
| ۱ | **`public`** | همه‌چیز، در هر assembly |
| ۲ | **`private`** | فقط کلاس / struct دربرگیرنده |
| ۳ | **`protected`** | کلاس دربرگیرنده **و** کلاس‌های مشتق |
| ۴ | **`internal`** | همه‌چیز در **همان assembly** |
| ۵ | **`protected internal`** | کلاس‌های مشتق **یا** همان assembly |

> [!warning] سطح namespace
> **Private و protected** یعنی «در دسترس این کلاس یا کلاس‌های مشتق». در **سطح namespace کلاسی برای مشتق‌شدن نیست**، پس آن modifierها آنجا بی‌فایده‌اند. در سطح namespace **فقط می‌توانید از `public` یا `internal` استفاده کنید**.

## ماتریس قابلیت مشاهده

| کد کجا زندگی می‌کند | `public` | `protected internal` | `internal` | `protected` | `private` |
| -------------------- | :------: | :------------------: | :--------: | :---------: | :-------: |
| همان کلاس | ✅ | ✅ | ✅ | ✅ | ✅ |
| کلاس مشتق، همان assembly | ✅ | ✅ | ✅ | ✅ | ❌ |
| بیرون کلاس، همان assembly | ✅ | ✅ | ✅ | ❌ | ❌ |
| کلاس مشتق، assembly دیگر | ✅ | ✅* | ❌ | ✅ | ❌ |
| بیرون کلاس، assembly دیگر | ✅ | ❌ | ❌ | ❌ | ❌ |

\* فقط از طریق نوع مشتق / وقتی دسترسی شبیه `protected` است.

## `public`

> [!info] پرکاربردترین specifier
> `public` از هر جا قابل دسترسی است — محدودیتی در دسترسی نیست. scope هم **درون کلاس و هم بیرون** است. نوع یا عضو توسط هر کد دیگری در **همان assembly** یا **assembly دیگری که به آن ارجاع می‌دهد** قابل دسترسی است.

نکات کلیدی — اعضای `public` در دسترس‌اند:

- درون کلاسی که در آن اعلام شده‌اند؛
- درون کلاس‌های مشتق، در همان assembly؛
- بیرون کلاس، در همان assembly؛
- درون کلاس‌های مشتق، بیرون assembly؛
- بیرون کلاس، بیرون assembly.

## `private`

> [!info] کم‌سخاوت‌ترین سطح
> scope دسترسی **فقط به کلاس یا structی که عضو در آن اعلام شده** محدود است. اعضای private نمی‌توانند از بیرون کلاس دسترسی داشته باشند — **کم‌سخاوت‌ترین** سطح دسترسی است.

نکات کلیدی:

- **فقط درون کلاسی که در آن اعلام شده‌اند.**

## `protected`

> [!info] برای کلاس‌های مشتق
> scope به کلاس (یا struct) **و کلاس‌های مشتق از آن** محدود است.

نکات کلیدی:

۱. درون کلاسی که در آن اعلام شده‌اند؛
۲. درون کلاس‌های مشتق موجود **در همان assembly**؛
۳. درون کلاس‌های مشتق موجود **بیرون از assembly**.

## `protected internal`

> [!info] هر دو با هم
> `protected internal` سطوح دسترسی **هر دو `protected` و `internal`** را دارد. در هر جای همان assembly، در همان کلاس، **و** توسط کلاس‌های ارث‌برده از همان کلاس قابل دسترسی است.

نکات کلیدی:

۱. درون کلاسی که در آن اعلام شده‌اند؛
۲. درون کلاس‌های مشتق موجود در همان assembly؛
۳. بیرون کلاس در همان assembly؛
۴. درون کلاس‌های مشتق موجود بیرون از assembly.

## نکته — پیش‌فرض‌ها ⚠️

> [!danger] این پنج قاعده را حفظ کن
> - **Namespace** access modifier ندارد.
> - پیش‌فرض access modifier برای **class، struct، interface، enum و delegate** برابر **`internal`** است.
> - پیش‌فرض access modifier برای **اعضای class و struct** برابر **`private`** است.
> - **هیچ** access modifierی روی اعضای interface اعمال نمی‌شود — اعضای interface **همیشه `public`** هستند.
> - اعضای **Enum** **همیشه `public`** هستند و هیچ access modifierی اعمال نمی‌شود.

```csharp
namespace Shop            // namespace: no modifier
{
    class Order           // implicit internal
    {
        int _count;                 // implicit private
        public int Count { get; }   // explicit public
        protected void Validate() { }          // visible to derived classes
        internal void Archive() { }            // visible inside Shop assembly
        protected internal void Log() { }      // union of the two above
    }
}
```

> [!tip] توصیهٔ طراحی
> اول **محدودکننده‌ترین** modifier را بنویس و فقط وقتی کامپایلر نشان داد لازم داری شلش کن. `private` به یک دلیلی پیش‌فرض است — ببینید [[09 - Encapsulation]].

---

**قبلی:** [[13 - Interfaces and Required Members]] · **بعدی:** [[15 - Method Overloading]]

#csharp/access-modifiers
