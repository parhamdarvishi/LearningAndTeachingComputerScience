---
title: Data Type Notes
chapter: 17
section: Message Flow and Data Types
tags:
  - grpc
  - protobuf
  - encoding
  - data-types
created: 2026-11-14
---

> [!abstract] Chapter 17 — Message Flow and Data Types
> Four encoding facts that decide your schema: **negative numbers cost more**, **`fixed` types cost the same**, **strings are UTF-8 with a 2³² limit**, and **binary data is `ByteString`**.

# 17 — Data Type Notes

## 1. Negative numbers: use `sint32` / `sint64`

> The standard encoding for **`int32`** and **`int64`** is **inefficient when you're working with signed values**. If your field is likely to **contain negative numbers, use `sint32` or `sint64` instead**. These types map to the C# **`int`** and **`long`** types, respectively.

```text
   int32  =  -1   →  varint of 2^64-1  →  10 bytes
   sint32 =  -1   →  zig-zag           →   1 byte   (0x01)

   zig-zag:  0 → 0,  -1 → 1,  1 → 2,  -2 → 3,  2 → 4 ...
```

| Field content | Best type | Bytes for `-1` |
| ------------- | --------- | -------------- |
| ids, counts (positive) | `int32` | — (never negative) |
| offsets, deltas, temperatures | **`sint32`** | **1** |
| same, 64-bit | **`sint64`** | **1** |
| `int32` used by mistake | `int32` | **10** ❌ |

> [!warning] The 10-byte bug
> A field that is *usually* positive but *occasionally* `-1` costs **10 bytes** every time it is negative. In a high-volume stream that is a measurable regression — and it is invisible in code review.

## 2. `fixed` types: constant size

> The **`fixed`** fields **always use the same number of bytes no matter what the value is**. This behavior makes **serialization and deserialization faster for larger values**.

| Type | Size | C# type | Pick it when… |
| ---- | ---- | ------- | ------------- |
| `fixed32` | 4 bytes | `uint` | values are usually > 2²¹ |
| `fixed64` | 8 bytes | `ulong` | values are usually > 2²⁸ |
| `sfixed32` | 4 bytes | `int` | signed, large magnitude |
| `sfixed64` | 8 bytes | `long` | signed, large magnitude |

```text
   small value (e.g. 5):   varint 1 byte   <  fixed32 4 bytes
   large value (e.g. 4e9): varint 5 bytes  >  fixed32 4 bytes
```

## 3. Strings are UTF-8, max 2³² bytes

> Protobuf strings are **UTF-8** (or 7-bit ASCII) encoded. The encoded length **can't be greater than 2³²** *(the source text prints “232”, which is a truncation of 2³²)*.

| Rule | Consequence |
| ---- | ----------- |
| **UTF-8 only** | Invalid byte sequences are rejected by most runtimes — never store arbitrary bytes in `string` |
| **≤ 2³² bytes** (~4 GiB) | A single message cannot be larger than the 4-byte length prefix allows |
| **Length is re-encoded** | Non-ASCII text takes 2–4 bytes per character |

> [!danger] Practical message limit
> gRPC's default **maximum receive message size is 4 MB**, not 4 GiB. Large binaries belong in **streaming** ([[24 - Streaming in gRPC]]) or in blob storage with a reference field — not in one message.

## 4. `bytes` ↔ `ByteString`

> The Protobuf runtime provides a **`ByteString`** type that maps easily **to and from C# `byte[]` arrays**.

```csharp
using Google.Protobuf;

byte[] raw = File.ReadAllBytes("thumb.png");

var message = new Product { Thumbnail = ByteString.CopyFrom(raw) };
byte[] back  = message.Thumbnail.ToByteArray();

// also: ByteString.CopyFrom(Stream), UnsafeByteOperations.UnsafeWrap(ReadOnlyMemory<byte>)
```

> [!info] `ByteString` is immutable
> Unlike `byte[]`, a `ByteString` cannot be mutated after creation — which makes it safe to share, hash and send without defensive copies. `UnsafeByteOperations` skips the copy when you can guarantee the buffer is not modified.

## Putting it together

| Question | Answer |
| -------- | ------ |
| Can the number be negative? | → **`sint32` / `sint64`** |
| Is it large and fixed-size (hash, checksum)? | → **`fixed64`** |
| Is it text? | → **`string`** (UTF-8, ≤ 4 MB in gRPC) |
| Is it binary? | → **`bytes`** / `ByteString` (never `string`) |
| Is it a `Guid`? | → **`string`** ([[15 - Data Type Guid]]) |

---

**Prev:** [[16 - Data Type Nullable]] · **Index:** [[00 - Index]] · **Next:** [[18 - Empty in gRPC]]

#grpc/encoding
