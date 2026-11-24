---
title: gRPC Server Reflection
chapter: 21
section: Tooling
tags:
  - grpc
  - reflection
  - tooling
  - aspnet-core
created: 2026-11-14
---

> [!abstract] Chapter 21 — Tooling
> Three lines enable **server reflection** — the feature that lets `grpcurl`, `gRPCui` and other clients **discover your services without a `.proto` file**.

# 21 — gRPC Server Reflection

## The three steps

> 1. Install **`Grpc.AspNetCore.Server.Reflection`** on the project.
> 2. Add **`builder.Services.AddGrpcReflection();`** into the container.
> 3. Add **`app.MapGrpcReflectionService();`**.

```xml
<ItemGroup>
  <PackageReference Include="Grpc.AspNetCore.Server.Reflection" Version="2.51.0" />
</ItemGroup>
```

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddGrpc();
builder.Services.AddGrpcReflection();      // ② register the service

var app = builder.Build();

app.MapGrpcService<ProductInfoService>();

if (app.Environment.IsDevelopment())       // ⚠️ development only
{
    app.MapGrpcReflectionService();        // ③ expose the endpoint
}

app.Run();
```

## What it enables

```text
  client (grpcurl / gRPCui)                  gRPC server
        │                                        │
        │  /grpc.reflection.v1alpha.ServerReflection/ServerReflectionInfo
        ├───────────────────────────────────────►│
        │  "list services"                       │  reflection service
        │◄───────────────────────────────────────┤  reads the descriptors
        │  ["ecommerce.ProductInfo", ...]        │  compiled into the app
        │                                        │
        │  "describe ecommerce.Product"          │
        │◄───────────────────────────────────────┤
        │  message Product { string id = 1; ... }│
```

| Without reflection | With reflection |
| ------------------ | --------------- |
| `grpcurl list` → error | `grpcurl list` → service list |
| `grpcurl -proto product.proto ...` | `grpcurl ...` (no file needed) |
| gRPCui needs `-proto` | gRPCui just works |
| Schema must be shared out-of-band | Schema is **self-describing** |

## Verify it works

```text
dotnet run

grpcurl -plaintext localhost:5000 list
# grpc.reflection.v1alpha.ServerReflection
# ecommerce.ProductInfo
```

> [!danger] Security
> Reflection publishes **every service, message and field name** to anyone who can reach the port. Either **map it only in `Development`** (as above), or protect the whole endpoint with authentication in other environments.

> [!warning] Bridge networks and proxies
> In a container or behind a proxy, reflection also reveals **internal service names**. If your network is not already trusted, treat it as an information-disclosure risk.

> [!tip] Pair it with the two tools
> Reflection is what makes [[19 - gRPCurl]] and [[20 - gRPCui]] usable with zero setup — and it is the closest thing gRPC has to **Swagger UI** in development.

---

**Prev:** [[20 - gRPCui]] · **Index:** [[00 - Index]] · **Next:** [[22 - Protocol Buffer]]

#grpc/tooling
