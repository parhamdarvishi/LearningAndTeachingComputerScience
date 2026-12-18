---
title: ساخت پروژهٔ gRPC (Client و Protos)
lang: fa
dir: rtl
chapter: 9
section: تعریف سرویس
tags:
  - grpc
  - aspnet-core
  - setup
  - protobuf
created: 2026-11-14
---

> [!abstract] فصل ۰۹ — تعریف سرویس
> **client** را به‌شکل یک console application بسازید، پوشهٔ **Protos** را اضافه کنید، build action را تنظیم کنید، سپس سرویس را پیاده‌سازی و به پروژه معرفی کنید.

# ۰۹ — ساخت پروژهٔ gRPC (Client و Protos)

## ۱. ساخت client

> یک **console application** به‌عنوان **gRPC client** بسازید و وابستگی‌ها را نصب کنید:

| Package | شامل چه چیزی | در زمان اجرا لازم است؟ |
| ------- | -------- | ------------------ |
| **`Grpc.Net.Client`** | **client .NET** (`GrpcChannel`، `GrpcClient`) | ✅ بله |
| **`Google.Protobuf`** | **APIهای message پروتوباف** برای C# | ✅ بله |
| **`Grpc.Tools`** | **ابزار C#** برای فایل‌های protobuf | ❌ **خیر** — پس وابستگی با `PrivateAssets="All"` علامت‌گذاری می‌شود |

```xml
<Project Sdk="Microsoft.NET.Sdk">

  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="Grpc.Net.Client" Version="2.71.0" />
    <PackageReference Include="Google.Protobuf" Version="3.32.1" />
    <PackageReference Include="Grpc.Tools" Version="2.72.0" PrivateAssets="All" />
  </ItemGroup>

  <ItemGroup>
    <Protobuf Include="Protos\product.proto" GrpcServices="Client" />
  </ItemGroup>

</Project>
```

> [!info] چرا `PrivateAssets="All"`
> `Grpc.Tools` فقط **در زمان compile** اجرا می‌شود (چون `protoc` را می‌راند). علامت‌گذاری آن با `PrivateAssets="All"` آن را از گراف وابستگی NuGet هر چیزی که پروژهٔ شما را ارجاع می‌دهد بیرون نگه می‌دارد — هیچ ابزار buildی به مصرف‌کننده‌ها منتقل نمی‌شود.

## ۲. ثبت سرویس سمت client

> وقتی client یک host مبتنی بر DI است (مثلاً یک worker یا web app)، سرویس gRPC را به `IServiceCollection` اضافه کنید:

```csharp
// Program.cs — client inside a DI host
builder.Services.AddGrpcClient<ProductInfo.ProductInfoClient>(o =>
{
    o.Address = new Uri("https://localhost:7001");
});
```

برای یک console app معمولی، channel مستقیماً ساخته می‌شود:

```csharp
using Grpc.Net.Client;

using var channel = GrpcChannel.ForAddress("https://localhost:7001");
var client = new ProductInfo.ProductInfoClient(channel);

var reply = await client.addProductAsync(new Product
{
    Id = Guid.NewGuid().ToString(),
    Name = "Pen",
    Desc = "Blue ink",
    Price = 1.5f
});

Console.WriteLine($"Created product id: {reply.Value}");
```

## ۳. ساخت پوشهٔ Protos

> - یک پوشه به نام **`Protos`** بسازید.
> - یک فایل **`.proto`** بسازید و کد خود را تعریف کنید.
> - **«Build action»** را روی **«Protobuf compiler»** و **gRPC sub class** را تنظیم کنید (`Server`، `Client`، `Both` یا `None`).
> - **پروژه را build کنید.**

| مقدار Build action | معنا |
| ------------------ | ------- |
| **Protobuf compiler** | فایل در زمان build به `protoc` داده می‌شود |
| gRPC sub class = `Server` | فقط **کلاس پایهٔ سرویس** را تولید می‌کند |
| gRPC sub class = `Client` | فقط **client stub** را تولید می‌کند |
| gRPC sub class = `Both` | هر دو را تولید می‌کند (پیش‌فرض برای `Grpc.AspNetCore`) |
| gRPC sub class = `None` | فقط **messageها**، بدون سرویس |

```text
Solution
├── Ecommerce.Grpc              (server)
│   └── Protos/product.proto    GrpcServices="Server"
└── Ecommerce.Client            (client)
    └── Protos/product.proto    GrpcServices="Client"
```

> [!tip] قرارداد را به اشتراک بگذارید، نه assembly را
> تمیزترین setup یک **قرارداد فقط-`.proto`** است (گاهی یک پروژهٔ جداگانهٔ `*.Contracts`). هر دو طرف همان فایل را compile می‌کنند؛ هیچ‌کس کلاس‌های message را دستی کپی نمی‌کند.

## ۴. پیاده‌سازی سرویس

> - یک پوشه برای سورس‌های پیاده‌سازی بسازید — مثلاً **`gRPCService`** / **`Services`**.
> - **سرویس را پیاده‌سازی کنید** و **از کلاس پایهٔ تولیدشده ارث ببرید**.
> - **سرویس خود را به پروژه معرفی کنید** (`app.MapGrpcService<...>()`).

```csharp
// Services/ProductInfoService.cs
public class ProductInfoService : ProductInfo.ProductInfoBase
{
    public override Task<ProductID> AddProduct(Product request, ServerCallContext context)
    {
        // ... persist the product ...
        return Task.FromResult(new ProductID { Value = request.Id });
    }

    public override Task<Product> GetProduct(ProductID request, ServerCallContext context)
    {
        // ... load the product ...
        return Task.FromResult(new Product { Id = request.Value, Name = "Pen", Price = 1.5f });
    }
}
```

```csharp
// Program.cs — introducing the service
builder.Services.AddGrpc();
...
app.MapGrpcService<ProductInfoService>();
```

> [!warning] اشتباهات رایج
> - **فراموش‌کردن `MapGrpcService`** → endpoint خطای `404` / `Unimplemented` می‌دهد.
> - **مقدار اشتباه `GrpcServices`** → کلاس پایه یا client stub در زمان compile غایب است.
> - **`.proto` client و server هم‌گام نباشد** → فیلدها به‌جای خطای واضح، دیتای پیش‌فرض decode می‌شوند (ببینید [[17 - Data Type Notes]]).

---

**قبلی:** [[08 - Create gRPC Project (Server)]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Protocol Buffer File]]

#grpc/setup
