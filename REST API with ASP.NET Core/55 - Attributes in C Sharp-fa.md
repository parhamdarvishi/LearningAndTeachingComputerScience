---
title: Attributeها در C#
lang: fa
dir: rtl
chapter: 55
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - csharp
  - attributes
created: 2026-12-19
---

> [!abstract] فصل ۵۵ — Architecture
> نمای **زبان-سطح** از attributeها — همان مکانیزم پشت `[ApiController]`، `[HttpGet]` و هر چیز دیگری.

# ۵۵ — Attributeها در C#

## تعریف

> در C#، **attributeها** راهی برای افزودن **metadata** به کد شما هستند. می‌توانید آن‌ها را به **assemblyها، کلاس‌ها، متدها، propertyها، پارامترها** و غیره متصل کنید. برای **علامت‌گذاری و توصیف عناصر کد** مفیدند تا ابزارها یا runtime بر اساس آن metadata عمل کنند.

## هدف‌های مجاز

| هدف | مثال |
| ------ | ------- |
| Assembly | `[assembly: ApiController]` |
| کلاس | `[ApiController]` |
| متد | `[HttpGet]` |
| Property | `[Required]` |
| پارامتر | `[FromBody]` |
| مقدار بازگشتی | `[return: NotNullIfNotNull("input")]` |

## تعریف یک attribute سفارشی

```csharp
[AttributeUsage(AttributeTargets.Class | AttributeTargets.Method, AllowMultiple = false)]
public sealed class FeatureFlagAttribute : Attribute
{
    public FeatureFlagAttribute(string name) => Name = name;
    public string Name { get; }
}
```

## خواندن attributeها با reflection

```csharp
var controllerType = typeof(ProductsController);
var route = controllerType.GetCustomAttribute<RouteAttribute>()?.Template;
var apiController = controllerType.GetCustomAttribute<ApiControllerAttribute>() is not null;

Console.WriteLine($"{controllerType.Name} → route: {route}, apiController: {apiController}");
```

## Attribute در برابر رفتار

| | Attributeها | کد |
| --- | --------- | ---- |
| ماهیت | **metadata** اعلانی | منطق imperative |
| اجرا می‌شوند؟ | ❌ نه — توسط frameworkها *خوانده* می‌شوند | ✅ بله |
| خوانده‌شده توسط | ASP.NET Core، Swagger، EF Core، serializerها | — |
| قیاس | یک یادداشت چسبان روی یک جعبه | ماشینی که جعبه را باز می‌کند |

> [!info] چرا این مهم است
> `[Authorize]` هیچ منطق authorizationی ندارد — یک **نشانگر** است. **middleware/filter** مربوط به authorization نشانگر را می‌خواند و قاعده را اعمال می‌کند. به همین دلیل همان attribute در یک اپ کنسول معمولی هیچ کاری نمی‌کند.

> [!tip] Attributeها cache می‌شوند
> نمونه‌های attribute یک‌بار ساخته و توسط runtime cache می‌شوند. هرگز state متغیر مربوط به request را در یک attribute ذخیره نکنید.

---

**قبلی:** [[54 - MediatR]] · **بعدی:** [[56 - Identity Service (Part 2)]] · **مرتبط:** [[29 - Attributes]]

#rest-api/attributes
