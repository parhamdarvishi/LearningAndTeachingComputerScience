---
title: Empty در gRPC
lang: fa
dir: rtl
chapter: 18
section: Message Flow و انواع داده
tags:
  - grpc
  - protobuf
  - empty
created: 2026-11-14
---

> [!abstract] فصل ۱۸ — Message Flow و انواع داده
> متدی که **پارامتر نمی‌گیرد** یا **چیزی برنمی‌گرداند** هم به یک نوع پیام نیاز دارد. آن نوع **`google.protobuf.Empty`** است.

# ۱۸ — Empty در gRPC

## قاعده

> هر متد gRPC **باید یک نوع request و یک نوع response اعلام کند**. **`void` وجود ندارد**. وقتی یک سمت داده‌ای حمل نمی‌کند، از **`google.protobuf.Empty`** گوگل استفاده کنید.

```protobuf
syntax = "proto3";

import "google/protobuf/empty.proto";

service HealthCheck {
  rpc Ping      (google.protobuf.Empty) returns (google.protobuf.Empty);
  rpc GetStatus (google.protobuf.Empty) returns (StatusReply);
  rpc Rebuild   (RebuildRequest)        returns (google.protobuf.Empty);
}
```

## پیاده‌سازی در C#

```csharp
using Google.Protobuf.WellKnownTypes;

public class HealthCheckService : HealthCheck.HealthCheckBase
{
    public override Task<Empty> Ping(Empty request, ServerCallContext context)
        => Task.FromResult(new Empty());

    public override Task<Empty> Rebuild(RebuildRequest request, ServerCallContext context)
    {
        // ... work ...
        return Task.FromResult(new Empty());
    }
}
```

## فراخوانی از C#

```csharp
var client = new HealthCheck.HealthCheckClient(channel);

await client.PingAsync(new Empty());          // no data in, no data out
```

## چرا `Empty` سفارشی نه؟

| رویکرد | داوری |
| -------- | ------- |
| `google.protobuf.Empty` | ✅ **استاندارد**، ۰ بایت روی wire، برای هر ابزاری شناخته‌شده |
| `message Empty {}` (مال خودتان) | ⚠️ کار می‌کند، اما یک type *متفاوت* است — ابزارها و تیم‌های دیگر نوع استاندارد را انتظار دارند |
| `void` / بدون پارامتر | ❌ در Protobuf قابل بیان نیست |

> [!tip] خطاها «empty» نیستند
> پاسخ empty یعنی **موفقیت بدون payload**. خطا از طریق **`grpc-status`** و یک exception بیان می‌شود — هرگز نه با برگرداندن `Empty` (ببینید [[12 - Client Server Message Flow]]).

> [!warning] درخواست Empty ≠ «هر چیزی معتبر است»
> اگر متدی امروز `Empty` می‌گیرد و بعداً به پارامتر نیاز پیدا می‌کند، افزودن آن **breaking change** برای امضای متد است. وقتی احتمال رشد را می‌دهید، از همان ابتدا یک **request message نام‌دار** تعریف کنید — حتی اگر الان خالی است.

```protobuf
// future-proof: adding fields later is backward compatible
message RebuildRequest {
  // reserved for later: bool force = 1;
}
```

---

**قبلی:** [[17 - Data Type Notes]] · **فهرست:** [[00 - Index]] · **بعدی:** [[19 - gRPCurl]]

#grpc/protobuf
