---
title: انواع تست
lang: fa
dir: rtl
chapter: 36
section: تست، Delegateها و SOLID
tags:
  - csharp
  - testing
created: 2026-11-14
---

> [!abstract] فصل ۳۶ — تست، Delegateها و SOLID
> **شش سطح تست** — از یک متد واحد تا کل تجربهٔ کاربر.

# ۳۶ — انواع تست

## Unit

> [!quote] تعریف
> **کوچک‌ترین واحد کد** را تست می‌کند، معمولاً یک متد یا تابع. تست واحد روی واحدی از کد **جداشده از وابستگی‌هایش با mock کردن آن‌ها** (اگر لازم باشد) انجام می‌شود.
>
> هر واحد باید **چندین تست** داشته باشد: برخی با **ورودی‌های معمول** و خروجی‌های مورد انتظار، برخی با **مقادیر حدی ورودی** برای تست مرزها، و برخی با **ورودی‌های عمداً غلط** برای تست مدیریت exception.

```csharp
[TestClass]
public class CustomerTests
{
    [TestMethod]
    public void FullName_WhenFirstAndLastNameSet_ReturnsCombinedName()   // typical
    {
        // Arrange
        var customer = new Customer { FirstName = "Bilbo", LastName = "Baggins" };

        // Act
        string actual = customer.FullName;

        // Assert
        Assert.AreEqual("Bilbo Baggins", actual);
    }
}
```

## Integration

> [!quote] تعریف
> تست می‌کند آیا **واحدهای کوچک‌تر و اجزای بزرگ‌تر با هم به‌عنوان یک تکه نرم‌افزار واحد کار می‌کنند**. گاهی شامل **یکپارچه‌سازی با اجزای بیرونی** است که سورس‌کدشان را ندارید.

## System

> [!quote] تعریف
> **کل محیط سیستم** را که نرم‌افزار شما در آن اجرا می‌شود تست می‌کند.

## Performance

> [!quote] تعریف
> **performance** نرم‌افزار شما را تست می‌کند — مثلاً کد شما باید یک صفحهٔ وب پر از داده را در **کمتر از ۲۰ میلی‌ثانیه** به بازدیدکننده برگرداند.

## Load

> [!quote] تعریف
> تست می‌کند **چند درخواست** را نرم‌افزار شما می‌تواند **هم‌زمان در حین حفظ performance مورد نیاز** مدیریت کند — مثلاً **۱۰٬۰۰۰ بازدیدکنندهٔ هم‌زمان** یک وب‌سایت.

## User Acceptance

> [!quote] تعریف
> تست می‌کند آیا **کاربران می‌توانند با شادی کارشان را با نرم‌افزار شما کامل کنند**. *(مرجع: صفحهٔ ۱۸۶ PDF منبع.)*

## هرم

```text
        ▲  User Acceptance      slow, few, expensive
       ▲▲▲  System
      ▲▲▲▲▲  Integration
    ▲▲▲▲▲▲▲▲  Unit                fast, many, cheap
```

| سطح | دامنه | سرعت | چه کسی می‌نویسد |
| ----- | ----- | ----- | ------------- |
| Unit | یک متد / کلاس | میلی‌ثانیه | developerها |
| Integration | چند component + سیستم‌های بیرونی | ثانیه | developerها |
| System | application deploy‌شده | دقیقه | QA / developerها |
| Performance | زمان‌بندی زیر بار مورد انتظار | benchmark | QA / مهندسان performance |
| Load | زمان‌بندی زیر بار پیک | ساعت | QA / ops |
| UAT | جریان‌های کاری business | روز | مشتری |

> [!tip] رفتار را تست کن، نه پیاده‌سازی را
> یک تست واحد خوب **آنچه متد وعده می‌دهد** را تأیید می‌کند، نه *چطور* انجامش می‌دهد. تست‌های وابسته به جزئیات درونی با هر refactoring می‌شکنند — و بعد مردم تست‌ها را حذف می‌کنند.

> [!info] مرتبط
> [[39 - SOLID Principles]] توضیح می‌دهد چرا testability یک ویژگی *طراحی* است. [[38 - Runtime vs Compile Time]] توضیح می‌دهد یک تست کِی می‌تواند یک باگ را بگیرد.

---

**قبلی:** [[35 - Packages, virtual and override]] · **بعدی:** [[37 - Delegates, Func and Action]]

#csharp/testing
