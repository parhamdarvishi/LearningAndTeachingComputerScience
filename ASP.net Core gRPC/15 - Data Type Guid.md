---
title: Data Type Guid
chapter: 15
section: Message Flow and Data Types
tags:
  - grpc
  - protobuf
  - guid
  - data-types
created: 2026-11-14
---

> [!abstract] Chapter 15 — Message Flow and Data Types
> Protobuf has **no `Guid` type** — and no Well Known Type for it. The correct representation is a **`string`**. It is emphatically **not** `bytes`.

# 15 — Data Type Guid

## The rule

> Protobuf doesn't directly support the **`Guid`** type, known as **`UUID`** on other platforms. There's **no well-known type for it**. The **best approach** is to handle `Guid` values as a **`string`** field.

> [!danger] Do **not** use a `bytes` field for `Guid` values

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

## Why `string` wins

| Reason | Detail |
| ------ | ------ |
| **Interoperable** | Every language, DB driver and log viewer understands the canonical text form |
| **Readable** | `grpcurl`, `gRPCui` and log dumps show a usable value |
| **Unambiguous** | `8-4-4-4-12` hex layout is fixed by RFC; `bytes` layouts differ (`Guid.ToByteArray()` is **mixed-endian** on .NET) |
| **No conversions** | `guid.ToString()` / `Guid.Parse(...)` at the boundary only |

> [!warning] `Guid.ToByteArray()` is a trap
> .NET's `Guid.ToByteArray()` stores the **first three groups little-endian**; Java and most other systems store everything big-endian. Two services that both "just use bytes" will disagree on the same GUID.

## Using it from C#

```csharp
// write
var product = new Product { Id = Guid.NewGuid().ToString() };

// read
if (!Guid.TryParse(reply.Id, out var id))
{
    throw new RpcException(new Status(StatusCode.InvalidArgument, "id is not a Guid"));
}
```

> [!tip] Tighten the contract
> A comment on the field documents intent; validation enforces it:
> ```protobuf
> message ProductID {
>   // Canonical GUID text, e.g. "3f0c2b8e-1d4a-4a1f-9a51-8f0c2b8e1d4a".
>   string value = 1;
> }
> ```
> Anything stronger (a regex in `validation.proto`, or FluentValidation in the service) is the domain layer's job.

> [!info] Same for other “missing” types
> `Uri`, `DateOnly`, `TimeOnly` and `decimal` also have no native Protobuf scalar. `decimal` is usually sent as **`string`** (exactness) or as a scaled `int64`; `DateOnly` as `string` (ISO-8601) or as a `Timestamp` at midnight UTC.

> [!note] Next
> The other direction of the same problem — **when a value must be explicitly null**: [[16 - Data Type Nullable]].

---

**Prev:** [[14 - Data Types (Well Known Types)]] · **Index:** [[00 - Index]] · **Next:** [[16 - Data Type Nullable]]

#grpc/data-types
