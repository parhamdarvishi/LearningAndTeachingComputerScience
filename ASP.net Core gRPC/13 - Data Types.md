---
title: Data Types
chapter: 13
section: Message Flow and Data Types
tags:
  - grpc
  - protobuf
  - data-types
created: 2026-11-14
---

> [!abstract] Chapter 13 — Message Flow and Data Types
> The **scalar types** of Protobuf and their C# equivalents. Protobuf has a deliberately small set — and every one of them maps to a native .NET type.

# 13 — Data Types

## The scalar types

> The Protobuf **scalar types** map one-to-one onto native C# types when code is generated. The source material's table, cleaned up:

| Protobuf type | C# type | Notes |
| ------------- | ------- | ----- |
| `double` | `double` | 64-bit floating point |
| `float` | `float` | 32-bit floating point |
| `int32` | `int` | variable-length; **inefficient for negatives** |
| `int64` | `long` | variable-length; **inefficient for negatives** |
| `uint32` | `uint` | unsigned |
| `uint64` | `ulong` | unsigned |
| `sint32` | `int` | **zig-zag** encoding — use for negatives |
| `sint64` | `long` | **zig-zag** encoding — use for negatives |
| `fixed32` | `uint` | always 4 bytes |
| `fixed64` | `ulong` | always 8 bytes |
| `sfixed32` | `int` | always 4 bytes |
| `sfixed64` | `long` | always 8 bytes |
| `bool` | `bool` | `true` / `false` |
| `string` | `string` | **UTF-8**, must be valid text |
| `bytes` | `ByteString` | arbitrary binary data |

## How to read the table

> [!info] Three families
> - **Variable-length** (`int32`, `int64`, `uint32`, `uint64`, `sint32`, `sint64`) — cheap for small numbers, expensive for big ones.
> - **Fixed-width** (`fixed32/64`, `sfixed32/64`) — always 4 or 8 bytes, regardless of value.
> - **Simple** (`bool`, `string`, `bytes`) — one obvious mapping.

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

> [!tip] Choosing a type
> - Counts, ids, sizes that are **mostly small and positive** → `int32` / `int64`.
> - Values that are **often negative** (offsets, deltas) → **`sint32` / `sint64`**.
> - Values that are **large and fixed size** (hashes, checksums) → **`fixed64`**.
> - Anything that is **not text** → **`bytes`**, never `string`.

> [!note] Next
> `DateTime`, `TimeSpan` and friends are **not** in this table — they come from Google's *Well Known Types*: [[14 - Data Types (Well Known Types)]].

---

**Prev:** [[12 - Client Server Message Flow]] · **Index:** [[00 - Index]] · **Next:** [[14 - Data Types (Well Known Types)]]

#grpc/data-types
