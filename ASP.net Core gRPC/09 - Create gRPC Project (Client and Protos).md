---
title: Create gRPC Project (Client and Protos)
chapter: 9
section: Service Definition
tags:
  - grpc
  - aspnet-core
  - setup
  - protobuf
created: 2026-11-14
---

> [!abstract] Chapter 09 — Service Definition
> Build the **client** as a console application, add the **Protos** folder, set the build action, then implement the service and introduce it to the project.

# 09 — Create gRPC Project (Client and Protos)

## 1. Create the client

> Create a **console application** as the **gRPC client** and install the dependencies:

| Package | Contains | Needed at runtime? |
| ------- | -------- | ------------------ |
| **`Grpc.Net.Client`** | The **.NET client** (`GrpcChannel`, `GrpcClient`) | ✅ yes |
| **`Google.Protobuf`** | **Protobuf message APIs** for C# | ✅ yes |
| **`Grpc.Tools`** | **C# tooling support** for protobuf files | ❌ **no** — so the dependency is marked `PrivateAssets="All"` |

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

> [!info] Why `PrivateAssets="All"`
> `Grpc.Tools` only runs **at compile time** (it drives `protoc`). Marking it `PrivateAssets="All"` keeps it out of the NuGet dependency graph of anything that references your project — no build tooling shipped to consumers.

## 2. Register the client-side service

> Add the gRPC service to `IServiceCollection` (when the client is a DI-based host, e.g. a worker or web app):

```csharp
// Program.cs — client inside a DI host
builder.Services.AddGrpcClient<ProductInfo.ProductInfoClient>(o =>
{
    o.Address = new Uri("https://localhost:7001");
});
```

For a plain console app, the channel is created directly:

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

## 3. Create the Protos folder

> - Create a folder named **`Protos`**.
> - Create a **`.proto`** file and define your code.
> - Set **“Build action”** to **“Protobuf compiler”** and set the **gRPC sub class** (`Server`, `Client`, `Both`, or `None`).
> - **Build your project.**

| Build action value | Meaning |
| ------------------ | ------- |
| **Protobuf compiler** | The file is passed to `protoc` at build time |
| gRPC sub class = `Server` | Generates the **service base class** only |
| gRPC sub class = `Client` | Generates the **client stub** only |
| gRPC sub class = `Both` | Generates both (default for `Grpc.AspNetCore`) |
| gRPC sub class = `None` | Generates **messages only**, no service |

```text
Solution
├── Ecommerce.Grpc              (server)
│   └── Protos/product.proto    GrpcServices="Server"
└── Ecommerce.Client            (client)
    └── Protos/product.proto    GrpcServices="Client"
```

> [!tip] Share the contract, not the assembly
> The cleanest setup is a **`.proto`-only contract** (sometimes a separate `*.Contracts` project). Both sides compile the **same** file; nobody hand-copies message classes.

## 4. Implement the service

> - Create a folder for the implementation sources — for example **`gRPCService`** / **`Services`**.
> - **Implement the service** and **inherit from the generated service base**.
> - **Introduce your service to the project** (`app.MapGrpcService<...>()`).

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

> [!warning] Common mistakes
> - **Forgetting `MapGrpcService`** → the endpoint returns `404` / `Unimplemented`.
> - **Wrong `GrpcServices` value** → the base class or client stub is missing at compile time.
> - **Client and server `.proto` out of sync** → fields decode as their default values instead of failing loudly (see [[17 - Data Type Notes]]).

---

**Prev:** [[08 - Create gRPC Project (Server)]] · **Index:** [[00 - Index]] · **Next:** [[10 - Protocol Buffer File]]

#grpc/setup
