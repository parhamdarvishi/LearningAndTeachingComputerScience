---
title: gRPC Server Reflection
lang: fa
dir: rtl
chapter: 21
section: ابزارها
tags:
  - grpc
  - reflection
  - tooling
  - aspnet-core
created: 2026-11-14
---

> [!abstract] فصل ۲۱ — ابزارها
> سه خط **server reflection** را فعال می‌کند — قابلیتی که به `grpcurl`، `gRPCui` و دیگر clientها اجازه می‌دهد **سرویس‌های شما را بدون فایل `.proto` کشف کنند**.

# ۲۱ — gRPC Server Reflection

## سه مرحله

> ۱. **`Grpc.AspNetCore.Server.Reflection`** را روی پروژه نصب کنید.
> ۲. **`builder.Services.AddGrpcReflection();`** را به container اضافه کنید.
> ۳. **`app.MapGrpcReflectionService();`** را اضافه کنید.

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

## چه چیزی را ممکن می‌کند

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

| بدون reflection | با reflection |
| ------------------ | --------------- |
| `grpcurl list` → خطا | `grpcurl list` → فهرست سرویس‌ها |
| `grpcurl -proto product.proto ...` | `grpcurl ...` (بدون فایل لازم) |
| gRPCui به `-proto` نیاز دارد | gRPCui فقط کار می‌کند |
| schema باید خارج از باند به اشتراک گذاشته شود | schema **خودتوصیف** است |

## بررسی درستی

```text
dotnet run

grpcurl -plaintext localhost:5000 list
# grpc.reflection.v1alpha.ServerReflection
# ecommerce.ProductInfo
```

> [!danger] امنیت
> reflection **هر سرویس، پیام و نام فیلد** را برای هر کسی که به port دسترسی دارد منتشر می‌کند. یا **فقط در `Development` map کنید** (مثل بالا)، یا endpoint را در محیط‌های دیگر با authentication محافظت کنید.

> [!warning] شبکه‌های bridge و proxyها
> در یک container یا پشت یک proxy، reflection نیز **نام‌های سرویس داخلی** را افشا می‌کند. اگر شبکه‌تان از قبل مورد اعتماد نیست، آن را یک ریسک افشای اطلاعات بدانید.

> [!tip] آن را با دو ابزار جفت کن
> reflection همان چیزی است که [[19 - gRPCurl]] و [[20 - gRPCui]] را بدون هیچ setupی قابل استفاده می‌کند — و نزدیک‌ترین چیز به **Swagger UI** در gRPC در حین development است.

---

**قبلی:** [[20 - gRPCui]] · **فهرست:** [[00 - Index]] · **بعدی:** [[22 - Protocol Buffer]]

#grpc/tooling
