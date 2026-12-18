---
title: نوع دادهٔ Nullable
lang: fa
dir: rtl
chapter: 16
section: Message Flow و انواع داده
tags:
  - grpc
  - protobuf
  - nullable
  - data-types
created: 2026-11-14
---

> [!abstract] فصل ۱۶ — Message Flow و انواع داده
> scalarهای Protobuf **هرگز null نیستند**. وقتی دامنهٔ شما باید *غایب* را از *صفر* تشخیص دهد، از `optional` (presence در proto3 → `HasX`) یا **typeهای wrapper** پروتوباف استفاده کنید — که به `int?`، `double?`، `bool?` کامپایل می‌شوند.

# ۱۶ — نوع دادهٔ Nullable

## مسئله

> **تولید کد Protobuf برای C#** از **انواع بومی** استفاده می‌کند — مثل `int` برای `int32`. پس **مقادیر همیشه درج می‌شوند و نمی‌توانند null باشند**.

> برای مقادیری که به **null صریح** نیاز دارند — مثل استفاده از **`int?`** در کد C# — **«Well Known Types»** پروتوباف **wrapperهایی** شامل می‌شوند که به **typeهای nullable در C#** کامپایل می‌شوند.

## نگاشت wrapper

| نوع C# | wrapper پروتوباف |
| ------- | ---------------- |
| `double?` | `google.protobuf.DoubleValue` |
| `float?` | `google.protobuf.FloatValue` |
| `int?` | `google.protobuf.Int32Value` |
| `long?` | `google.protobuf.Int64Value` |
| `uint?` | `google.protobuf.UInt32Value` |
| `ulong?` | `google.protobuf.UInt64Value` |
| `bool?` | `google.protobuf.BoolValue` |
| `string?` | `google.protobuf.StringValue` |
| `byte[]?` | `google.protobuf.BytesValue` |

## دو راه برای بیان null

> [!example] گزینهٔ A — `optional` (presence فیلد در proto3)
> ```protobuf
> syntax = "proto3";
>
> message Product {
>   string id            = 1;
>   optional float price = 2;   // presence tracked → HasPrice in C#
> }
> ```
> ```csharp
> var p = new Product { Id = "p-1" };             // Price reads 0, HasPrice == false
> var q = new Product { Id = "p-2", Price = 0 };   // Price reads 0, HasPrice == true
>
> float? price = p.HasPrice ? p.Price : null;      // ← the explicit-null projection
> ```

> [!example] گزینهٔ B — typeهای wrapper
> ```protobuf
> import "google/protobuf/wrappers.proto";
>
> message Product {
>   string id                        = 1;
>   google.protobuf.FloatValue price = 2;   // → float? in C#
> }
> ```
> ```csharp
> var p = new Product { Id = "p-1", Price = null };   // Price is null
> ```

> [!warning] `optional` خاصیت C# را nullable **نمی‌کند**
> علیه `Grpc.Tools` فعلی تأیید شده: `optional float price = 2;` به‌شکل یک property **`float Price`** به‌علاوهٔ یک پرچم **`bool HasPrice`** تولید می‌شود — **نه** `float?`. `optional` **presence را روی wire** حفظ می‌کند؛ تبدیل آن به `float?` کار شماست:
> ```csharp
> public float? PriceOrNull => product.HasPrice ? product.Price : null;
> ```
> اگر یک property واقعاً nullable در C# را مستقیماً از مولد می‌خواهید، از یک **wrapper type** استفاده کنید (گزینهٔ B).

## Presence در برابر default — تمایزی که مهم است

| مقدار در پیام | `optional` **(تولیدشده)** | wrapper **(تولیدشده)** | scalar ساده |
| -------------------- | ------------------------- | ----------------------- | ------------ |
| فیلد حذف شده | `Price` = 0، **`HasPrice` = false** | **`Price` = `null`** | `0` (پیش‌فرض) |
| فیلد صفر شده | `Price` = 0، **`HasPrice` = true** | **`Price` = 0** | `0` (پیش‌فرض) |
| می‌توانید تشخیص دهید؟ | ✅ بله — با `HasPrice` | ✅ بله — با `null` | ❌ **نه** |

> [!warning] `0` یعنی «بی‌مقدار» نیست
> با یک scalar سادهٔ `float price = 2;`، client **نمی‌تواند تشخیص دهد** «قیمت ۰ است» از «قیمت هرگز تنظیم نشد». برای هر چیزی که در آن *نامعلوم* یک وضعیت business مشروع است (یک تخفیف، یک ارجاع nullable، یک خوانشِ «هنوز اندازه‌گیری نشده»)، از **`optional`** استفاده کنید — یا از wrapper وقتی `null` را مستقیماً در C# می‌خواهید.

> [!info] چرا typeهای wrapper هنوز وجود دارند
> آن‌ها پیش از `optional` در proto3 بودند و در codebaseها و آموزش‌های gRPC رایج مانده‌اند. `optional` برای schemaهای جدید انتخاب تمیزتر و ارزان‌تری است: **بدون import**، **بدون message تودرتو**، و فیلد را روی wire یک **value type** نگه می‌دارد.

> [!tip] stringها و messageها از قبل nullable هستند
> هر **فیلد از نوع message در C# یک reference type است**، پس `Product?` به هیچ wrapperی نیاز ندارد. فیلدهای `string` به‌شکل `string` تولید می‌شوند و **هرگز null نیستند** (مقدار `""` می‌خوانند)؛ اگر واقعاً باید *خالی* را از *غایب* تشخیص دهید، از `optional string` استفاده کنید.

> [!note] بعدی
> بقیهٔ تله‌های encoding — منفی‌ها، عرض ثابت، محدودیت UTF-8، `ByteString`: [[17 - Data Type Notes]].

---

**قبلی:** [[15 - Data Type Guid]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - Data Type Notes]]

#grpc/data-types
