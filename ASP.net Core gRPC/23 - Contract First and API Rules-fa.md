---
title: Contract First و قواعد API
lang: fa
dir: rtl
chapter: 23
section: قرارداد، Streaming و مرور
tags:
  - grpc
  - contract
  - api-design
created: 2026-11-14
---

> [!abstract] فصل ۲۳ — قرارداد، Streaming و مرور
> بخش قواعد کوتاه منبع، بسط‌داده‌شده: **contract first**، **HTTPS الزامی است**، **پیام یک DTO است**، **PascalCase**، **`Empty` برای بدون payload**، **`repeated` برای فهرست‌ها**.

# ۲۳ — Contract First و قواعد API

## قواعد منبع

> [!quote] از منبع
> - Protocol Buffer؟
> - **API Contract First**
> - **HTTPS الزامی است**
> - **Message = DTO**
> - **Message باید PascalCase باشد**
> - **Empty در gRPC**
> - **`repeated`**

هر قاعده، بازشده:

| قاعده | معنا | فصل |
| ---- | ------- | ------- |
| **API Contract First** | `.proto` را **پیش از** کد بنویس؛ server، client و مستندات از آن تولید می‌شوند | [[06 - What is gRPC (Service Interface)]] |
| **HTTPS الزامی است** | gRPC در production روی **TLS** اجرا می‌شود (HTTP/2 + TLS)؛ متن‌ساده فقط برای توسعهٔ محلی است | [[03 - HTTP 1.1 vs HTTP 2]] |
| **Message = DTO** | یک `message` یک **data-transfer object** است — فقط داده، **بدون رفتار**، بدون منطق دامنه | پایین |
| **PascalCase** | نام‌های **message** و **service** **`PascalCase`** هستند؛ **فیلدها** `snake_case` هستند و در C# به‌شکل `PascalCase` ظاهر می‌شوند | پایین |
| **Empty در gRPC** | `void` نداریم: وقتی یک سمت داده‌ای حمل نمی‌کند از `google.protobuf.Empty` استفاده کن | [[18 - Empty in gRPC]] |
| **`repeated`** | نوع آرایه/فهرست وجود ندارد — یک مجموعه `repeated <type>` است | پایین |

## Contract first

```text
  ① design           ② generate            ③ implement            ④ consume
  product.proto  ──►  server base     ──►  ProductInfoService  ──►  client stub
                      client stub          (business logic)        (typed call)
        ▲                                                              │
        └──────────────── the contract is the single source of truth ─┘
```

> [!tip] چرا contract first از code first بهتر است
> قرارداد **مستقل از زبان** است، پس از بازنویسی هر یک از دو طرف جان سالم به در می‌برد. همچنین **breaking changeها را در review قابل مشاهده** می‌کند — یک diff از `product.proto` همهٔ داستان را می‌گوید.

## Message = DTO

> [!warning] منطق دامنه را از `message` دور نگه دارید
> یک `message` **تولیدشده** و **قابل serialize** است. هرگز قواعد اعتبارسنجی، invariant یا رفتار را آنجا نگذارید — آن را به یک **مدل دامنه** در لایهٔ سرویس نگاشت کنید.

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

| عنصر | سبک | نتیجه در C# |
| ------- | ----- | --------- |
| `service` | **PascalCase** | `ProductInfo` (کلاس تودرتو) |
| متد `rpc` | **PascalCase** | `AddProductAsync` روی client |
| `message` | **PascalCase** | `Product` |
| فیلد | `snake_case` | property **`PascalCase` به‌طور خودکار** |

## `repeated` — فهرست‌ها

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

> [!info] `repeated` همیشه یک مجموعه است
> در C# یک فیلد `repeated` به‌شکل یک **`RepeatedField<T>` فقط‌خواندنی** تولید می‌شود. به آن **اضافه** می‌کنید؛ هرگز یک لیست جدید assign نمی‌کنید. افزودن یک مقدار به فیلد repeated **backward compatible** است — و همین دلیل آن است که راه استاندارد مدل‌کردن «چند» است.

> [!danger] شمارهٔ فیلدها تا ابدند
> `repeated` شماره را **عوض نمی‌کند**. وقتی `products = 1` عرضه شد، شمارهٔ `1` برای تمام عمر API به آن فیلد تعلق دارد — ببینید [[07 - Service Definition]].

---

**قبلی:** [[22 - Protocol Buffer]] · **فهرست:** [[00 - Index]] · **بعدی:** [[24 - Streaming in gRPC]]

#grpc/api-design
