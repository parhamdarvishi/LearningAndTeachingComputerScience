---
title: Empty in gRPC
chapter: 18
section: Message Flow and Data Types
tags:
  - grpc
  - protobuf
  - empty
created: 2026-11-14
---

> [!abstract] Chapter 18 — Message Flow and Data Types
> A method that takes **no parameters** or **returns nothing** still needs a message type. That type is **`google.protobuf.Empty`**.

# 18 — Empty in gRPC

## The rule

> Every gRPC method **must declare a request type and a response type**. There is **no `void`**. When one side carries no data, use Google's **`google.protobuf.Empty`**.

```protobuf
syntax = "proto3";

import "google/protobuf/empty.proto";

service HealthCheck {
  rpc Ping      (google.protobuf.Empty) returns (google.protobuf.Empty);
  rpc GetStatus (google.protobuf.Empty) returns (StatusReply);
  rpc Rebuild   (RebuildRequest)        returns (google.protobuf.Empty);
}
```

## Implementing it in C#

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

## Calling it from C#

```csharp
var client = new HealthCheck.HealthCheckClient(channel);

await client.PingAsync(new Empty());          // no data in, no data out
```

## Why not a custom `Empty`?

| Approach | Verdict |
| -------- | ------- |
| `google.protobuf.Empty` | ✅ **standard**, 0 bytes on the wire, understood by every tool |
| `message Empty {}` (your own) | ⚠️ works, but is a *different* type — tools and other teams expect the standard one |
| `void` / no parameter | ❌ not expressible in Protobuf |

> [!tip] Errors are not “empty”
> An empty response means **success with no payload**. A failure is expressed through **`grpc-status`** and an exception — never by returning `Empty` (see [[12 - Client Server Message Flow]]).

> [!warning] Empty request ≠ “anything is valid”
> If a method takes `Empty` today and later needs a parameter, adding it is a **breaking change** for the method signature. When you suspect growth, define a **named request message** from the start — even if it is empty for now.

```protobuf
// future-proof: adding fields later is backward compatible
message RebuildRequest {
  // reserved for later: bool force = 1;
}
```

---

**Prev:** [[17 - Data Type Notes]] · **Index:** [[00 - Index]] · **Next:** [[19 - gRPCurl]]

#grpc/protobuf
