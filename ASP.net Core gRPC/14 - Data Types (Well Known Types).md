---
title: Data Types (Well Known Types)
chapter: 14
section: Message Flow and Data Types
tags:
  - grpc
  - protobuf
  - data-types
created: 2026-11-14
---

> [!abstract] Chapter 14 — Message Flow and Data Types
> The native scalar types **do not provide date and time**. Google's **“Well Known Types”** extensions fill the gap — with code generation and runtime support on every platform.

# 14 — Data Types (Well Known Types)

## The gap

> The native **scalar types** don't provide for **date and time** values, equivalent to C#'s **`DateTimeOffset`**, **`DateTime`** and **`TimeSpan`**. You can specify these types by using some of Google's **“Well Known Types”** extensions. These extensions provide **code generation** and **runtime support** for complex field types across the supported platforms.

## The date and time mapping

| C# type | Protobuf Well Known Type |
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

## Using it from C#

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

> [!warning] Timestamp is always UTC
> `google.protobuf.Timestamp` stores **seconds + nanos since the Unix epoch, in UTC**. `Timestamp.FromDateTime` **requires a `DateTime` with `Kind == Utc`** (or it truncates the offset). Convert on the boundary, not in the middle of your domain.

> [!info] The rest of the family
> Well Known Types also include `Any`, `Struct`, `Value`, `ListValue`, `FieldMask`, `Empty`, `StringValue`, `BytesValue`, `Int32Value`, `Int64Value`, `UInt32Value`, `UInt64Value`, `FloatValue`, `DoubleValue` and `BoolValue`. The wrapper types solve nullability ([[16 - Data Type Nullable]]); `Empty` has its own chapter ([[18 - Empty in gRPC]]).

> [!tip] Precision
> `Timestamp` holds **nanoseconds**; .NET `DateTime` holds **100-nanosecond ticks** (100 ns = 1 tick). The conversion is lossless in the direction .NET → Protobuf for tick-precision values, but sub-tick precision from other platforms is **rounded**.

> [!note] Next
> A type with no Well Known Type at all: [[15 - Data Type Guid]].

---

**Prev:** [[13 - Data Types]] · **Index:** [[00 - Index]] · **Next:** [[15 - Data Type Guid]]

#grpc/data-types
