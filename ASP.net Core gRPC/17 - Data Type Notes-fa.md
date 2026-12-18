---
title: نکات نوع داده
lang: fa
dir: rtl
chapter: 17
section: Message Flow و انواع داده
tags:
  - grpc
  - protobuf
  - encoding
  - data-types
created: 2026-11-14
---

> [!abstract] فصل ۱۷ — Message Flow و انواع داده
> چهار واقعیت encoding که schema شما را تعیین می‌کند: **اعداد منفی گران‌ترند**، **typeهای `fixed` هزینهٔ ثابت دارند**، **stringها UTF-8 با محدودیت ۲³² هستند**، و **دادهٔ دودویی `ByteString` است**.

# ۱۷ — نکات نوع داده

## ۱. اعداد منفی: از `sint32` / `sint64` استفاده کنید

> encoding استاندارد برای **`int32`** و **`int64`** وقتی با مقادیر علامت‌دار کار می‌کنید **ناکارآمد است**. اگر فیلد شما احتمالاً **شامل اعداد منفی است، به‌جایش از `sint32` یا `sint64` استفاده کنید**. این typeها به‌ترتیب به typeهای **`int`** و **`long`** در C# نگاشت می‌شوند.

```text
   int32  =  -1   →  varint of 2^64-1  →  10 bytes
   sint32 =  -1   →  zig-zag           →   1 byte   (0x01)

   zig-zag:  0 → 0,  -1 → 1,  1 → 2,  -2 → 3,  2 → 4 ...
```

| محتوای فیلد | بهترین type | بایت برای `-1` |
| ------------- | --------- | -------------- |
| idها، شمارش‌ها (مثبت) | `int32` | — (هرگز منفی نیست) |
| offsetها، deltaها، دماها | **`sint32`** | **۱** |
| همان، ۶۴ بیتی | **`sint64`** | **۱** |
| `int32` اشتباه استفاده شود | `int32` | **۱۰** ❌ |

> [!warning] باگ ۱۰ بایتی
> فیلدی که *معمولاً* مثبت است اما *گاهی* `-1` می‌شود، هر بار که منفی است **۱۰ بایت** هزینه دارد. در یک stream پرحجم این یک regression قابل اندازه‌گیری است — و در code review نامرئی است.

## ۲. typeهای `fixed`: اندازهٔ ثابت

> فیلدهای **`fixed`** **همیشه همان تعداد بایت را استفاده می‌کنند، هر چه مقدار باشد**. این رفتار **serialization و deserialization را برای مقادیر بزرگ‌تر سریع‌تر می‌کند**.

| نوع | اندازه | نوع C# | چه وقت انتخابش کن… |
| ---- | ---- | ------- | ------------- |
| `fixed32` | ۴ بایت | `uint` | مقادیر معمولاً > 2²¹ |
| `fixed64` | ۸ بایت | `ulong` | مقادیر معمولاً > 2²⁸ |
| `sfixed32` | ۴ بایت | `int` | علامت‌دار، بزرگی زیاد |
| `sfixed64` | ۸ بایت | `long` | علامت‌دار، بزرگی زیاد |

```text
   small value (e.g. 5):   varint 1 byte   <  fixed32 4 bytes
   large value (e.g. 4e9): varint 5 bytes  >  fixed32 4 bytes
```

## ۳. stringها UTF-8 هستند، حداکثر ۲³² بایت

> stringهای Protobuf با **UTF-8** (یا 7-bit ASCII) کدگذاری می‌شوند. طول کدگذاری‌شده **نمی‌تواند بزرگ‌تر از 2³² باشد** *(متن منبع «232» چاپ کرده که برشِ 2³² است)*.

| قاعده | پیامد |
| ---- | ----------- |
| **فقط UTF-8** | دنباله‌های بایت نامعتبر توسط بیشتر runtimeها رد می‌شوند — هرگز بایت‌های دلخواه را در `string` ذخیره نکنید |
| **≤ 2³² بایت** (~۴ GiB) | یک پیام نمی‌تواند بزرگ‌تر از آن باشد که پیشوند طول ۴ بایتی اجازه می‌دهد |
| **طول دوباره encode می‌شود** | متن غیر-ASCII به ازای هر کاراکتر ۲–۴ بایت می‌گیرد |

> [!danger] محدودیت عملی پیام
> محدودیت پیش‌فرض **حداکثر اندازهٔ پیام دریافتی در gRPC برابر ۴ MB است**، نه ۴ GiB. باینری‌های بزرگ جایشان در **streaming** است ([[24 - Streaming in gRPC]]) یا در blob storage با یک فیلد ارجاع — نه در یک پیام.

## ۴. `bytes` ↔ `ByteString`

> runtime پروتوباف نوع **`ByteString`** را فراهم می‌کند که به‌راحتی **به و از آرایه‌های `byte[]` در C#** نگاشت می‌شود.

```csharp
using Google.Protobuf;

byte[] raw = File.ReadAllBytes("thumb.png");

var message = new Product { Thumbnail = ByteString.CopyFrom(raw) };
byte[] back  = message.Thumbnail.ToByteArray();

// also: ByteString.CopyFrom(Stream), UnsafeByteOperations.UnsafeWrap(ReadOnlyMemory<byte>)
```

> [!info] `ByteString` تغییرناپذیر است
> برخلاف `byte[]`، یک `ByteString` پس از ساخته‌شدن قابل تغییر نیست — که آن را برای به‌اشتراک‌گذاری، hash و ارسال بدون کپی دفاعی امن می‌کند. `UnsafeByteOperations` وقتی می‌توانید تضمین کنید بافر تغییر نمی‌کند، کپی را رد می‌کند.

## جمع‌بندی

| سؤال | پاسخ |
| -------- | ------ |
| آیا عدد می‌تواند منفی باشد؟ | → **`sint32` / `sint64`** |
| آیا بزرگ و با اندازهٔ ثابت است (hash، checksum)؟ | → **`fixed64`** |
| آیا متن است؟ | → **`string`** (UTF-8، ≤ ۴ MB در gRPC) |
| آیا دودویی است؟ | → **`bytes`** / `ByteString` (هرگز `string`) |
| آیا `Guid` است؟ | → **`string`** ([[15 - Data Type Guid]]) |

---

**قبلی:** [[16 - Data Type Nullable]] · **فهرست:** [[00 - Index]] · **بعدی:** [[18 - Empty in gRPC]]

#grpc/encoding
