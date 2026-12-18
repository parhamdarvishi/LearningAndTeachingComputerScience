---
title: متدهای Extension
lang: fa
dir: rtl
chapter: 24
section: انواع کلاس و توسعه‌پذیری
tags:
  - csharp
  - extension-methods
created: 2026-11-14
---

> [!abstract] فصل ۲۴ — انواع کلاس و توسعه‌پذیری
> اضافه کردن متد به یک نوع **بدون دست‌زدن به سورس‌کد آن** — و سه موقعیتی که به آن نیاز دارید.

# ۲۴ — متدهای Extension

> [!quote] تعریف
> در C#، مفهوم **extension method** به شما اجازه می‌دهد **بدون تغییر دادن سورس‌کد نوع اصلی، متدهای جدیدی به یک کلاس یا struct موجود اضافه کنید**. نیازی به هیچ اجازهٔ ویژه‌ای از نوع اصلی **ندارید**، و **نیازی به دوباره کامپایل کردن** نوع اصلی **نیست**. در **C# 3.0** معرفی شد.

```csharp
public static class CustomerExtensions
{
    public static string ToDisplayName(this Customer customer)   // "this" marks the extended type
        => $"{customer.FirstName} {customer.LastName}".Trim();
}

var label = customer.ToDisplayName();     // looks like an instance method
```

## قواعد

| قاعده | جزئیات |
| ---- | ------ |
| Container | باید یک **کلاس static** باشد |
| متد | باید **static** باشد |
| پارامتر اول | modifier **`this`** را حمل می‌کند و نوع extension‌شده است |
| دسترسی | فقط اعضای **public** نوع extension‌شده قابل مشاهده‌اند |
| Scope | در جایی در دسترس است که namespace کلاس static import شده (`using`) |
| اولویت | یک **متد instance همیشه بر متد extension با همان امضا برنده می‌شود** |
| `null` | یک متد extension می‌تواند روی reference `null` صدا زده شود — خودش throw نمی‌کند |

## چه وقت به متدهای extension نیاز داریم؟

ترجمه از منبع فارسی — موقعیت‌هایی که ممکن است متد extension بخواهید:

- **به سورس‌کد کلاس دسترسی ندارید** (کتابخانهٔ ثالث، نوع framework، `string`، `DateTime`، `IEnumerable<T>`…).
- **کلاس `sealed` است**، پس نمی‌توانید از آن مشتق شوید — اما هنوز می‌خواهید متدی به آن اضافه کنید.
- **می‌خواهید کد خودتان را از نوع vendor دور نگه دارید** — بدون subclassing، بدون کلاس پوشش‌دهنده.

```csharp
// The BCL is sealed and not editable — extensions are the only polite way in
public static class DateTimeExtensions
{
    public static bool IsWeekend(this DateTime value)
        => value.DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday;

    public static DateTime StartOfMonth(this DateTime value)
        => new(value.Year, value.Month, 1);
}
```

> [!warning] متدهای extension virtual نیستند
> آن‌ها **به‌صورت static** (زمان compile) روی نوع **اعلان‌شدهٔ** متغیر حل می‌شوند، نه نوع زمان اجرا. `Base b = new Derived(); b.MyExtension();` همیشه نسخه‌ای را صدا می‌زند که به `Base` متصل است.

> [!tip] متد extension یا متد instance؟
> اگر مالک نوع **هستید** → یک متد معمولی اضافه کنید. اگر مالک نوع **نیستید**، یا رفتار یک *utility* است که به دامنهٔ caller تعلق دارد → متد extension. این همان مکانیزمی است که خود LINQ روی آن ساخته شده — ببینید [[28 - LINQ]] و [[29 - LINQ API Enumerable and Queryable]].

---

**قبلی:** [[23 - Partial, Sealed and Static Classes]] · **بعدی:** [[25 - Collections Overview]]

#csharp/extension-methods
