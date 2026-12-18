---
title: انواع داده (Well Known Types)
lang: fa
dir: rtl
chapter: 14
section: Message Flow و انواع داده
tags:
  - grpc
  - protobuf
  - data-types
created: 2026-11-14
---

> [!abstract] فصل ۱۴ — Message Flow و انواع داده
> انواع scalar بومی **تاریخ و زمان را فراهم نمی‌کنند**. افزونه‌های **«Well Known Types»** گوگل این شکاف را پر می‌کنند — همراه با تولید کد و پشتیبانی runtime روی هر پلتفرم.

# ۱۴ — انواع داده (Well Known Types)

## شکاف

> انواع **scalar** بومی برای مقادیر **تاریخ و زمان**، معادل `DateTimeOffset`، `DateTime` و `TimeSpan` در C#، چیزی فراهم نمی‌کنند. می‌توانید این typeها را با استفاده از برخی افزونه‌های **«Well Known Types»** گوگل مشخص کنید. این افزونه‌ها **تولید کد** و **پشتیبانی runtime** برای typeهای فیلد پیچیده در پلتفرم‌های پشتیبانی‌شده فراهم می‌کنند.

## نگاشت تاریخ و زمان

| نوع C# | Protobuf Well Known Type |
| ------- | ------------------------ |
| `DateTimeOffset` | `google.protobuf.Timestamp` |
| `DateTime` | `google.protobuf.Timestamp` |
| `TimeSpan` | `google.protobuf.Duration` |

```protobuf
syntax = "proto3";

import "google/protobuf/timestamp.proto";
import "google/protobuf/duration.proto";

message Order {
  string                    id         = 1;
  google.protobuf.Timestamp createdAt  = 2;   // → DateTimeOffset
  google.protobuf.Duration  ttl        = 3;   // → TimeSpan
}
```

## استفاده از C#

```csharp
using Google.Protobuf.WellKnownTypes;

var order = new Order
{
    Id        = "ord-1",
    CreatedAt = Timestamp.FromDateTime(DateTime.UtcNow),
    Ttl       = Duration.FromTimeSpan(TimeSpan.FromHours(2))
};

// back out again
DateTime createdAtUtc = order.CreatedAt.ToDateTime();
TimeSpan ttl          = order.Ttl.ToTimeSpan();
```

> [!warning] Timestamp همیشه UTC است
> `google.protobuf.Timestamp` **ثانیه‌ها + نانوثانیه‌ها از epoch یونیکس، در UTC** را ذخیره می‌کند. `Timestamp.FromDateTime` **به `DateTime` با `Kind == Utc` نیاز دارد** (وگرنه offset را قطع می‌کند). تبدیل را در مرز انجام دهید، نه در میانهٔ دامنه‌تان.

> [!info] بقیهٔ خانواده
> Well Known Types همچنین شامل `Any`، `Struct`، `Value`، `ListValue`، `FieldMask`، `Empty`، `StringValue`، `BytesValue`، `Int32Value`، `Int64Value`، `UInt32Value`، `UInt64Value`، `FloatValue`، `DoubleValue` و `BoolValue` است. typeهای wrapper مسئلهٔ nullability را حل می‌کنند ([[16 - Data Type Nullable]])؛ `Empty` فصل خودش را دارد ([[18 - Empty in gRPC]]).

> [!tip] دقت
> `Timestamp` **نانوثانیه** نگه می‌دارد؛ `DateTime` در .NET **تیک‌های ۱۰۰ نانوثانیه‌ای** نگه می‌دارد (۱۰۰ns = ۱ tick). تبدیل در جهت .NET → Protobuf برای مقادیر با دقت tick بی‌اتلاف است، اما دقتِ زیر-tick از پلتفرم‌های دیگر **گرد** می‌شود.

> [!note] بعدی
> نوعی که هیچ Well Known Type ندارد: [[15 - Data Type Guid]].

---

**قبلی:** [[13 - Data Types]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - Data Type Guid]]

#grpc/data-types
