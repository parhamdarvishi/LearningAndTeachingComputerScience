---
title: JSON vs Protobuf
chapter: 11
section: Protocol Buffers
tags:
  - grpc
  - protobuf
  - json
  - serialization
created: 2026-11-14
---

> [!abstract] Chapter 11 — Protocol Buffers
> *Translated from the source.* Moving data between programs is a permanent concern in every project. This chapter compares the two common formats — **JSON** and **Protobuf** — and explains **serialization**, **deserialization**, **compatibility** and **performance**.

# 11 — JSON vs Protobuf

## The problem, in English

> Every project has to move data around — either **server-to-server** or **client-to-server** — so we must choose a format and an approach. Data volume and the efficiency of the transport method matter, and the **data format** has to be decided too. Two formats are by far the most common: **JSON** (JavaScript Object Notation) and **XML** (Extensible Markup Language).

We know that this movement of information needs **serialization**, and we must then be sure about **deserialization** — how the receiver turns the bytes back into the same **type** in the same program. **Compatibility** also matters: if the data format changes, the application must not break.

For that reason the comparison is between **Protobuf** and **JSON** — JSON being extremely common for **client–server** traffic. Comparing the two gives a much clearer picture of **performance** and of **when to use which**.

## Those terms

| Term | Meaning |
| ---- | ------- |
| **Serialization** | Turning an in-memory object into a **byte stream** |
| **Deserialization** | Turning that **byte stream** back into the original type |
| **Compatibility** | Old and new versions of the schema can talk to each other |
| **Payload size** | How many bytes travel over the network |
| **Throughput / CPU** | How much work the serializer costs per message |

## Use cases

> [!example] When to use JSON
> - For **small amounts of data**.
> - When the payload must be **opened and inspected** by a human or a tool.
> - When the **contents of the messages differ from each other** (free-form, varying shape).

> [!example] When to use Protobuf
> - When the **volume of data being sent is large**.
> - When the messages have a **similar structure but different values**.
> - When **performance is critical**.

| Criterion | **JSON** | **Protobuf** |
| --------- | -------- | ------------ |
| Format | text (UTF-8) | **binary** |
| Readable by a human | ✅ yes | ❌ needs a decoder |
| Schema | none (or OpenAPI, descriptive) | **`.proto`, enforced** |
| Payload size | baseline (≈ 100 %) | **≈ 30–50 %** of JSON |
| Parse cost | string parsing, allocations | **field-number driven, near zero-copy** |
| Schema evolution | tolerant but untyped | **field numbers + `reserved`** |
| Browser support | native | via **gRPC-Web** |
| Debugging | trivial | tooling required |

## The same message, both ways

```json
{
  "id": "3f0c2b8e-1d4a-4a1f-9a51-8f0c2b8e1d4a",
  "name": "Pen",
  "desc": "Blue ink",
  "price": 1.5
}
```

```text
Protobuf (conceptual wire layout)

  field 1 (id)    : tag 0A, length 24, bytes of the GUID
  field 2 (name)  : tag 12, length 03, "Pen"
  field 3 (desc)  : tag 1A, length 08, "Blue ink"
  field 4 (price) : tag 25, 4 bytes of the float
```

> [!info] Why it is smaller
> Protobuf sends **numbers, not names**. `"name"` costs 4 bytes of text in every message; the tag `0x12` costs **1 byte**. Multiply by millions of messages and the saving is structural, not incidental.

## Compatibility demo

> [!tip] Protobuf is *designed* for change
> ```protobuf
> // v1
> message Product { string id = 1; string name = 2; }
>
> // v2 — new field, new number: old clients ignore it, new clients default it
> message Product { string id = 1; string name = 2; float price = 4; }
>
> // v3 — removing a field: reserve the number AND the name
> message Product {
>   reserved 3;
>   reserved "desc";
>   string id = 1; string name = 2; float price = 4;
> }
> ```
> JSON has no equivalent guarantee: a renamed key silently becomes `undefined` / `null`.

> [!warning] The catch
> Protobuf compatibility protects the **wire**, not the **meaning**. Changing `price` from `float` to `double` or from `string` to `int32` **is** a breaking change — see [[17 - Data Type Notes]].

> [!note] Next
> Where the bytes actually travel: [[12 - Client Server Message Flow]].

---

**Prev:** [[10 - Protocol Buffer File]] · **Index:** [[00 - Index]] · **Next:** [[12 - Client Server Message Flow]]

#grpc/serialization
