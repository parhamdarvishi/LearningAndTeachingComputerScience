---
title: ساخت پروژهٔ gRPC (Server)
lang: fa
dir: rtl
chapter: 8
section: تعریف سرویس
tags:
  - grpc
  - aspnet-core
  - setup
created: 2026-11-14
---

> [!abstract] فصل ۰۸ — تعریف سرویس
> **server** را با قالب **ASP.NET Core gRPC Service** بسازید، سپس gRPC را در container تزریق وابستگی (dependency injection) ثبت کنید.

# ۰۸ — ساخت پروژهٔ gRPC (Server)

## ۱. ساخت پروژه

> یک پروژهٔ **ASP.NET Core gRPC Service** بسازید — این پروژهٔ **gRPC server** است.

```text
dotnet new grpc -n Ecommerce.Grpc
```

یا در Visual Studio: **Create a new project → ASP.NET Core gRPC Service → Create**.

قالب این‌ها را تولید می‌کند:

| مورد | هدف |
| ---- | ------- |
| `Protos/greet.proto` | یک قرارداد نمونه |
| `Services/GreeterService.cs` | یک پیاده‌سازی نمونه |
| `Program.cs` | ثبت gRPC + endpoint HTTP/2 |
| `appsettings.json` | **Kestrel** پیکربندی‌شده برای HTTP/2 |
| `Ecommerce.Grpc.csproj` | `Grpc.AspNetCore` + آیتم‌های `Protobuf` |

## ۲. افزودن gRPC به service collection

> سرویس gRPC را به `IServiceCollection` اضافه کنید:

```csharp
// Program.cs — server
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddGrpc();

var app = builder.Build();

app.MapGrpcService<GreeterService>();

app.MapGet("/", () => "Communication with gRPC endpoints must be made "
                    + "through a gRPC client.");

app.Run();
```

## ۳. فایل پروژه

قالب، packageها را اضافه و هر فایل `.proto` را به build وصل می‌کند:

```xml
<Project Sdk="Microsoft.NET.Sdk.Web">

  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="Grpc.AspNetCore" Version="2.71.0" />
  </ItemGroup>

  <ItemGroup>
    <Protobuf Include="Protos\greet.proto" GrpcServices="Server" />
  </ItemGroup>

</Project>
```

> [!info] `Grpc.AspNetCore` یک meta-package است
> هم server (`Grpc.AspNetCore.Server`) و هم runtime مشترک (`Google.Protobuf`، `Grpc.Core.Api`) و هم ابزار build (`Grpc.Tools`) را می‌آورد. آن را **فقط در server** ارجاع بدهید.

## ۴. Kestrel باید HTTP/2 صحبت کند

```json
// appsettings.json
{
  "Kestrel": {
    "EndpointDefaults": {
      "Protocols": "Http2"
    }
  }
}
```

> [!danger] خطای شمارهٔ ۱ هنگام startup
> `HTTP/2 is not enabled for this endpoint` / `An HTTP/2 connection could not be established` یعنی endpoint هنوز **HTTP/1.1** است. یا `Protocols = Http2` را تنظیم کنید (مثل بالا)، یا از `Http1AndHttp2` **همراه با TLS** استفاده کنید — HTTP/1.1 و HTTP/2 متن‌ساده نمی‌توانند یک port را شریک شوند.

> [!tip] بررسی کنید زنده است
> ```text
> dotnet run
> # then open http://localhost:5xxx/ → "Communication with gRPC endpoints
> # must be made through a gRPC client."
> ```
> یک مرورگر نمی‌تواند مستقیماً سرویس را صدا بزند — آن پیام، مدرک بالا بودن server است.

---

**قبلی:** [[07 - Service Definition]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Create gRPC Project (Client and Protos)]]

#grpc/setup
