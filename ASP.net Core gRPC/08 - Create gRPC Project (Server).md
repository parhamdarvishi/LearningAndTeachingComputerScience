---
title: Create gRPC Project (Server)
chapter: 8
section: Service Definition
tags:
  - grpc
  - aspnet-core
  - setup
created: 2026-11-14
---

> [!abstract] Chapter 08 — Service Definition
> Create the **server** with the **ASP.NET Core gRPC Service** template, then register gRPC in the dependency-injection container.

# 08 — Create gRPC Project (Server)

## 1. Create the project

> Create an **ASP.NET Core gRPC Service** project — this is the **gRPC server** project.

```text
dotnet new grpc -n Ecommerce.Grpc
```

Or in Visual Studio: **Create a new project → ASP.NET Core gRPC Service → Create**.

The template produces:

| Item | Purpose |
| ---- | ------- |
| `Protos/greet.proto` | A sample contract |
| `Services/GreeterService.cs` | A sample implementation |
| `Program.cs` | gRPC registration + HTTP/2 endpoint |
| `appsettings.json` | **Kestrel** configured for HTTP/2 |
| `Ecommerce.Grpc.csproj` | `Grpc.AspNetCore` + `Protobuf` items |

## 2. Add gRPC to the service collection

> Add the gRPC service to `IServiceCollection`:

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

## 3. The project file

The template adds the packages and wires every `.proto` file into the build:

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

> [!info] `Grpc.AspNetCore` is a meta-package
> It pulls in the server (`Grpc.AspNetCore.Server`), the shared runtime (`Google.Protobuf`, `Grpc.Core.Api`) and the build tooling (`Grpc.Tools`). Reference it **only on the server**.

## 4. Kestrel must speak HTTP/2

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

> [!danger] The #1 startup error
> `HTTP/2 is not enabled for this endpoint` / `An HTTP/2 connection could not be established` means the endpoint is still **HTTP/1.1**. Either set `Protocols = Http2` (as above) or use `Http1AndHttp2` **with TLS** — plain-text HTTP/1.1 and HTTP/2 cannot share a port.

> [!tip] Check it is alive
> ```text
> dotnet run
> # then open http://localhost:5xxx/ → "Communication with gRPC endpoints
> # must be made through a gRPC client."
> ```
> A browser cannot call the service directly — that message is the proof the server is up.

---

**Prev:** [[07 - Service Definition]] · **Index:** [[00 - Index]] · **Next:** [[09 - Create gRPC Project (Client and Protos)]]

#grpc/setup
