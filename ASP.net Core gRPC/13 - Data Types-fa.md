---
title: انواع داده
lang: fa
dir: rtl
chapter: 13
section: Message Flow و انواع داده
tags:
  - grpc
  - protobuf
  - data-types
created: 2026-11-14
---

> [!abstract] فصل ۱۳ — Message Flow و انواع داده
> **انواع scalar** در Protobuf و معادل‌های C# آن‌ها. Protobuf مجموعه‌ای عمداً کوچک دارد — و هر یک به یک نوع بومی .NET نگاشت می‌شوند.

# ۱۳ — انواع داده

## انواع scalar

> **انواع scalar** در Protobuf هنگام تولید کد، یک‌به‌یک به انواع بومی C# نگاشت می‌شوند. جدول مطالب منبع، تمیز شده:

| نوع Protobuf | نوع C# | توضیح |
| ------------- | ------- | ----- |
| `double` | `double` | نقطهٔ شناور ۶۴ بیتی |
| `float` | `float` | نقطهٔ شناور ۳۲ بیتی |
| `int32` | `int` | طول متغیر؛ **برای اعداد منفی ناکارآمد** |
| `int64` | `long` | طول متغیر؛ **برای اعداد منفی ناکارآمد** |
| `uint32` | `uint` | بدون علامت |
| `uint64` | `ulong` | بدون علامت |
| `sint32` | `int` | کدگذاری **zig-zag** — برای منفی‌ها استفاده کن |
| `sint64` | `long` | کدگذاری **zig-zag** — برای منفی‌ها استفاده کن |
| `fixed32` | `uint` | همیشه ۴ بایت |
| `fixed64` | `ulong` | همیشه ۸ بایت |
| `sfixed32` | `int` | همیشه ۴ بایت |
| `sfixed64` | `long` | همیشه ۸ بایت |
| `bool` | `bool` | `true` / `false` |
| `string` | `string` | **UTF-8**، باید متن معتبر باشد |
| `bytes` | `ByteString` | دادهٔ دودویی دلخواه |

## چطور جدول را بخوانیم

> [!info] سه خانواده
> - **طول متغیر** (`int32`، `int64`، `uint32`، `uint64`، `sint32`، `sint64`) — برای اعداد کوچک ارزان، برای بزرگ‌ها گران.
> - **عرض ثابت** (`fixed32/64`، `sfixed32/64`) — همیشه ۴ یا ۸ بایت، مستقل از مقدار.
> - **ساده** (`bool`، `string`، `bytes`) — یک نگاشت بدیهی.

```protobuf
syntax = "proto3";

message Measurements {
  double  temperature = 1;
  float   humidity    = 2;
  int32   sampleCount = 3;   // positive values
  sint32  offset      = 4;   // may be negative — zig-zag
  fixed64 checksum    = 5;   // always 8 bytes
  bool    isValid     = 6;
  string  label       = 7;
  bytes   thumbnail   = 8;
}
```

> [!tip] انتخاب نوع
> - شمارش‌ها، idها، اندازه‌هایی که **عمدتاً کوچک و مثبت‌اند** → `int32` / `int64`.
> - مقادیری که **اغلب منفی‌اند** (offsetها، deltaها) → **`sint32` / `sint64`**.
> - مقادیری که **بزرگ و با اندازهٔ ثابت‌اند** (hashها، checksumها) → **`fixed64`**.
> - هر چیزی که **متن نیست** → **`bytes`**، هرگز `string`.

> [!note] بعدی
> `DateTime`، `TimeSpan` و امثالشان در این جدول **نیستند** — آن‌ها از *Well Known Types* گوگل می‌آیند: [[14 - Data Types (Well Known Types)]].

---

**قبلی:** [[12 - Client Server Message Flow]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - Data Types (Well Known Types)]]

#grpc/data-types
