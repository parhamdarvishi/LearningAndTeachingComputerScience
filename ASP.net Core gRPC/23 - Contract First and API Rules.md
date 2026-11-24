---
title: Contract First and API Rules
chapter: 23
section: Contract, Streaming and Recap
tags:
  - grpc
  - contract
  - api-design
created: 2026-11-14
---

> [!abstract] Chapter 23 — Contract, Streaming and Recap
> The source material's short rules section, expanded: **contract first**, **HTTPS is mandatory**, **a message is a DTO**, **PascalCase**, **`Empty` for no payload**, **`repeated` for lists**.

# 23 — Contract First and API Rules

## The rules from the source

> [!quote] From the source
> - Protocol Buffer?
> - **API Contract First**
> - **HTTPS is a must**
> - **Message = DTO**
> - **Message must be Pascal case**
> - **Empty in gRPC**
> - **`repeated`**

Each rule, unpacked:

| Rule | Meaning | Chapter |
| ---- | ------- | ------- |
| **API Contract First** | Write the `.proto` **before** the code; server, client and docs are generated from it | [[06 - What is gRPC (Service Interface)]] |
| **HTTPS is a must** | gRPC in production runs over **TLS** (HTTP/2 + TLS); plain text is for local development only | [[03 - HTTP 1.1 vs HTTP 2]] |
| **Message = DTO** | A `message` is a **data-transfer object** — data only, **no behaviour**, no domain logic | below |
| **PascalCase** | **Message** and **service** names are **`PascalCase`**; **fields** are `snake_case` and appear as `PascalCase` in C# | below |
| **Empty in gRPC** | No `void`: use `google.protobuf.Empty` when a side carries no data | [[18 - Empty in gRPC]] |
| **`repeated`** | There is no array/list type — a collection is `repeated <type>` | below |

## Contract first

```text
  ① design           ② generate            ③ implement            ④ consume
  product.proto  ──►  server base     ──►  ProductInfoService  ──►  client stub
                      client stub          (business logic)        (typed call)
        ▲                                                              │
        └──────────────── the contract is the single source of truth ─┘
```

> [!tip] Why contract first beats code first
> The contract is **language-neutral**, so it survives a rewrite of either side. It also makes **breaking changes visible in review** — a diff of `product.proto` tells the whole story.

## Message = DTO

> [!warning] Keep domain logic out of `message`
> A `message` is **generated** and **serializable**. Never put validation rules, invariants or behaviour there — map it to a **domain model** in the service layer.

```csharp
// ✅ DTO generated from the .proto, mapped to the domain
public override Task<ProductID> AddProduct(Product request, ServerCallContext context)
{
    var domain = new Domain.Product(
        id:    Guid.NewGuid(),
        name:  request.Name,
        price: (decimal)request.Price);

    _repository.Add(domain);                       // domain rules live here

    return Task.FromResult(new ProductID { Value = domain.Id.ToString() });
}
```

## Pascal case

```protobuf
service ProductInfo {          // ✅ PascalCase service
  rpc AddProduct (Product) returns (ProductID);   // ✅ PascalCase rpc
}

message Product {              // ✅ PascalCase message
  string id    = 1;            // snake_case field → C#: Id
  string name  = 2;            //                 → C#: Name
}
```

| Element | Style | C# result |
| ------- | ----- | --------- |
| `service` | **PascalCase** | `ProductInfo` (nested class) |
| `rpc` method | **PascalCase** | `AddProductAsync` on the client |
| `message` | **PascalCase** | `Product` |
| field | `snake_case` | `PascalCase` property **automatically** |

## `repeated` — lists

```protobuf
message ProductList {
  repeated Product products = 1;   // → ReplicatedField<Product> "Products" in C#
}

message Filter {
  repeated string tags = 1;         // → RepeatedField<string>
}
```

```csharp
var list = new ProductList();
list.Products.Add(new Product { Id = "p-1", Name = "Pen" });   // read-only collection
```

> [!info] `repeated` is always a collection
> In C# a `repeated` field is generated as a **read-only `RepeatedField<T>`**. You **add** to it; you never assign a new list. Adding a value to a repeated field is **backward compatible** — that is why it is the standard way to model “many”.

> [!danger] Field numbers are forever
> `repeated` does **not** change the number. Once `products = 1` ships, the number `1` belongs to that field for the life of the API — see [[07 - Service Definition]].

---

**Prev:** [[22 - Protocol Buffer]] · **Index:** [[00 - Index]] · **Next:** [[24 - Streaming in gRPC]]

#grpc/api-design
