---
title: Documentation بهتر
lang: fa
dir: rtl
chapter: 22
section: Documentation و Tooling
tags:
  - graphql
  - documentation
  - tooling
created: 2026-11-15
---

> [!abstract] فصل ۲۲ — Documentation و Tooling
> یک schema مربوط به GraphQL **خودش documentation است** — اگر **descriptionها** را پر کنید.
> این ابزارها introspection را به چیزی تبدیل می‌کنند که انسان واقعاً می‌تواند بخواند.

# ۲۲ — Documentation بهتر

## از ابزارهای مستندسازی schema استفاده کنید

> [!quote] از منبع
> **از ابزارهای Schema Documentation استفاده کنید**
> - **Voyager** → برای بصری‌سازی relationshipهای بین typeها.
> - **GraphQL Docs** (مثل graphql-docs.com) → از introspection مستندات static تولید می‌کند.
> - **Banana Cake Pop** (برای HotChocolate در .NET) → docstringها را به‌شکل inline نمایش می‌دهد هنگام کاوش.
> - **SpectaQL** → schema شما را به یک سایت HTML زیبا تبدیل می‌کند.
> - **Postman** یا **Insomnia** → مستندات schema مربوط به GraphQL را هم می‌توانند بخوانند و نمایش دهند.

## مقایسهٔ ابزارها

| ابزار | خروجی | بهترین برای | endpoint زنده لازم است؟ |
| ---- | ------ | -------- | --------------------- |
| **Voyager** | **گراف** تعاملی | فهم ساختار | ✅ بله |
| **GraphQL Docs** | **وب‌سایت** static | انتشار API reference | ✅ بله (introspection) |
| **Banana Cake Pop** | **IDE** با مستندات inline | توسعهٔ روزمره | ✅ بله |
| **SpectaQL** | **سایت HTML** ستوده | مستندات بیرونی / partner | ❌ می‌تواند فایل schema را بخواند |
| **Postman / Insomnia** | **collection** درخواست + مستندات | تست دستی | ✅ بله |

## ارزان‌ترین documentation: descriptionها

> [!tip] descriptionها را در C# بنویسید
> ```csharp
> /// <summary>A fruit that can be sold in a shop.</summary>
> public class Fruit
> {
>     /// <summary>The display name shown to customers.</summary>
>     public string Name { get; set; } = default!;
> }
> ```
> Hot Chocolate کامنت‌های XML-doc را به **descriptionهای schema** تبدیل می‌کند — که سپس در **هر** ابزار بالا ظاهر می‌شوند. کامنت را یک‌بار بنویسید؛ پنج ابزار آن را رندر می‌کنند.

```graphql
"""
A fruit that can be sold in a shop.
"""
type Fruit {
  """
  The display name shown to customers.
  """
  name: String!
}
```

## مستندات خوب GraphQL چه چیزی دارند

| عنصر | چرا |
| ------- | --- |
| **descriptionهای type و field** | تنها چیزی که در هر ابزار نمایش داده می‌شود |
| **دلایل deprecation** | `@deprecated(reason: "use name")` خودش مستند است |
| **operationهای نمونه** | سریع‌ترین راه فهم گراف |
| **قاعده‌های دسترسی** | *کدام* نقش‌ها می‌توانند *کدام* فیلدها را صدا بزنند — ببینید [[23 - Accessing a Specific Field]] |
| **واحدها و فرمت‌ها** | آیا `averageWeight` گرم است یا کیلوگرم؟ `DateTime` به UTC؟ |

> [!warning] Introspection همان documentation نیست
> یک dump خام `__schema` **شکل** را می‌گوید، هرگز **معنا** را. `weight: Float` یا ۰٫۴ کیلوگرم است یا ۴۰۰ گرم — introspection نمی‌تواند بگوید. آن جمله فقط وقتی وجود دارد که انسانی نوشته باشد.

> [!danger] Documentation و introspection همان سطح را expose می‌کنند
> اگر مستندات schema را از یک endpoint **production** منتشر کنید، در حال انتشار **کل مدل داده** خود هستید. مستندات را از یک schema **staging** تولید کنید — یا از فایل schema، با ابزارهایی مثل **SpectaQL** که به سرور زنده نیاز ندارند.

> [!info] Documentation به‌عنوان gate
> یک فیلد بدون description یک **کامنت review** است که در انتظار رخ دادن است. بسیاری از تیم‌ها CI را روی فیلدهای عمومی مستندنشده fail می‌کنند — یک جمله به ازای هر فیلد هزینه دارد و ساعت‌ها در onboarding صرفه‌جویی می‌کند.

> [!note] بعدی
> چه چیزی را اصلاً از schema بیرون نگه داریم: [[23 - Accessing a Specific Field]].

---

**قبلی:** [[21 - Voyager]] · **فهرست:** [[00 - Index]] · **بعدی:** [[23 - Accessing a Specific Field]]

#graphql/documentation
