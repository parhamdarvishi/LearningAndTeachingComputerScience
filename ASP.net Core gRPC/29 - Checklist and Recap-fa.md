---
title: چک‌لیست و مرور
lang: fa
dir: rtl
chapter: 29
section: قرارداد، Streaming و مرور
tags:
  - grpc
  - checklist
  - recap
created: 2026-11-14
---

> [!abstract] فصل ۲۹ — قرارداد، Streaming و مرور
> کل مطالب فشرده‌شده در یک **چک‌لیست** و یک **نقشه**، به همان ترتیب منبع.

# ۲۹ — چک‌لیست و مرور

## نقشه

```text
  RPC  ──►  gRPC  ──►  HTTP/2  ──►  Protocol Buffers  ──►  generated code
   │         │          │              │                     │
   │         │          │              │                     ├─ server base
   │         │          │              │                     └─ client stub
   │         │          │              └─ .proto: service + messages + field numbers
   │         │          └─ multiplexing, HPACK, flow control  (NOT HTTP/1.1)
   │         └─ IDL first, binary payload, 4 call types
   └─ call a remote subroutine like a local function
```

## پیش از نوشتن کد

> [!todo] چک‌لیست قرارداد
> - [ ] فایل `.proto` **اول** نوشته شد ([[23 - Contract First and API Rules]]).
> - [ ] `syntax = "proto3";` و یک `package` موجود است ([[07 - Service Definition]]).
> - [ ] شماره‌های فیلد **یکتا** هستند و **هرگز دوباره استفاده نمی‌شوند**؛ حذف‌شده‌ها `reserved` شده‌اند.
> - [ ] نام فیلدها `snake_case`، نام messageها/سرویس‌ها `PascalCase` است ([[23 - Contract First and API Rules]]).
> - [ ] `Guid` → **`string`**، هرگز `bytes` ([[15 - Data Type Guid]]).
> - [ ] تاریخ‌ها → `google.protobuf.Timestamp`، مدت‌ها → `google.protobuf.Duration` ([[14 - Data Types (Well Known Types)]]).
> - [ ] فیلدهای explicit-null → `optional` یا wrapper ([[16 - Data Type Nullable]]).
> - [ ] منفی‌های ممکن → **`sint32` / `sint64`** ([[17 - Data Type Notes]]).
> - [ ] «بدون payload» → `google.protobuf.Empty` ([[18 - Empty in gRPC]]).
> - [ ] مجموعه‌ها → `repeated` ([[23 - Contract First and API Rules]]).
> - [ ] نوع call آگاهانه انتخاب شد: unary در برابر سه نوع streaming ([[28 - Unary vs Streaming]]).

> [!todo] چک‌لیست پروژه
> - [ ] Server: **`Grpc.AspNetCore`**، `AddGrpc()`، `MapGrpcService<T>()` ([[08 - Create gRPC Project (Server)]]).
> - [ ] endpoint Kestrel: **`Protocols = Http2`** ([[08 - Create gRPC Project (Server)]]).
> - [ ] Client: **`Grpc.Net.Client`** (+ `Grpc.Tools` با `PrivateAssets="All"`) ([[09 - Create gRPC Project (Client and Protos)]]).
> - [ ] build action فایل `.proto` = **Protobuf compiler**، `GrpcServices` = Server / Client / Both ([[09 - Create gRPC Project (Client and Protos)]]).
> - [ ] **TLS** در هر محیطی که localhost نیست ([[23 - Contract First and API Rules]]).
> - [ ] reflection **فقط** در Development map شد ([[21 - gRPC Server Reflection]]).

## خلاصهٔ یک‌صفحه‌ای

| موضوع | قاعده | فصل |
| ----- | -------- | ------- |
| RPC | صدا زدن یک subroutine از راه دور در شبکه | [[01 - What is RPC]] |
| gRPC | RPC framework متن‌باز، Protobuf + HTTP/2 | [[02 - What is gRPC]] |
| HTTP/2 | **الزامی**؛ streamهای multiplexed، دودویی | [[03 - HTTP 1.1 vs HTTP 2]] |
| مزایا | payload کوچک، type-safe، streaming، ارزان روی شبکه | [[04 - Benefits of gRPC]] |
| SOAP / REST / gRPC | XML+WSDL / JSON+HTTP1.1 / Protobuf+HTTP2 | [[05 - Types of RPC Frameworks]] |
| IDL | `.proto` همان منبع واحد حقیقت است | [[06 - What is gRPC (Service Interface)]] |
| Service | `service` + `rpc` + `message` + شمارهٔ فیلد | [[07 - Service Definition]] |
| Server | `dotnet new grpc`، `AddGrpc`، `MapGrpcService` | [[08 - Create gRPC Project (Server)]] |
| Client | `Grpc.Net.Client`، `GrpcChannel`، stub تولیدشده | [[09 - Create gRPC Project (Client and Protos)]] |
| Protobuf | serializer کوچک‌تر، سریع‌تر، مستقل از زبان | [[10 - Protocol Buffer File]] |
| JSON در برابر Protobuf | کوچک و بررسی‌شده → JSON؛ بزرگ و یکنواخت → Protobuf | [[11 - JSON vs Protobuf]] |
| جریان پیام | marshal → HTTP/2 → unmarshal → invoke → marshal به عقب | [[12 - Client Server Message Flow]] |
| typeهای Scalar | ۱۵ scalar پروتوباف و نگاشت C# آن‌ها | [[13 - Data Types]] |
| Well Known Types | `Timestamp`، `Duration`، wrapperها، `Empty` | [[14 - Data Types (Well Known Types)]] |
| Guid | `string` — **نه** `bytes` | [[15 - Data Type Guid]] |
| Nullable | `optional` (→ `HasX`) یا typeهای wrapper (→ `T?`) | [[16 - Data Type Nullable]] |
| Encoding | منفی‌ها → `sint*`؛ بزرگ → `fixed*`؛ متن UTF-8؛ باینری `ByteString` | [[17 - Data Type Notes]] |
| Empty | `void` در gRPC نداریم | [[18 - Empty in gRPC]] |
| gRPCurl | `curl` برای gRPC | [[19 - gRPCurl]] |
| gRPCui | UI وب روی gRPCurl | [[20 - gRPCui]] |
| Reflection | ۳ خط → server خودتوصیف | [[21 - gRPC Server Reflection]] |
| Serialization | چرا Protobuf، و چه وقت JSON هنوز برنده است | [[22 - Protocol Buffer]] |
| Contract first | قرارداد پیش از کد؛ HTTPS؛ DTO؛ `repeated` | [[23 - Contract First and API Rules]] |
| Streaming | ۴ نوع call، کلیدواژهٔ `stream` | [[24 - Streaming in gRPC]] |
| Client streaming | چند ورودی، یک خروجی — **`CompleteAsync()`** | [[25 - Client Streaming]] |
| Server streaming | یک ورودی، چند خروجی — token را پایش کن | [[26 - Server Streaming]] |
| Bidirectional | full duplex روی یک اتصال | [[27 - Bidirectional Streaming]] |
| مقایسه | نوع call را آگاهانه انتخاب کن | [[28 - Unary vs Streaming]] |

## قدم بعدی کجا برویم

> [!tip] ادامه‌های طبیعی
> - **Interceptors** — logging، auth و metricها برای هر call.
> - **`grpc-web`** — صدا زدن gRPC از یک مرورگر.
> - **Deadlines & cancellation** — تک تنظیمی که هر client در production لازم دارد.
> - **Health checks** — سرویس استاندارد `grpc.health.v1.Health`.
> - **Deadline propagation** در یک زنجیرهٔ microservice.

---

**قبلی:** [[28 - Unary vs Streaming]] · **فهرست:** [[00 - Index]]

#grpc/recap
