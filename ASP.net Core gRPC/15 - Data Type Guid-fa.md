---
title: نوع دادهٔ Guid
lang: fa
dir: rtl
chapter: 15
section: Message Flow و انواع داده
tags:
  - grpc
  - protobuf
  - guid
  - data-types
created: 2026-11-14
---

> [!abstract] فصل ۱۵ — Message Flow و انواع داده
> Protobuf نوع **`Guid`** ندارد — و Well Known Typeی هم برایش نیست. نمایش درست یک **`string`** است. و قطعاً **نه** `bytes`.

# ۱۵ — نوع دادهٔ Guid

## قاعده

> Protobuf مستقیماً از نوع **`Guid`** که در پلتفرم‌های دیگر **`UUID`** نامیده می‌شود پشتیبانی نمی‌کند. **هیچ نوع well-knownی برایش نیست**. **بهترین رویکرد** این است که مقادیر `Guid` را به‌شکل یک فیلد **`string`** مدیریت کنیم.

> [!danger] برای مقادیر `Guid` از فیلد `bytes` استفاده **نکنید**

```protobuf
// ✅ correct
message Product {
  string id = 1;          // "3f0c2b8e-1d4a-4a1f-9a51-8f0c2b8e1d4a"
}

// ❌ wrong — byte order becomes ambiguous across platforms and languages
message ProductBad {
  bytes id = 1;
}
```

## چرا `string` برنده است

| دلیل | جزئیات |
| ------ | ------ |
| **قابل هم‌کاری (Interoperable)** | هر زبان، درایور پایگاه داده و log viewer شکل متنی متعارف را می‌فهمد |
| **خوانا** | `grpcurl`، `gRPCui` و dumpهای log مقدار قابل استفاده‌ای نشان می‌دهند |
| **بی‌ابهام** | چیدمان hex `8-4-4-4-12` را RFC ثابت کرده؛ چیدمان `bytes` فرق دارد (`Guid.ToByteArray()` در .NET **mixed-endian** است) |
| **بدون تبدیل** | فقط `guid.ToString()` / `Guid.Parse(...)` در مرز |

> [!warning] `Guid.ToByteArray()` یک تله است
> `Guid.ToByteArray()` در .NET **سه گروه اول را little-endian** ذخیره می‌کند؛ Java و بیشتر سیستم‌های دیگر همه را big-endian ذخیره می‌کنند. دو سرویسی که هر دو «فقط از bytes استفاده می‌کنند» روی یک GUID با هم اختلاف پیدا می‌کنند.

## استفاده از C#

```csharp
// write
var product = new Product { Id = Guid.NewGuid().ToString() };

// read
if (!Guid.TryParse(reply.Id, out var id))
{
    throw new RpcException(new Status(StatusCode.InvalidArgument, "id is not a Guid"));
}
```

> [!tip] قرارداد را سخت‌تر کن
> یک comment روی فیلد، قصد را مستند می‌کند؛ اعتبارسنجی آن را اجرا می‌کند:
> ```protobuf
> message ProductID {
>   // Canonical GUID text, e.g. "3f0c2b8e-1d4a-4a1f-9a51-8f0c2b8e1d4a".
>   string value = 1;
> }
> ```
> هر چیز قوی‌تر (یک regex در `validation.proto` یا FluentValidation در سرویس) کار لایهٔ دامنه است.

> [!info] همین برای دیگر typeهای «گمشده»
> `Uri`، `DateOnly`، `TimeOnly` و `decimal` هم scalar بومی در Protobuf ندارند. `decimal` معمولاً به‌شکل **`string`** (دقت) یا `int64` مقیاس‌شده فرستاده می‌شود؛ `DateOnly` به‌شکل `string` (ISO-8601) یا `Timestamp` در نیمه‌شب UTC.

> [!note] بعدی
> جهت دیگر همان مسئله — **وقتی یک مقدار باید صریحاً null باشد**: [[16 - Data Type Nullable]].

---

**قبلی:** [[14 - Data Types (Well Known Types)]] · **فهرست:** [[00 - Index]] · **بعدی:** [[16 - Data Type Nullable]]

#grpc/data-types
