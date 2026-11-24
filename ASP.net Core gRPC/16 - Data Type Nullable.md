---
title: Data Type Nullable
chapter: 16
section: Message Flow and Data Types
tags:
  - grpc
  - protobuf
  - nullable
  - data-types
created: 2026-11-14
---

> [!abstract] Chapter 16 — Message Flow and Data Types
> Protobuf scalars are **never null**. When your domain needs to distinguish *absent* from *zero*, use `optional` (proto3 presence → `HasX`) or Protobuf's **wrapper types** — which compile to `int?`, `double?`, `bool?`.

# 16 — Data Type Nullable

## The problem

> The Protobuf **code generation for C#** uses the **native types** — such as `int` for `int32`. So the **values are always included and can't be null**.

> For values that require **explicit null** — such as using **`int?`** in your C# code — Protobuf **“Well Known Types”** include **wrappers** that are compiled to **nullable C# types**.

## The wrapper mapping

| C# type | Protobuf wrapper |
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

## Two ways to express null

> [!example] Option A — `optional` (proto3 field presence)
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

> [!example] Option B — wrapper types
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

> [!warning] `optional` does **not** make the C# property nullable
> Verified against the current `Grpc.Tools`: `optional float price = 2;` is generated as a **`float Price`** property plus a **`bool HasPrice`** flag — **not** `float?`. `optional` preserves **presence on the wire**; converting that to `float?` is your job:
> ```csharp
> public float? PriceOrNull => product.HasPrice ? product.Price : null;
> ```
> If you want a genuinely nullable C# property straight from the generator, use a **wrapper type** (Option B).

## Presence vs default — the distinction that matters

| Value in the message | `optional` **(generated)** | wrapper **(generated)** | plain scalar |
| -------------------- | ------------------------- | ----------------------- | ------------ |
| field omitted | `Price` = 0, **`HasPrice` = false** | **`Price` = `null`** | `0` (default) |
| field set to zero | `Price` = 0, **`HasPrice` = true** | **`Price` = 0** | `0` (default) |
| Can you tell them apart? | ✅ yes — via `HasPrice` | ✅ yes — via `null` | ❌ **no** |

> [!warning] `0` is not “no value”
> With a plain `float price = 2;`, the client **cannot distinguish** "price is 0" from "price was never set". For anything where *unknown* is a legitimate business state (a discount, a nullable reference, a “not yet measured” reading), use **`optional`** — or a wrapper when you want `null` in C# directly.

> [!info] Why the wrapper types still exist
> They predate `optional` in proto3 and remain common in codebases and gRPC tutorials. `optional` is the cleaner, cheaper choice for new schemas: it needs **no import**, adds **no nested message**, and keeps the field a **value type** on the wire.

> [!tip] Strings and messages are already nullable
> Any **message-typed field is a reference type** in C#, so `Product?` needs no wrapper at all. `string` fields are generated as `string` and **never null** (they read `""`); use `optional string` if you truly must distinguish *empty* from *absent*.

> [!note] Next
> The remaining encoding gotchas — negatives, fixed-width, UTF-8 limits, `ByteString`: [[17 - Data Type Notes]].

---

**Prev:** [[15 - Data Type Guid]] · **Index:** [[00 - Index]] · **Next:** [[17 - Data Type Notes]]

#grpc/data-types
